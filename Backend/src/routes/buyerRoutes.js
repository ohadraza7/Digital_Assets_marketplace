import {
  addToCart,
  getCart,
  removeFromCart,
} from "../controllers/buyerAssetContoller.js";
import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { buyerOnly } from "../middlewares/buyerMiddleware.js";

const router = express.Router();

router.get("/", protect, buyerOnly, getCart);
router.post("/add", protect, buyerOnly, addToCart);
router.delete("/remove/:assetId", protect, buyerOnly, removeFromCart);

export default router;
