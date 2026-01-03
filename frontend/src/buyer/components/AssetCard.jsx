import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";

export default function AssetCard({ asset }) {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const handleAddToCartClick = () => {
    if (!asset) return;

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("You need to be logged in to add items to the cart.");
      return navigate("/login", {
        state: { redirectTo: `/buyer` },
      });
    }
    addToCart(asset._id);
  };
  return (
    <div className="h-full bg-white shadow rounded p-3 h-auto border select-none">
      {/* Secure Preview */}
      <div>
        {asset?.category === "photo" ? (
          <img
            src={asset.previewUrl}
            alt={asset.title}
            className="w-full  object-cover rounded "
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
        ) : (
          <video
            src={asset.previewUrl}
            alt={asset.title}
            className="w-full rounded object-cover"
            muted
            loop
            disablePictureInPicture
            autoPlay
            draggable={false}
            controls={true}
            onContextMenu={(e) => e.preventDefault()}
          />
        )}
      </div>

      {/* Meta */}

      <div className="mt-2 space-y-1 space-x-2">
        <span className="text-xs px-2 py-1 bg-gray-200 rounded">
          {asset?.seller?.isVerifiedCreator ? (
            <span className="text-green-500 ">Verified Creator</span>
          ) : (
            "Creator"
          )}
        </span>
        <span className="text-xs px-2 py-1 bg-gray-200 rounded">
          {asset.category}
        </span>
        <span className="text-xs px-2 py-1 bg-gray-200 rounded">
          {asset?.type}
        </span>

        <h3 className="font-semibold mt-1">{asset.title}</h3>

        <p className="text-sm text-gray-500">
          {asset?.seller?.name || "Creator"}
        </p>

        <div className="flex justify-between  mt-2">
          <span className="font-bold">${asset.price}</span>

          <div className="space-x-4 items-right flex ">
            <button
              className="px-4 py-2.5 rounded bg-black text-white"
              onClick={handleAddToCartClick}
            >
              Add Cart
            </button>

            <button
              className=" rounded btn"
              onClick={() => navigate(`/marketplace/asset/${asset._id}`)}
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
