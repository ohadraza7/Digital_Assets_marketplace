import mongoose from "mongoose";
import User from "./User.js";
import AdminLog from "./AdminLog.js";

const assetSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },

    description: { type: String, required: true },

    category: {
      type: String,
      enum: ["photo", "video", "music", "graphics", "document"],
      required: true,
    },

    tags: [{ type: String }],

    price: { type: Number, required: true },

    downloads: { type: Number, default: 0 },

    rating: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },

    isFeatured: { type: Boolean, default: false },

    salesCount: { type: Number, default: 0 },

    assetUrl: { type: String, required: true },
    secureUrl: { type: String },

    previewUrl: { type: String },

    publicId: { type: String, required: true },

    fileType: { type: String },
    fileSize: { type: Number },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      populate: {
        path: "seller",
        select: "name country _id isVerifiedCreator",
      },
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "flagged", "removed"],
      default: "pending",
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    approvedAt: {
      type: Date,
    },

    rejectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    rejectedAt: {
      type: Date,
    },

    rejectionReason: {
      type: String,
      default: "",
    },
    license: { type: String },

    notificationSent: { type: Boolean, default: false },

    moderationHistory: [
      {
        action: String,
        admin: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        notes: String,
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Asset", assetSchema);
