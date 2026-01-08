import Asset from "../models/Asset.js";
import Order from "../models/Order.js";
import mongoose from "mongoose";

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

//

export const getSellerEarnings = async (req, res) => {
  try {
    const sellerId = new mongoose.Types.ObjectId(req.user._id);

    const earnings = await Order.aggregate([
      { $match: { status: "paid" } },

      { $unwind: "$items" },

      {
        $match: {
          "items.seller": sellerId,
        },
      },

      {
        $group: {
          _id: {
            month: { $month: "$createdAt" },
            year: { $year: "$createdAt" },
          },
          total: { $sum: "$items.price" },
        },
      },

      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    const formatted = earnings.map((e) => ({
      month: `${getMonthName(e._id.month)} ${e._id.year}`,
      amount: e.total,
    }));

    res.json({
      success: true,
      earnings: formatted,
    });
  } catch (err) {
    console.log("Earning error:", err);
    res.status(500).json({ message: "Failed to load earnings" });
  }
};

function getMonthName(m) {
  return [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ][m - 1];
}

export const getMyAssets = async (req, res) => {
  try {
    const sellerId = req.user._id;

    const { page = 1, status } = req.query;
    const limit = 10;
    const skip = (page - 1) * limit;

    let filter = { seller: sellerId };
    if (status) filter.status = status;

    const [assets, total] = await Promise.all([
      Asset.find(filter)
        .select(
          "title fileType category price status downloads previewUrl createdAt"
        )
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),

      Asset.countDocuments(filter),
    ]);

    res.json({
      success: true,
      total,
      assets,
    });
  } catch (err) {
    console.log("My Assets error:", err);
    res.status(500).json({ message: "Failed to load assets" });
  }
};
