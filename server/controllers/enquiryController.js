import Enquiry from "../models/Enquiry.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// @route  POST /api/enquiry
export const submitEnquiry = asyncHandler(async (req, res) => {
  const { name, phone, email } = req.body;

  if (!name || !phone || !email) {
    throw new AppError("Please fill all fields", 400);
  }

  const enquiry = await Enquiry.create({
    name,
    phone,
    email: email.toLowerCase(),
  });

  res.status(201).json({
    success: true,
    message: "Thanks! Our team will reach out to you shortly.",
    enquiry,
  });
});
