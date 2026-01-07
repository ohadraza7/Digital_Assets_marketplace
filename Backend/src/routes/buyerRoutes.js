import {
  addToCart,
  getCart,
  removeFromCart,
  getMyPurchases,
  downloadPurchasedAsset,
} from "../controllers/buyerAssetContoller.js";
import { createCheckoutSession } from "../controllers/checkoutController.js";
import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { buyerOnly } from "../middlewares/buyerMiddleware.js";

const router = express.Router();

router.get("/cart", protect, buyerOnly, getCart);
router.post("/cart/add", protect, buyerOnly, addToCart);
router.delete("/cart/remove/:assetId", protect, buyerOnly, removeFromCart);
router.post("/create-session", protect, buyerOnly, createCheckoutSession);
router.get("/purchases", protect, buyerOnly, getMyPurchases);
router.get(
  "/assets/assetsId/download",
  protect,
  buyerOnly,
  downloadPurchasedAsset
);

export default router;
