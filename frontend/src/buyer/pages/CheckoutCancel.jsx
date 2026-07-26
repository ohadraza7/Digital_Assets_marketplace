import { useNavigate } from "react-router-dom";

export default function CheckoutCancel() {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto px-6 py-24 text-center font-body">
      <div
        className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center text-white font-mono text-sm font-bold"
        style={{ backgroundColor: "#E4572E" }}
      >
        ✕
      </div>
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-2">
        Checkout canceled
      </h1>
      <p className="text-sm text-[#6B6B76] mb-8">
        Your payment wasn't completed. Your cart is still saved — you can
        try checking out again whenever you're ready.
      </p>
      <button
        onClick={() => navigate("/buyer/cart")}
        className="px-6 py-3 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors"
      >
        Back to Cart
      </button>
    </div>
  );
}