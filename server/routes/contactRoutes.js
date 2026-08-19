import express from "express";
import { submitContact } from "../controllers/contactController.js";

const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Contact
 *   description: Contact form APIs
 */


/**
 * @swagger
 * /api/contact:
 *   post:
 *     summary: Submit contact form
 *     tags: [Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - message
 *             properties:
 *               name:
 *                 type: string
 *                 example: Rahul Kumar
 *               email:
 *                 type: string
 *                 example: rahul@gmail.com
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               subject:
 *                 type: string
 *                 example: Course Inquiry
 *               message:
 *                 type: string
 *                 example: I want to know about your courses
 *     responses:
 *       201:
 *         description: Contact message submitted successfully
 *       400:
 *         description: Invalid contact data
 */
router.post("/", submitContact);


export default router;