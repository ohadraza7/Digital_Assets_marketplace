import { useContext, useMemo } from "react";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";

export default function Checkout() {
  const { cart, removeFromCart } = useContext(CartContext);

  // PRICE SUMMARY
  const subtotal = useMemo(
    () => cart?.reduce((sum, i) => sum + (i.price || 0), 0),
    [cart]
  );

  const platformFee = subtotal * 0.05;
  const tax = subtotal * 0.12;
  const total = subtotal + tax + platformFee;

  const handleProceed = () => {
    if (!cart?.length) {
      toast.error("Cart is empty");
      return;
    }

    toast.success("Proceeding to payment…");

    // next step (coming later)
    // navigate("/buyer/checkout/payment")
  };

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT — CART ITEMS REVIEW */}
      <div className="lg:col-span-2 bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-3">Review Your Order</h2>

        {!cart?.length && <p className="text-gray-500">Your cart is empty.</p>}

        <div className="space-y-3">
          {cart?.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between border rounded p-3"
            >
              <div>
                <h3 className="font-semibold">
                  {item?.asset?.title || "Untitled asset"}
                </h3>

                <p className="text-sm text-gray-500">
                  {item?.asset?.category?.toUpperCase()}
                </p>

                <p className="text-sm text-gray-500">
                  Creator: {item?.asset?.seller?.name}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <p className="font-bold">${item.price}</p>

                {/* <button
                  className="px-3 py-1 bg-red-500 text-white rounded"
                  onClick={() => removeFromCart(item.asset._id)}
                >
                  Remove
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — ORDER SUMMARY */}
      <div className="bg-white shadow rounded p-4 h-max">
        <h2 className="text-xl font-semibold mb-3">Order Summary</h2>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <div className="flex justify-between">
            <span>Platform Fee (5%)</span>
            <strong>${platformFee.toFixed(2)}</strong>
          </div>

          <div className="flex justify-between">
            <span>Tax (12%)</span>
            <strong>${tax.toFixed(2)}</strong>
          </div>

          <hr className="my-2" />

          <div className="flex justify-between text-lg">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </div>

        <button
          className="mt-5 w-full bg-black text-white py-2 rounded"
          onClick={handleProceed}
        >
          Proceed to Payment
        </button>

        <p className="text-xs mt-2 text-gray-500">
          Assets unlock instantly after successful payment.
        </p>
      </div>
    </div>
  );
}
