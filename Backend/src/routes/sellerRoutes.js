import express from "express";
import { sellerDashboardStats } from "../controllers/sellerDashboardController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { sellerOnly } from "../middlewares/sellerMiddleware.js";

const router = express.Router();

router.get("/dashbboard-stats", protect, sellerOnly, sellerDashboardStats);

export default router;
