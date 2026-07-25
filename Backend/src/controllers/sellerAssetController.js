import Asset from "../models/Asset.js";
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";
import  upload  from "../middlewares/uploadMiddleware.js";
import multer from "multer";
import Order from "../models/Order.js";

export const getSellerDashboardStats = async (req, res) => {
  try {
    const sellerId = req.user._id;

    const totalAssets = await Asset.countDocuments({ seller: sellerId });
    const approvedAssets = await Asset.countDocuments({
      seller: sellerId,
      status: "approved",
    });
    const pendingAssets = await Asset.countDocuments({
      seller: sellerId,
      status: "pending",
    });

    // Sum of price across approved assets * salesCount, if you track sales this way.
    // Adjust this once your Order model exists — for now, based on what's on Asset.
    const approved = await Asset.find({
      seller: sellerId,
      status: "approved",
    }).select("price salesCount");

    const totalEarnings = approved.reduce(
      (sum, asset) => sum + (asset.price || 0) * (asset.salesCount || 0),
      0
    );

    res.json({
      totalAssets,
      approvedAssets,
      pendingAssets,
      totalEarnings,
    });
  } catch (err) {
    console.error("Seller dashboard stats error:", err);
    res.status(500).json({ message: "Failed to load dashboard stats" });
  }
};

// GET /api/assets/mine — seller's own uploaded assets
export const getMyAssets = async (req, res) => {
  try {
    const assets = await Asset.find({ seller: req.user._id })
      .sort({ createdAt: -1 });

    const assetsWithPreview = assets.map((asset) => {
      let previewUrl = null;
      if (asset.publicId) {
        previewUrl = cloudinary.url(asset.publicId, {
          transformation: [{ width: 200, crop: "limit", quality: "60" }],
          secure: true,
        });
      }

      return {
        _id: asset._id,
        title: asset.title,
        type: asset.fileType,
        category: asset.category,
        price: asset.price,
        status: asset.status,
        previewUrl,
        createdAt: asset.createdAt,
      };
    });

    res.json({ success: true, assets: assetsWithPreview });
  } catch (err) {
    console.error("Get My Assets Error:", err);
    res.status(500).json({ message: "Failed to load your assets" });
  }
};


const runMulterUpload = (req, res) => {
  return new Promise((resolve, reject) => {
    upload.fields([
      { name: "assetFile", maxCount: 1 },
      { name: "previewImage", maxCount: 1 },
    ])(req, res, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
};

export const uploadAsset = async (req, res) => {
  try {
    // wait for multer to actually finish parsing before touching req.files
    await runMulterUpload(req, res);
    console.log("BODY:", req.body);

    const assetFile = req.files?.assetFile?.[0];
    const previewImage = req.files?.previewImage?.[0];

    if (!assetFile || !previewImage) {
      return res.status(400).json({
        message: "Asset file & preview image are required",
      });
    }

    const { title, description, category, price, tags, license, isFree } = req.body;
    const isFreeBool = isFree === "true" || isFree === true;
    console.log("price:", price, "isFree:", isFree, "isFreeBool:", isFreeBool);
    const asset = await Asset.create({
      title,
      description,
      category,
      price: isFree ? price : 0,
      license,
      isFree: isFreeBool,
      tags: tags?.split(",").map((t) => t.trim()),
      assetUrl: assetFile.path,
      previewUrl: previewImage.path,
      fileType: assetFile.mimetype,
      fileSize: assetFile.size,
      publicId: assetFile.filename || assetFile.public_id,
      secureUrl: assetFile.secure_url || assetFile.path,
      seller: req.user._id,
      status: "pending",
    });

    res.status(201).json({
      message: "Asset submitted for review",
      asset,
    });
  } catch (error) {
    console.error(error);
    // multer errors will land here too now
    res.status(error.message?.includes("format") ? 400 : 500).json({
      message: error.message || "Upload failed",
    });
  }
};



export const getSellerProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select(
      "name email bio country avatarUrl isVerifiedCreator creatorProfile status"
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const totalAssets = await Asset.countDocuments({ seller: req.user._id });
    const approvedAssets = await Asset.find({
      seller: req.user._id,
      status: "approved",
    }).select("price salesCount");

    const totalSales = approvedAssets.reduce(
      (sum, a) => sum + (a.salesCount || 0),
      0
    );
    const totalEarnings = approvedAssets.reduce(
      (sum, a) => sum + (a.price || 0) * (a.salesCount || 0),
      0
    );

    res.json({
      user,
      stats: { totalAssets, totalSales, totalEarnings },
    });
  } catch (err) {
    console.error("Get seller profile error:", err);
    res.status(500).json({ message: "Failed to load profile" });
  }
};

export const updateSellerProfile = async (req, res) => {
  try {
    const { name, bio, country, portfolioUrl, specialization } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name !== undefined) user.name = name;
    if (bio !== undefined) user.bio = bio;
    if (country !== undefined) user.country = country;
    if (portfolioUrl !== undefined) user.creatorProfile.portfolioUrl = portfolioUrl;
    if (specialization !== undefined) user.creatorProfile.specialization = specialization;

    await user.save({ validateModifiedOnly: true });

    res.json({ message: "Profile updated", user });
  } catch (err) {
    console.error("Update seller profile error:", err);
    res.status(500).json({ message: "Failed to update profile" });
  }
};

export const getSellerEarnings = async (req, res) => {
  try {
    const sellerId = req.user._id;

    const earnings = await Order.aggregate([
      { $match: { status: "paid" } },
      { $unwind: "$items" },
      { $match: { "items.seller": sellerId } },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          totalEarnings: { $sum: "$items.price" },
          totalSales: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
    ]);

    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];

    const formatted = earnings.map((e) => ({
      month: `${monthNames[e._id.month - 1]} ${e._id.year}`,
      amount: e.totalEarnings,
      sales: e.totalSales,
    }));

    const totalLifetimeEarnings = earnings.reduce((sum, e) => sum + e.totalEarnings, 0);

    res.json({
      earnings: formatted,
      totalLifetimeEarnings,
    });
  } catch (err) {
    console.error("Get seller earnings error:", err);
    res.status(500).json({ message: "Failed to load earnings" });
  }
};