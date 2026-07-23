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
    <div className="h-full flex flex-col bg-white shadow rounded p-3 border select-none">
      {/* Secure Preview */}
      <div className="w-full aspect-square overflow-hidden rounded">
        {asset?.category === "photo" ? (
          <img
            src={asset.previewUrl}
            alt={asset.title}
            className="w-full h-full object-cover"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
        ) : (
          <video
            src={asset.previewUrl}
            className="w-full h-full object-cover"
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
      <div className="mt-2 space-y-1 space-x-2 flex-1 flex flex-col">


        <h3 className="font-semibold mt-1">{asset.title}</h3>
  <span className="font-bold">${asset.price}</span>


        <p className="text-sm text-gray-500">
          {asset?.seller?.name || "Creator"}
        </p>
        <span className="text-xs px-2 py-1 bg-gray-200 rounded">
          {asset?.seller?.isVerifiedCreator ? (
            <span className="text-green-500">Verified Creator</span>
          ) : (
            <span className="text-red-500">Unverified Creator</span>
          )}
        </span>

<div className="flex flex-col gap-2 mt-auto pt-2">

  <div className="flex gap-2">
    <button
      className="flex-1 px-3 py-2 rounded bg-black text-white text-sm"
      onClick={handleAddToCartClick}
    >
      Add Cart
    </button>

    <button
      className="flex-1 px-3 py-2 rounded btn text-sm"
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