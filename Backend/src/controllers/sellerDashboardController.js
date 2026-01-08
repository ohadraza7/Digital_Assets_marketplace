import Asset from "../models/Asset.js";
import Order from "../models/Order.js";

export const sellerDashboardStats = async (req, res) => {
  try {
    const sellerId = req.user._id;

    // Asset counts
    const totalAssets = await Asset.countDocuments({
      seller: sellerId,
    });

    const approvedAssets = await Asset.countDocuments({
      seller: sellerId,
      status: "approved",
    });

    const pendingAssets = await Asset.countDocuments({
      seller: sellerId,
      status: "pending",
    });

    // Earnings
    const orders = await Order.find({
      status: "paid",
      "items.seller": sellerId,
    });

    let totalEarnings = 0;

    orders.forEach((order) => {
      order.items.forEach((item) => {
        if (item.seller.toString() === sellerId.toString()) {
          totalEarnings += item.price;
        }
      });
    });

    res.json({
      success: true,
      stats: {
        totalAssets,
        approvedAssets,
        pendingAssets,
        totalEarnings,
      },
    });
  } catch (err) {
    console.log("Dashboard Error:", err);
    res.status(500).json({ message: "Failed to load dashboard" });
  }
};
