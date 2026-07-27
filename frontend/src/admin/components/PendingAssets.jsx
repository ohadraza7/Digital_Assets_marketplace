import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { getCategoryStyle } from "../../utils/categoryStyles";

export default function PendingAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPendingAssets = async () => {
      try {
        const res = await api.get("/admin/assets/pending", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAssets(res.data.assets);
      } catch (err) {
        console.error("Failed to load assets", err);
      }
      setLoading(false);
    };

    fetchPendingAssets();
  }, []);

  if (loading) {
    return (
      <div className="space-y-3 animate-pulse">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-[#F1F0EC] rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E6E4DF] rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-[#E6E4DF]">
        <h2 className="font-semibold text-[#17171B]">
          Assets Awaiting Review
          <span className="font-mono text-sm text-[#6B6B76] ml-2">
            ({assets.length})
          </span>
        </h2>
      </div>

      {assets.length === 0 ? (
        <p className="text-sm text-[#6B6B76] px-5 py-10 text-center">
          No pending assets 🎉
        </p>
      ) : (
        <div className="divide-y divide-dashed divide-[#E6E4DF]">
          {assets.map((asset) => {
            const style = getCategoryStyle(asset.category);
            return (
              <div
                key={asset._id}
                className="flex items-center gap-4 px-5 py-4 hover:bg-[#FAFAF8] transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#17171B] truncate">{asset.title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: style.color }} />
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
                      {style.label}
                    </span>
                  </div>
                </div>

                <span className="text-sm text-[#6B6B76] w-32 truncate">
                  {asset.seller?.name}
                </span>

                <span className="font-mono text-xs text-[#B8B6AF] w-24">
                  {new Date(asset.createdAt).toLocaleDateString()}
                </span>

                <Link
                  to={`/admin/review/${asset._id}`}
                  className="px-3 py-1.5 rounded-full bg-[#17171B] text-white text-xs font-medium hover:bg-[#4F3DF5] transition-colors flex-shrink-0"
                >
                  Review
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}