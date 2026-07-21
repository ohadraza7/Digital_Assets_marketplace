import Asset from "../models/Asset.js";
import Cart from "../models/Cart.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

// POST /api/buyer/cart/add
export const addToCart = async (req, res) => {
  const buyerId = req.user.id;
  const { assetId } = req.body;

  const asset = await Asset.findById(assetId);

  if (!asset || asset.status !== "approved")
    return res.status(404).json({ message: "Asset unavailable" });

  let cart = await Cart.findOne({ buyer: buyerId });

  if (!cart) cart = await Cart.create({ buyer: buyerId, items: [] });

  // Prevent duplicate asset entry
  if (cart.items.some((i) => i.asset.toString() === assetId)) {
    const populatedCart = await Cart.findById(cart._id).populate(
      "items.asset",
      "title price previewUrl category"
    );
    return res.json({
      success: true,
      cart: populatedCart,
      message: "Already in cart",
    });
  }

  cart.items.push({
    asset: assetId,
    price: asset.price,
  });

  await cart.save();

  const populatedCart = await Cart.findById(cart._id).populate(
    "items.asset",
    "title price previewUrl category"
  );

  res.json({ success: true, cart: populatedCart });
};

// remove DELETE /api/buyer/cart/remove/:assetId

export const removeFromCart = async (req, res) => {
  try {
    const buyerId = req.user.id;
    const { assetId } = req.params;

    console.log("Removing asset:", assetId);

    const cart = await Cart.findOne({ buyer: buyerId });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    // Filter out removed item
    cart.items = cart.items.filter((i) => i.asset.toString() !== assetId);

    await cart.save();

    // Re-populate so frontend stays consistent
    const populatedCart = await Cart.findById(cart._id).populate(
      "items.asset",
      "title price previewUrl category"
    );

    console.log("Cart after removal:", populatedCart.items);

    return res.json({
      success: true,
      cart: populatedCart,
    });
  } catch (err) {
    console.log("Remove cart error", err);
    return res.status(500).json({
      success: false,
      message: "Failed to remove item",
    });
  }
};

// GET /api/buyer/cart

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ buyer: req.user.id }).populate(
    "items.asset",
    "title category previewUrl seller price"
  );

  res.json(cart || { buyer: req.user.id, items: [] });
};

// GET /api/buyer/purchases

export const getMyPurchases = async (req, res) => {
  const buyerId = req.user.id;

  const orders = await Order.find({
    buyer: buyerId,
    status: "paid",
  })
    .populate({
      path: "items.asset",
      select: "title price thumbnail",
    })
    .populate("buyer", "name email");

  res.json({ success: true, orders });
};

// GET /api/buyer/download/:assetId

export const downloadPurchasedAsset = async (req, res) => {
  const buyerId = req.user.id;
  const { assetId } = req.params;

  const hasPurchased = await Order.findOne({
    buyer: buyerId,
    status: "paid",
    "items.asset": assetId,
  });

  if (!hasPurchased)
    return res.status(403).json({
      success: false,
      message: "You do not own this asset.",
    });

  const asset = await Asset.findById(assetId);

  res.json({
    success: true,
    downloadUrl: asset.secureUrl, // FULL QUALITY
  });
};
