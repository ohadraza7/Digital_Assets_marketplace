import Asset from "../models/Asset.js";
import cloudinary from "../config/cloudinary.js";

export const uploadAsset = async (req, res) => {

    console.log("=== UPLOAD DEBUG ===");
  console.log("req.files:", req.files);
  console.log("req.body:", req.body);
  console.log("====================");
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
          { gravity: "south_east", opacity: 100, x: 10, y: 10 },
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
        { width: 900, quality: "45", crop: "limit" },
        {
          overlay: {
            font_family: "Arial",
            font_size: 48,
            text: "PREVIEW ONLY",
          },
        },
        { gravity: "south_east", opacity: 60, x: 10, y: 10 },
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
