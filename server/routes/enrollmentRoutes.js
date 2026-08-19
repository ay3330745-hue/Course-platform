import express from "express";
import {
  enrollCourse,
  getMyEnrollments,
} from "../controllers/enrollmentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Enrollments
 *   description: Course enrollment APIs
 */


/**
 * @swagger
 * /api/enrollments:
 *   post:
 *     summary: Enroll in a course
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - courseId
 *             properties:
 *               courseId:
 *                 type: string
 *                 example: 64f8a2c3d9e123456789abcd
 *     responses:
 *       201:
 *         description: Course enrollment successful
 *       401:
 *         description: Unauthorized user
 *       400:
 *         description: Invalid enrollment data
 */
router.post("/", protect, enrollCourse);



/**
 * @swagger
 * /api/enrollments/me:
 *   get:
 *     summary: Get my enrolled courses
 *     tags: [Enrollments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Enrollment list fetched successfully
 *       401:
 *         description: Unauthorized user
 */
router.get("/me", protect, getMyEnrollments);



export default router;