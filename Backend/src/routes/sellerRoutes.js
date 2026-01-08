import express from "express";
import {
  getSellerEarnings,
  sellerDashboardStats,
  getMyAssets,
} from "../controllers/sellerDashboardController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { sellerOnly } from "../middlewares/sellerMiddleware.js";

const router = express.Router();

router.get("/dashboard-stats", protect, sellerOnly, sellerDashboardStats);
router.get("/dashboard-earning", protect, sellerOnly, getSellerEarnings);
router.get("/dashboard-get-my-assets", protect, sellerOnly, getMyAssets);

export default router;
