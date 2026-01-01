import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import { uploadAsset } from "../controllers/assetController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { sellerOnly } from "../middlewares/sellerMiddleware.js";
import { getAssetPreview } from "../controllers/assetController.js";
import { getPublicAssets } from "../controllers/assetController.js";

const router = express.Router();

router.post(
  "/upload",
  protect,
  sellerOnly,
  upload.fields([
    { name: "assetFile", maxCount: 1 },
    { name: "previewImage", maxCount: 1 },
  ]),
  uploadAsset
);
// Public marketplace endpoint
router.get("/public", getPublicAssets);
router.get("/assets/:id/preview", getAssetPreview);

// buyer routes can be added here

export default router;
