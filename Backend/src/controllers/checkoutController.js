import Cart from "../models/Cart.js";
import Asset from "../models/Asset.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import { stripe } from "../config/stripe.js";

export const createCheckoutSession = async (req, res) => {
  try {
    const buyerId = req.user.id;
    const cart = await Cart.findOne({ buyer: buyerId }).populate(
      "items.asset",
      "title price seller"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const line_items = cart.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.asset.title,
        },
        unit_amount: item.asset.price * 100,
      },
      quantity: 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",

      customer_email: req.user.email,

      line_items,

      success_url: `${process.env.CLIENT_URL}/buyer/checkout/success?session_id={CHECKOUT_SESSION_ID}}`,
      cancel_url: `${process.env.CLIENT_URL}/buyer/checkout/cancel`,
      metadata: {
        buyerId,
      },
    });
    await Order.create({
      buyer: buyerId,
      items: cart.items.map((i) => ({
        asset: i.asset._id,
        price: i.asset.price,
        seller: i.asset.seller,
      })),

      totalAmount: cart.items.reduce((s, i) => s + i.price, 0),
      stripeSessionId: session.id,
      status: "pending",
    });
    console.log(cart);

    res.json({
      success: true,
      url: session.url,
    });
  } catch (err) {
    console.log("Stripe checkout error", err);
    res.status(500).json({ message: "Checkout failed" });
  }
};
