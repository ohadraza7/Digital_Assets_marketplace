import express from "express";
import Stripe from "stripe";
import Order from "../models/Order.js";
import Asset from "../models/Asset.js";

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post(
  "/",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        req.headers["stripe-signature"],
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.log("Webhook error:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      console.log("Payment successful:", session.id);

      const order = await Order.findOne({
        stripeSessionId: session.id,
      });

      if (!order) return res.status(404);

      order.status = "paid";
      order.paymentRef = session.payment_intent;
      order.stripePaymentId = session.payment_intent;
      await order.save();

      const populatedOrder = await Order.findById(order._id).populate("items.asset");
      for (const item of populatedOrder.items) {
      await Asset.findByIdAndUpdate(item.asset._id, {
      $inc: { salesCount: 1, downloads: 0 },
        });
      } 

      console.log("Order marked as PAID");
    }

    res.json({ received: true });
  }
);

export default router;
