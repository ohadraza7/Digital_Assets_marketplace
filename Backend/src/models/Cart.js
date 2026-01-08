import mongoose from "mongoose";
import User from "./User.js";
import Asset from "./Asset.js";

const cartSchema = new mongoose.Schema(
  {
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    items: [
      {
        asset: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Asset",
          required: true,
        },
        price: { type: Number, required: true },
        seller: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        addedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Cart", cartSchema);
