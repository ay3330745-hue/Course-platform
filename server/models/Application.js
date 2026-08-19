import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    college: {
      type: String,
      trim: true,
    },

    branch: {
      type: String,
      trim: true,
    },

    year: {
      type: String,
      trim: true,
    },

    internshipTitle: {
      type: String,
      required: true,
    },

    internshipSlug: {
      type: String,
    },

    mode: {
      type: String,
      enum: ["Online", "Offline", "Both", ""],
      default: "",
    },

    message: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "reviewed", "accepted", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Application", applicationSchema);
