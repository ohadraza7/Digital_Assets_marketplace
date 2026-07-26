import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { getCategoryStyle } from "../../utils/categoryStyles";

const STATUS_STYLES = {
  approved: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  rejected: "bg-red-100 text-red-700",
};

export default function MyAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyAssets = async () => {
      try {
        const res = await api.get("/seller/mine"); // adjust to your actual endpoint
        setAssets(res.data.assets || []);
      } catch (err) {
        console.log("Failed to load assets", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyAssets();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
            Inventory Ledger
          </p>
          <h1 className="font-display text-2xl font-bold text-[#17171B]">
            My Assets
          </h1>
        </div>

        <Link
          to="/seller/upload"
          className="px-5 py-2.5 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors whitespace-nowrap"
        >
          Upload New Asset
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-[#F1F0EC] rounded-2xl" />
          ))}
        </div>
      ) : assets.length === 0 ? (
        <div className="border border-dashed border-[#E6E4DF] rounded-2xl bg-white py-16 text-center">
          <p className="text-[#17171B] font-medium mb-1">
            No assets uploaded yet.
          </p>
          <p className="text-sm text-[#6B6B76]">
            Your first upload will show up here as ledger entry 001.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-[#E6E4DF] rounded-2xl divide-y divide-dashed divide-[#E6E4DF] overflow-hidden">
          {assets.map((asset, i) => {
            const style = getCategoryStyle(asset.category);
            return (
              <div
                key={asset._id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 hover:bg-[#FAFAF8] transition-colors"
              >
                <span className="font-mono text-xs text-[#B8B6AF] w-8 flex-shrink-0">
                  {String(i + 1).padStart(3, "0")}
                </span>

                {asset.previewUrl ? (
                  <img
                    src={asset.previewUrl}
                    alt=""
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-[#F1F0EC]"
                  />
                ) : (
                  <div
                    className="w-14 h-14 rounded-xl flex-shrink-0 flex items-center justify-center text-white font-mono text-[10px] uppercase font-semibold"
                    style={{ backgroundColor: style.color }}
                  >
                    {style.abbr}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[#17171B] truncate">
                    {asset.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: style.color }}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
                      {style.label}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-sm font-bold text-[#17171B] sm:w-16 text-left sm:text-right">
                  ${asset.price}
                </span>

                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize sm:w-24 text-center ${
                    STATUS_STYLES[asset.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {asset.status}
                </span>

                <span className="font-mono text-xs text-[#6B6B76] sm:w-20 text-left sm:text-right">
                  {asset.downloads || 0} dl
                </span>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button className="text-xs font-medium text-[#6B6B76] hover:text-[#17171B] transition-colors px-2 py-1.5">
                    View
                  </button>
                  <button className="text-xs font-medium text-[#6B6B76] hover:text-[#17171B] transition-colors px-2 py-1.5">
                    Edit
                  </button>
                  <button className="text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg px-2 py-1.5 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}