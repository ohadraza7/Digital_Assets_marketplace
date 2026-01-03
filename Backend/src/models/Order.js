const orderSchema = new mongoose.Schema(
  {
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    items: [
      {
        asset: { type: mongoose.Schema.Types.ObjectId, ref: "Asset" },
        price: Number,
        seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      },
    ],

    totalAmount: Number,
    status: { type: String, enum: ["pending", "paid"], default: "pending" },

    paymentRef: String,
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
