import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";
import api from "../../services/api";
import { getCategoryStyle } from "../../utils/categoryStyles";

function VerifiedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="inline-block align-middle">
      <path
        d="M12 2l2.4 1.8 2.9-.5 1.2 2.7 2.7 1.2-.5 2.9L22 12l-1.8 2.4.5 2.9-2.7 1.2-1.2 2.7-2.9-.5L12 22l-2.4-1.8-2.9.5-1.2-2.7-2.7-1.2.5-2.9L2 12l1.8-2.4-.5-2.9 2.7-1.2 1.2-2.7 2.9.5L12 2z"
        fill="#2F6FED"
      />
      <path
        d="M8.5 12.2l2.2 2.2 4.3-4.9"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MetaRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#E6E4DF] last:border-0">
      <span className="text-sm text-[#6B6B76]">{label}</span>
      <span className="text-sm font-medium text-[#17171B]">{value}</span>
    </div>
  );
}

export default function AssetDetails() {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const [asset, setAsset] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;

    const fetchDetails = async () => {
      try {
        const res = await api.get(`/assets/${id}/details`);
        setAsset(res.data);
      } catch (err) {
        console.error("Failed to load asset", err);
        navigate("/buyer");
      }
    };

    fetchDetails();
  }, [id]);

  const handleAddToCart = async () => {
    if (!asset) return;
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("You need to be logged in to add items to the cart.");
      return navigate("/login", { state: { redirectTo: `/buyer/asset/${asset._id}` } });
    }
    await addToCart(asset._id);
  };

  const handleBuyClick = async () => {
    if (!asset) return;
    const token = localStorage.getItem("token");

    if (!token) {
      return navigate("/login", { state: { redirectTo: `/buyer/asset/${asset._id}` } });
    }
    await addToCart(asset._id);
    setTimeout(() => navigate(`/buyer/checkout`), 500);
  };

  if (!asset) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-6 animate-pulse">
        <div className="aspect-[4/3] bg-[#F1F0EC] rounded-2xl" />
        <div className="space-y-3">
          <div className="h-6 w-1/2 bg-[#F1F0EC] rounded" />
          <div className="h-4 w-full bg-[#F1F0EC] rounded" />
          <div className="h-4 w-3/4 bg-[#F1F0EC] rounded" />
          <div className="h-10 w-1/3 bg-[#F1F0EC] rounded mt-6" />
        </div>
      </div>
    );
  }

  const style = getCategoryStyle(asset.category);

  const renderPreview = () => {
    if (asset.type === "image" || asset.category === "photo" || asset.category === "graphics") {
      return (
        <img
          src={asset.previewUrl}
          alt={asset.title}
          className="w-full rounded-xl select-none"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
        />
      );
    }

    if (asset.category === "video") {
      return (
        <video
          src={asset.previewUrl}
          controls
          autoPlay
          className="w-full rounded-xl"
          disablePictureInPicture
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
        />
      );
    }

    if (asset.category === "music") {
      return (
        <audio
          src={asset.previewUrl}
          controls
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
          className="w-full mt-8"
        />
      );
    }

    return (
      <div className="aspect-[4/3] rounded-xl bg-[#F1F0EC] flex items-center justify-center text-[#6B6B76] font-mono text-xs uppercase tracking-widest">
        No preview available
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* LEFT — Preview */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-4">
          {renderPreview()}
          <p className="mt-3 text-xs font-mono text-[#6B6B76] uppercase tracking-widest">
            Preview only — full resolution unlocks after purchase
          </p>
        </div>

        {/* RIGHT — Info */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6 flex flex-col">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: style.color }} />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
              {style.label}
            </span>
          </div>

          <h1 className="font-display text-2xl font-bold text-[#17171B] mb-3">
            {asset.title}
          </h1>

          <p className="text-sm text-[#6B6B76] leading-relaxed mb-5">
            {asset.description}
          </p>

          <div className="mb-4">
            {asset?.seller?.isVerifiedCreator ? (
              <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full">
                <VerifiedIcon /> Verified Creator
              </span>
            ) : (
              <span className="inline-flex items-center bg-yellow-50 text-yellow-700 text-xs font-medium px-3 py-1.5 rounded-full">
                Creator not verified
              </span>
            )}
          </div>

          <div className="mb-6">
            <MetaRow label="Creator" value={asset?.seller?.name} />
            <MetaRow label="Type" value={asset.type} />
            <MetaRow label="License" value={asset.license} />
            <MetaRow
              label="Listed on"
              value={new Date(asset.createdAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            />
          </div>

          <div className="mt-auto pt-5 border-t border-[#E6E4DF] flex items-center justify-between">
            <span className="font-mono text-2xl font-bold text-[#17171B]">
              ${asset.price}
            </span>
            <div className="flex gap-2">
              <button
                className="px-4 py-2.5 rounded-full border border-[#E6E4DF] text-sm font-medium text-[#17171B] hover:border-[#17171B] transition-colors"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
              <button
                className="px-4 py-2.5 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors"
                onClick={handleBuyClick}
              >
                Buy & Unlock
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}