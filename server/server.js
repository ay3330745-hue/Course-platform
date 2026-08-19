import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

import connectDB from "./config/db.js";
import validateEnv from "./utils/validateEnv.js";

import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";

dotenv.config();

// Fail fast with a clear message if required config is missing, instead
// of a confusing crash (or silently wrong behavior) later.
validateEnv();

// Connect Database
connectDB();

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
        url: `http://localhost:${process.env.PORT || 5000}`,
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

  apis: ["./routes/*.js"],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocs)
);

// ---------------- ROUTES ----------------

app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/enquiry", enquiryRoutes);

// ---------------- HOME ----------------

app.get("/", (req, res) => {
  res.send("NovaNectar Backend Running 🚀");
});

// ---------------- 404 ----------------

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ---------------- ERROR ----------------
// Catches every error thrown (or passed to next()) anywhere in the app -
// including AppError instances thrown by asyncHandler-wrapped controllers,
// and async errors Express 5 forwards here automatically.
app.use((err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || err.status || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong on the server",
  });
});

// ---------------- START ----------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📄 Swagger Docs: http://localhost:${PORT}/api-docs`);
});