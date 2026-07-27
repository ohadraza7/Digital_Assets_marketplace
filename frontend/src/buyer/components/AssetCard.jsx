import toast from "react-hot-toast";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { getCategoryStyle } from "../../utils/categoryStyles";

function VerifiedIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className="inline-block align-middle"
    >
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

export default function AssetCard({ asset }) {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const style = getCategoryStyle(asset.category);

  return (
    <div className="group bg-white border border-[#E6E4DF] rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_-12px_rgba(23,23,27,0.25)]">
      {/* Thumbnail + specimen tag */}
      <div className="relative aspect-[4/3] bg-[#F1F0EC] overflow-hidden">
        {asset.previewUrl ? (
          <img
            src={asset.previewUrl}
            alt={asset.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#B8B6AF] font-mono text-xs uppercase tracking-widest">
            No preview
          </div>
        )}

        <div
          className="absolute top-3 right-3 px-2 py-1 rounded-md font-mono text-[10px] font-semibold uppercase tracking-widest text-white shadow-sm rotate-2 transition-transform duration-200 group-hover:rotate-0"
          style={{ backgroundColor: style.color }}
        >
          {style.abbr}
        </div>
      </div>

      {/* Perforation divider — torn ticket effect */}
      <div className="relative border-t border-dashed border-[#E6E4DF]">
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-[#FAFAF8] border border-[#E6E4DF]" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-[#FAFAF8] border border-[#E6E4DF]" />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-1.5 mb-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: style.color }}
          />
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
            {style.label}
          </span>
        </div>

        <h3 className="font-semibold text-[15px] text-[#17171B] truncate mb-1">
          {asset.title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-[#6B6B76] mb-4">
          <span className="truncate">{asset.seller?.name || "Unknown seller"}</span>
          {asset.seller?.isVerifiedCreator && <VerifiedIcon />}
        </div>

        <div className="flex items-center justify-between">
          <span className="font-mono text-sm font-bold text-[#17171B]">
            ${asset.price}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/marketplace/asset/${asset._id}`)}
              className="text-xs font-medium text-[#6B6B76] hover:text-[#17171B] transition-colors"
            >
              View
            </button>
            <button
              onClick={() => addToCart(asset._id)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#17171B] text-white hover:bg-[#4F3DF5] transition-colors"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}