import Application from "../models/Application.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// @route  POST /api/applications   (public - no login required to apply)
export const submitApplication = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    college,
    branch,
    year,
    internshipTitle,
    internshipSlug,
    mode,
    message,
  } = req.body;

  if (!name || !email || !phone || !internshipTitle) {
    throw new AppError("Name, email, phone and internship are required", 400);
  }

  const application = await Application.create({
    name,
    email: email.toLowerCase(),
    phone,
    college,
    branch,
    year,
    internshipTitle,
    internshipSlug,
    mode,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Application submitted! Our team will contact you shortly.",
    application,
  });
});
