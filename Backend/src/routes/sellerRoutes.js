import express from "express";
import {protect} from "../middlewares/authMiddleware.js";
import {sellerOnly} from "../middlewares/sellerMiddleware.js";
import {getSellerDashboardStats, getMyAssets, uploadAsset, getSellerProfile, updateSellerProfile, getSellerEarnings} from "../controllers/sellerAssetController.js";

const router = express.Router();
router.get("/dashboard/stats", protect, sellerOnly, getSellerDashboardStats);
router.get("/mine", protect, sellerOnly, getMyAssets); // adjust middleware name to match yours
router.post("/upload/asset", protect, sellerOnly, uploadAsset); // adjust middleware name to match yours
router.get("/profile", protect, sellerOnly, getSellerProfile);
router.put("/profile", protect, sellerOnly, updateSellerProfile);
router.get("/earnings", protect, sellerOnly, getSellerEarnings);

export default router;