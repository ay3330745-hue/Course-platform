import ContactMessage from "../models/ContactMessage.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// @route  POST /api/contact
export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    throw new AppError("Please fill all required fields", 400);
  }

  const contact = await ContactMessage.create({
    name,
    email: email.toLowerCase(),
    subject,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Thanks for reaching out! We'll get back to you shortly.",
    contact,
  });
});
