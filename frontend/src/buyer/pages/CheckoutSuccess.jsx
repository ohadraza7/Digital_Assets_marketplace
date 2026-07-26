import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = params.get("session_id");

  useEffect(() => {
    console.log("Stripe Session ID:", sessionId);
  }, [sessionId]);

  return (
    <div className="max-w-md mx-auto px-6 py-24 text-center font-body">
      <div
        className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center text-white font-mono text-sm font-bold"
        style={{ backgroundColor: "#0EA88B" }}
      >
        ✓
      </div>
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-2">
        Payment successful
      </h1>
      <p className="text-sm text-[#6B6B76] mb-8">
        Your order is being verified. Full asset access will unlock shortly
        under My Purchases.
      </p>
      <button
        onClick={() => navigate("/buyer/purchases")}
        className="px-6 py-3 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors"
      >
        Go to My Purchases
      </button>
    </div>
  );
}