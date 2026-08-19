import Enrollment from "../models/Enrollment.js";
import asyncHandler from "../utils/asyncHandler.js";
import AppError from "../utils/AppError.js";

// @route  POST /api/enrollments   (protected - direct/free enroll path)
export const enrollCourse = asyncHandler(async (req, res) => {
  const { courseId, courseSlug, courseTitle, price } = req.body;

  if (!courseId || !courseSlug || !courseTitle) {
    throw new AppError("Course details are missing", 400);
  }

  try {
    const enrollment = await Enrollment.create({
      user: req.user._id,
      courseId,
      courseSlug,
      courseTitle,
      price,
    });

    res.status(201).json({
      success: true,
      message: `You're enrolled in ${courseTitle}!`,
      enrollment,
    });
  } catch (err) {
    // Duplicate enrollment (unique index on user + courseSlug)
    if (err.code === 11000) {
      throw new AppError("You're already enrolled in this course", 400);
    }
    throw err;
  }
});

// @route  GET /api/enrollments/me   (protected)
export const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ user: req.user._id }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    count: enrollments.length,
    enrollments,
  });
});
