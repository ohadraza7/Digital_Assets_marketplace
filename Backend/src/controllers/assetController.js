import Asset from "../models/Asset.js";
import cloudinary from "../config/cloudinary.js";
import User from "../models/User.js";

// Get logged-in user's notifications
export const getMyNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("notifications");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // newest first
    const notifications = [...user.notifications].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    const unreadCount = notifications.filter((n) => !n.read).length;

    res.json({ notifications, unreadCount });
  } catch (err) {
    console.error("Get notifications error:", err);
    res.status(500).json({ message: "Failed to load notifications" });
  }
};

// Mark a single notification as read
export const markNotificationRead = async (req, res) => {
  try {
    const { notificationId } = req.params;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const notification = user.notifications.id(notificationId);
    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    notification.read = true;
    await user.save({ validateModifiedOnly: true });

    res.json({ message: "Marked as read", notification });
  } catch (err) {
    console.error("Mark notification read error:", err);
    res.status(500).json({ message: "Failed to update notification" });
  }
};

// Mark all as read
export const markAllNotificationsRead = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.notifications.forEach((n) => {
      n.read = true;
    });

    await user.save({ validateModifiedOnly: true });

    res.json({ message: "All notifications marked as read" });
  } catch (err) {
    console.error("Mark all read error:", err);
    res.status(500).json({ message: "Failed to update notifications" });
  }
};

// GET /api/assets/public

export const getPublicAssets = async (req, res) => {
  try {
    const assets = await Asset.aggregate([
      { $match: { status: "approved" } },
      {
        $lookup: {
          from: "users",
          localField: "seller",
          foreignField: "_id",
          as: "seller",
        },
      },
      { $unwind: "$seller" },
      {
        $match: {
          "seller.isSuspended": { $ne: true },
        },
      },
      { $sort: { createdAt: -1 } },
      {
        $project: {
          title: 1,
          price: 1,
          fileType: 1,
          category: 1,
          publicId: 1,
          createdAt: 1,
          seller: {
            _id: "$seller._id",
            name: "$seller.name",
            country: "$seller.country",
            isVerifiedCreator: "$seller.isVerifiedCreator",
          },
        },
      },
    ]);

    const assetsWithPreview = assets.map((asset) => {
      const previewUrl = cloudinary.url(asset.publicId, {
        transformation: [
          { width: 600, crop: "limit", quality: "50" },
          {
            overlay: {
              font_family: "poppins",
              font_size: 60,
              text: "Digi Assets",
            },
          },
          { gravity: "south_east", opacity: 80, x: 10, y: 10 },
        ],
        secure: true,
      });

      return {
        _id: asset._id,
        title: asset.title,
        price: asset.price,
        type: asset.fileType,
        category: asset.category,
        seller: asset.seller,
        previewUrl,
      };
    });

    res.json({
      success: true,
      assets: assetsWithPreview,
    });
  } catch (err) {
    console.error("Get Public Assets Error:", err);
    res.status(500).json({ message: "Failed to load assets" });
  }
};

// GET /api/assets/:id/details

export const getAssetDetails = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id)
      .select(
        "title description price category publicId fileType seller tags createdAt"
      )
      .populate("seller", "name country avatarUrl");

    if (!asset) return res.status(404).json({ message: "Asset not found" });

    // Generate secure preview
    const previewUrl = cloudinary.url(asset.publicId, {
      transformation: [
        { width: 900, quality: "100", crop: "limit" },
        {
          overlay: {
            font_family: "Arial",
            font_size: 48,
            text: "PREVIEW ONLY",
          },
        },
        { gravity: "south_east", opacity: 100, x: 10, y: 10 },
        { effect: "blur:120" },
      ],
      secure: true,
    });

    return res.json({
      _id: asset._id,
      title: asset.title,
      description: asset.description,
      category: asset.category,
      price: asset.price,
      type: asset.fileType,
      tags: asset.tags,
      license: asset.license,
      seller: asset.seller,
      createdAt: asset.createdAt,
      previewUrl,
      // DO NOT SEND secureUrl or assetUrl
    });
  } catch (err) {
    console.error("Asset details error", err);
    res.status(500).json({ message: "Failed to load details" });
  }
};
