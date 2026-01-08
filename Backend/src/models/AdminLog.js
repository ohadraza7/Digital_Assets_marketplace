import mongoose from "mongoose";
import User from "./User.js";
import Asset from "./Asset.js";

const logSchema = new mongoose.Schema({
  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  action: {
    type: String,
    required: true,
  },

  asset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Asset",
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("AdminLog", logSchema);
