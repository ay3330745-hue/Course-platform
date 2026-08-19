import express from "express";
import { submitApplication } from "../controllers/applicationController.js";

const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Applications
 *   description: Job/Application submission APIs
 */


/**
 * @swagger
 * /api/applications:
 *   post:
 *     summary: Submit a new application
 *     tags: [Applications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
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
 *               position:
 *                 type: string
 *                 example: Full Stack Developer
 *               message:
 *                 type: string
 *                 example: I want to apply for this position
 *     responses:
 *       201:
 *         description: Application submitted successfully
 *       400:
 *         description: Invalid application data
 */
router.post("/", submitApplication);


export default router;