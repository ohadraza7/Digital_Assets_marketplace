import mongoose from "mongoose";

const adminLogSchema = new mongoose.Schema(
  {
    admin: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true },
    asset: { type: mongoose.Schema.Types.ObjectId, ref: "Asset" },
  },
  { timestamps: true }
);

export default mongoose.models.AdminLog || mongoose.model("AdminLog", adminLogSchema);