import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { sellerOnly } from "../middlewares/sellerMiddleware.js";
import { getPublicAssets , getAssetDetails,getMyNotifications, markAllNotificationsRead,markNotificationRead } from "../controllers/assetController.js";

const router = express.Router();

// Public marketplace endpoint
router.get("/public", getPublicAssets);
router.get("/:id/details", getAssetDetails);
router.get("/notifications", protect, getMyNotifications);
router.patch("/notifications/:notificationId/read", protect, markNotificationRead);
router.patch("/notifications/read-all", protect, markAllNotificationsRead);

export default router;
