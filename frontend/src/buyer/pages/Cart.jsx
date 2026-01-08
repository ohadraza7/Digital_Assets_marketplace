import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  // ---- SAFETY: never trust API on first render ----
  const safeCart = Array.isArray(cart) ? cart : [];

  if (safeCart.length === 0) return <p className="p-4">Your cart is empty</p>;

  const total = safeCart.reduce((sum, i) => sum + (i.price || 0), 0);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">My Cart</h2>

      {safeCart.map((item) => (
        <div
          key={item._id}
          className="border p-3 rounded mb-2 flex justify-between align-center"
        >
          <span>
            <div>
              {item.asset.fileType.split("/", 1).toString() === "image" ? (
                <img
                  src={item.asset.previewUrl}
                  alt={item.asset.title}
                  className="w-full h-10 rounded object-cover"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                />
              ) : (
                <video
                  src={item.asset.previewUrl}
                  alt={item.asset.title}
                  className="w-full  h-10 rounded object-cover"
                  mute={true}
                  loop
                  controls={true}
                  disablePictureInPicture
                  autoPlay
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                />
              )}
            </div>
          </span>
          <span>
            <strong>Title: </strong>
            {item.asset.title}
          </span>

          <span>
            <strong>Price: </strong>${item.price || 0}
          </span>
          <div className="px-5 space-x-5">
            <button
              className="text-red-600 bg-red-100 px-3 py-2.5 rounded"
              onClick={() => removeFromCart(item.asset._id)}
            >
              Remove
            </button>
            <button
              className="btn btn-sm bg-blue-100 "
              onClick={() => navigate(`/marketplace/asset/${item.asset._id}`)}
            >
              View Details
            </button>
          </div>
        </div>
      ))}
      <div className="flex ">
        <div className="">
          <div className="mt-4  text-lg">
            <strong>Total Items: </strong>
            {safeCart.length}
          </div>
          <div className="mt-4 font-bold text-lg">Total: ${total}</div>
        </div>
        <button
          className="btn btn-primary ml-auto h-12 mt-6"
          onClick={() => navigate("/buyer/checkout")}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
