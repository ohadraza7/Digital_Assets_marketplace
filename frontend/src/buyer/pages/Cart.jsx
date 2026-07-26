import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { getCategoryStyle } from "../../utils/categoryStyles";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const safeCart = Array.isArray(cart) ? cart : [];
  const total = safeCart.reduce((sum, i) => sum + (i.price || 0), 0);

  if (safeCart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="font-display text-2xl font-bold text-[#17171B] mb-6">
          My Cart
        </h1>
        <div className="border border-dashed border-[#E6E4DF] rounded-2xl bg-white py-16 text-center">
          <p className="text-[#17171B] font-medium mb-1">Your cart is empty.</p>
          <p className="text-sm text-[#6B6B76] mb-5">
            Browse the marketplace and add something you like.
          </p>
          <button
            onClick={() => navigate("/marketplace")}
            className="px-5 py-2 rounded-full bg-[#17171B] text-white text-sm font-medium hover:bg-[#4F3DF5] transition-colors"
          >
            Go to Marketplace
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-6">
        My Cart
      </h1>

      <div className="bg-white border border-[#E6E4DF] rounded-2xl divide-y divide-dashed divide-[#E6E4DF] overflow-hidden">
        {safeCart.map((item) => {
          const style = getCategoryStyle(item.asset?.category);
          return (
            <div
              key={item._id}
              className="flex items-center gap-4 p-4 sm:p-5"
            >
              {item.asset?.previewUrl ? (
                <img
                  src={item.asset.previewUrl}
                  alt={item.asset.title}
                  className="w-16 h-16 rounded-lg object-cover flex-shrink-0 bg-[#F1F0EC]"
                />
              ) : (
                <div
                  className="w-16 h-16 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-mono text-[10px] uppercase font-semibold"
                  style={{ backgroundColor: style.color }}
                >
                  {style.abbr}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#17171B] truncate">
                  {item.asset?.title}
                </p>
                <p className="font-mono text-xs text-[#6B6B76] uppercase tracking-widest mt-1">
                  {style.label}
                </p>
              </div>

              <span className="font-mono font-bold text-[#17171B] whitespace-nowrap">
                ${item.price || 0}
              </span>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => navigate(`/marketplace/asset/${item.asset._id}`)}
                  className="text-xs font-medium text-[#6B6B76] hover:text-[#17171B] transition-colors px-2 py-1.5"
                >
                  View
                </button>
                <button
                  onClick={() => removeFromCart(item.asset._id)}
                  className="text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg px-2 py-1.5 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-end justify-between mt-6 bg-white border border-[#E6E4DF] rounded-2xl p-5">
        <div>
          <p className="text-sm text-[#6B6B76]">
            {safeCart.length} {safeCart.length === 1 ? "item" : "items"}
          </p>
          <p className="font-mono text-xl font-bold text-[#17171B] mt-1">
            ${total}
          </p>
        </div>
        <button
          onClick={() => navigate("/buyer/checkout")}
          className="px-6 py-3 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}