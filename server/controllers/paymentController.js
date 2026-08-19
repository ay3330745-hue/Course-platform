import crypto from "crypto";
import Enrollment from "../models/Enrollment.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// IMPORTANT: these are read *inside* the functions below (call-time), not
// as module-level constants. This file gets imported (via routes ->
// server.js) before dotenv.config() actually runs, so a module-level
// `const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID` would permanently
// capture `undefined` and silently break payments. Reading process.env
// inside each function is safe because by the time a real request comes
// in, dotenv.config() has already run. (This was a real bug that shipped
// once - see the comment history if it ever needs re-diagnosing.)
const getRazorpayKeys = () => ({
  keyId: process.env.RAZORPAY_KEY_ID,
  keySecret: process.env.RAZORPAY_KEY_SECRET,
});

const razorpayAuthHeader = (keyId, keySecret) =>
  `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`;

// =============================
// Create Razorpay Order
// POST /api/payment/create-order   (protected)
// =============================
export const createOrder = asyncHandler(async (req, res) => {
  console.log("Request Body:", req.body);
  console.log("User:", req.user);

  const { keyId, keySecret } = getRazorpayKeys();

  if (!keyId || !keySecret) {
    throw new AppError(
      "Payments aren't configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to server/.env, then restart the server.",
      500
    );
  }

  const { courseSlug, courseTitle, price } = req.body;

  if (!courseSlug || !courseTitle || !price) {
    throw new AppError("Course details are missing", 400);
  }

  const alreadyEnrolled = await Enrollment.findOne({
    user: req.user._id,
    courseSlug,
  });

  if (alreadyEnrolled) {
    throw new AppError("You're already enrolled in this course", 400);
  }

  const amountInPaise = Math.round(Number(price) * 100);

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: razorpayAuthHeader(keyId, keySecret),
    },
    body: JSON.stringify({
      amount: amountInPaise,
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
      notes: {
        courseSlug,
        courseTitle,
        userId: req.user._id.toString(),
      },
    }),
  });

  const order = await response.json();

  if (!response.ok) {
    console.error("Razorpay Error:", order);
    throw new AppError(
      order?.error?.description || "Could not create payment order",
      response.status
    );
  }

  res.status(201).json({
    success: true,
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId,
  });
});

// =============================
// Verify Payment
// POST /api/payment/verify   (protected)
// =============================
export const verifyPayment = asyncHandler(async (req, res) => {
  const { keySecret } = getRazorpayKeys();

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    courseId,
    courseSlug,
    courseTitle,
    price,
  } = req.body;

  if (
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature ||
    !courseSlug
  ) {
    throw new AppError("Missing payment details", 400);
  }

  const expectedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    throw new AppError("Payment verification failed.", 400);
  }

  try {
    const enrollment = await Enrollment.create({
      user: req.user._id,
      courseId,
      courseSlug,
      courseTitle,
      price,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      amountPaid: price,
      paymentStatus: "paid",
    });

    res.status(201).json({
      success: true,
      message: `Payment successful — you're enrolled in ${courseTitle}!`,
      enrollment,
    });
  } catch (err) {
    if (err.code === 11000) {
      throw new AppError("You're already enrolled in this course", 400);
    }
    throw err;
  }
});
