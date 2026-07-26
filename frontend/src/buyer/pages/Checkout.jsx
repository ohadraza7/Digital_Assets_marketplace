import { useContext, useMemo } from "react";
import { CartContext } from "../../context/CartContext";
import api from "../../services/api";
import { getCategoryStyle } from "../../utils/categoryStyles";

export default function Checkout() {
  const { cart } = useContext(CartContext);

  const subtotal = useMemo(
    () => cart?.reduce((sum, i) => sum + (i.price || 0), 0) ?? 0,
    [cart]
  );

  const platformFee = subtotal * 0.05;
  const tax = subtotal * 0.12;
  const total = subtotal + tax + platformFee;

  const handleCheckout = async () => {
    const res = await api.post("checkout/create-session");
    window.location.href = res.data.url;
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 font-body">
      {/* LEFT — CART ITEMS REVIEW */}
      <div className="lg:col-span-2 bg-white border border-[#E6E4DF] rounded-2xl p-5">
        <h1 className="font-display text-xl font-bold text-[#17171B] mb-4">
          Review Your Order
        </h1>

        {!cart?.length && (
          <p className="text-sm text-[#6B6B76]">Your cart is empty.</p>
        )}

        <div className="space-y-3">
          {cart?.map((item) => {
            const style = getCategoryStyle(item?.asset?.category);
            return (
              <div
                key={item._id}
                className="flex items-center justify-between border border-[#E6E4DF] rounded-xl p-4"
              >
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: style.color }}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
                      {style.label}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#17171B]">
                    {item?.asset?.title || "Untitled asset"}
                  </h3>
                  <p className="text-sm text-[#6B6B76] mt-0.5">
                    Creator: {item?.asset?.seller?.name}
                  </p>
                </div>

                <p className="font-mono font-bold text-[#17171B]">
                  ${item.price}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT — ORDER SUMMARY */}
      <div className="bg-white border border-[#E6E4DF] rounded-2xl p-5 h-max">
        <h2 className="font-display text-lg font-bold text-[#17171B] mb-4">
          Order Summary
        </h2>

        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between text-[#6B6B76]">
            <span>Subtotal</span>
            <span className="font-mono font-medium text-[#17171B]">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between text-[#6B6B76]">
            <span>Platform Fee (5%)</span>
            <span className="font-mono font-medium text-[#17171B]">
              ${platformFee.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between text-[#6B6B76]">
            <span>Tax (12%)</span>
            <span className="font-mono font-medium text-[#17171B]">
              ${tax.toFixed(2)}
            </span>
          </div>

          <div className="border-t border-[#E6E4DF] my-2" />

          <div className="flex justify-between text-base">
            <span className="font-semibold text-[#17171B]">Total</span>
            <span className="font-mono font-bold text-[#17171B]">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        <button
          disabled={!cart?.length}
          className="mt-5 w-full bg-[#17171B] text-white py-3 rounded-full font-semibold hover:bg-[#4F3DF5] transition-colors disabled:bg-[#D9D7D1] disabled:cursor-not-allowed"
          onClick={handleCheckout}
        >
          Proceed to Payment
        </button>

        <p className="text-xs mt-3 text-[#6B6B76] text-center">
          Assets unlock instantly after successful payment.
        </p>
      </div>
    </div>
  );
}