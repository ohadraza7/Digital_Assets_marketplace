import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import api from "../../services/api";

export default function AssetDetails() {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const [asset, setAsset] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) {
      return;
    } // safety check

    const fetchDetails = async () => {
      try {
        console.log("Fetching details for asset ID:", id);

        const res = await api.get(
          `/assets/${id}/details`
        );

        setAsset(res.data);
      } catch (err) {
        console.log("Failed to load asset", err);
        navigate("/buyer"); // fallback redirect
      }
    };

    fetchDetails();
  }, [id]);
  if (!asset) return <p>Loading asset details…</p>;
  const handleAddToCart = async () => {
    if (!asset) return;
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("You need to be logged in to add items to the cart.");
      return navigate("/login", {
        state: { redirectTo: `/buyer/asset/${asset._id}` },
      });
    }
    await addToCart(asset._id);
  };
  const handleBuyClick = async () => {
    if (!asset) return;
    const token = localStorage.getItem("token");

    if (!token) {
      return navigate("/login", {
        state: { redirectTo: `/buyer/asset/${asset._id}` },
      });
    }
    await addToCart(asset._id);

    setTimeout(() => navigate(`/buyer/checkout`), 500);
  };

  if (!asset) return <p>Loading...</p>;
  const renderPreview = () => {
    // IMAGE / GRAPHICS
    if (
      asset.type === "image" ||
      asset.category === "photo" ||
      asset.category === "graphic"
    ) {
      return (
        <img
          src={asset.previewUrl}
          alt={asset.title}
          className="w-full rounded select-none"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
        />
      );
    }

    // VIDEO
    if (asset.category === "video") {
      return (
        <video
          src={asset.previewUrl}
          controls
          autoPlay
          className="w-full rounded"
          disablePictureInPicture
          controlsList="nodownload "
          onContextMenu={(e) => e.preventDefault()}
        />
      );
    }

    // AUDIO
    if (asset.category === "music") {
      return (
        <audio
          src={asset.previewUrl}
          controls
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
        />
      );
    }

    return <p>No preview available</p>;
  };
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* LEFT — Preview */}
      <div className="bg-white rounded shadow p-4">
        {renderPreview()}
        <p className="mt-2 text-sm opacity-60">
          Preview only — full resolution unlocks after purchase
        </p>
      </div>

      {/* RIGHT — Info */}
      <div className="bg-white flex flex-col justify-center gap-5 rounded shadow p-4">
        <h1 className="text-2xl font-semibold">{asset.title}</h1>

        <p className="mt-3 text-xl ">
          <strong>Description:</strong> {asset.description}
        </p>
        <span className="mt-2   text-sm rounded">
          <p className="  text-xl rounded mt-1 ">
            <strong>Category:</strong> {asset.category}
          </p>
        </span>
        <p className="mt-1 text-xl rounded ">
          <strong>Type:</strong> {asset.type}
        </p>

        <p className="mt-2   text-xl rounded ">
          <strong>License:</strong> {asset.license}
        </p>

        {asset?.seller?.isVerifiedCreator ? (
          <span className="bg-green-200 py-1 px-3 text-green-500 text-xl block rounded w-max">
            Verified Creator
          </span>
        ) : (
          <span className="bg-yellow-200 py-1 px-3 text-red-500 text-xl block rounded w-max">
            Creator Not Verified
          </span>
        )}

        <p className="mt-2 text-xl rounded ">
          <strong>Creator:</strong>{" "}
          <strong className="bg-gray-200 py-1 px-2  rounded">
            {asset?.seller?.name}
          </strong>
        </p>
        <span className="mt-2 text-xl rounded ">
          <strong>Created At:</strong>{" "}
          <p className="bg-gray-200 py-1 px-2 rounded inline-block">
            {new Date(asset.createdAt).toDateString()}
          </p>
        </span>

        <div className="flex justify-between items-center mt-5">
          <h2 className="text-xl font-bold">
            <strong>Price:</strong> ${asset.price}
          </h2>
          <div className="flex gap-4">
            <button
              className="px-4 py-2.5 bg-black text-white rounded"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>

            <button className="px-4 py-2 btn rounded" onClick={handleBuyClick}>
              Buy & Unlock Full Asset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
