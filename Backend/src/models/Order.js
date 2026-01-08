import mongoose from "mongoose";
import Asset from "./Asset.js";
import User from "./User.js";

const orderSchema = new mongoose.Schema(
  {
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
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
      },
    ],

    totalAmount: { type: Number },
    status: { type: String, enum: ["pending", "paid"], default: "pending" },
    paymentRef: { type: String },
    stripeSessionId: { type: String, required: true },
    stripePaymentId: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
