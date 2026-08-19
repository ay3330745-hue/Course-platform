import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    courseId: {
      type: Number,
      required: true,
    },

    courseSlug: {
      type: String,
      required: true,
    },

    courseTitle: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
    },

    status: {
      type: String,
      enum: ["enrolled", "cancelled"],
      default: "enrolled",
    },

    // Payment details (Razorpay)
    razorpayOrderId: {
      type: String,
    },

    razorpayPaymentId: {
      type: String,
    },

    amountPaid: {
      type: Number,
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "free"],
      default: "paid",
    },
  },
  {
    timestamps: true,
  }
);

// A user can enroll in the same course only once
enrollmentSchema.index({ user: 1, courseSlug: 1 }, { unique: true });

export default mongoose.model("Enrollment", enrollmentSchema);
