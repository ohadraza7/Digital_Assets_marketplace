import Asset from "../models/Asset.js";
import cloudinary from "../config/cloudinary.js";

export const uploadAsset = async (req, res) => {
  try {
    const assetFile = req.files?.assetFile?.[0];
    const previewImage = req.files?.previewImage?.[0];

    if (!assetFile || !previewImage) {
      return res.status(400).json({
        message: "Asset file & preview image are required",
      });
    }

    const { title, description, category, price, tags, license, isFree } =
      req.body;

    const asset = await Asset.create({
      title,
      description,
      category,
      price: isFree ? 0 : price,
      license,
      isFree,

      tags: tags?.split(",").map((t) => t.trim()),

      // Cloudinary + Multer paths
      assetUrl: assetFile.path,
      previewUrl: previewImage.path,

      // store metadata
      fileType: assetFile.mimetype,
      fileSize: assetFile.size,

      // optional — stored if available
      publicId: assetFile.filename || assetFile.public_id,
      secureUrl: assetFile.secure_url || assetFile.path,

      seller: req.user._id,
      status: "pending", // marketplace workflow
    });

    res.status(201).json({
      message: "Asset submitted for review",
      asset,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Upload failed",
      error: error.message,
    });
  }
};

// GET /api/assets/public

export const getPublicAssets = async (req, res) => {
  try {
    const assets = await Asset.find({ status: "approved" })
      .select("title price category fileType publicId seller createdAt")
      .populate("seller", "name country isVerified")
      .sort({ createdAt: -1 });

    // attach preview URL PER ASSET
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
          // { effect: "blur:200" },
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
    console.log("Get Public Assets Error:", err);
    res.status(500).json({ message: "Failed to load assets" });
  }
};

// GET /api/assets/:id/preview

export const getAssetPreview = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.id).select(
      "publicId title category"
    );

    if (!asset) return res.status(404).json({ message: "Asset not found" });

    const previewUrl = cloudinary.url(asset.publicId, {
      transformation: [
        { width: 800, crop: "limit", quality: "50" },
        {
          overlay: {
            font_family: "Arial",
            font_size: 50,
            text: "PREVIEW ONLY",
          },
        },
        { gravity: "center", opacity: 70 },
        { effect: "blur:150" },
      ],
      secure: true,
    });

    res.json({
      id: asset._id,
      title: asset.title,
      category: asset.category,
      previewUrl,
    });
  } catch (err) {
    console.log("Preview fetch error", err);
    res.status(500).json({ message: "Error generating preview" });
  }
};
