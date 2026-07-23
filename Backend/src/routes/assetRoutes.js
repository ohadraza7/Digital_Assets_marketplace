import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import { uploadAsset } from "../controllers/assetController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { sellerOnly } from "../middlewares/sellerMiddleware.js";
import { getPublicAssets , getMyAssets, getAssetDetails } from "../controllers/assetController.js";

const router = express.Router();

router.post(
  "/upload",
  protect,
  sellerOnly,
  (req, res, next) => {
    upload.fields([
      { name: "assetFile", maxCount: 1 },
      { name: "previewImage", maxCount: 1 },
    ])(req, res, (err) => {
      if (err) {
        console.error("=== MULTER ERROR ===", err);
        return res.status(400).json({ message: err.message });
      }
      next();
    });
  },
  uploadAsset
);
// Public marketplace endpoint
router.get("/public", getPublicAssets);
router.get("/:id/details", getAssetDetails);
router.get("/mine", protect, getMyAssets); // adjust middleware name to match yours

// buyer routes can be added here

export default router;
