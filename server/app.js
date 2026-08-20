import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";

import validateEnv from "./utils/validateEnv.js";
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";

// Ensure environment variables are loaded
dotenv.config();
if (!process.env.MONGO_URI) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  dotenv.config({ path: path.join(__dirname, "../.env") });
  dotenv.config({ path: path.join(__dirname, ".env") });
}

validateEnv();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ---------------- SWAGGER ----------------
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "NovaNectar API",
      version: "1.0.0",
      description: "NovaNectar Backend API Documentation",
    },
    servers: [
      {
        url: process.env.VITE_API_URL || "http://localhost:5000/api",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["./server/routes/*.js", "./routes/*.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// ---------------- ROUTES ----------------
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/enquiry", enquiryRoutes);

// ---------------- HEALTH CHECK / ROOT ----------------
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", message: "NovaNectar API is Healthy 🚀" });
});

app.get("/api", (req, res) => {
  res.status(200).json({ status: "ok", message: "NovaNectar Backend Running 🚀" });
});

app.get("/", (req, res) => {
  res.status(200).send("NovaNectar Backend Running 🚀");
});

// ---------------- 404 ----------------
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ---------------- ERROR HANDLER ----------------
app.use((err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || err.status || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong on the server",
  });
});

export default app;
