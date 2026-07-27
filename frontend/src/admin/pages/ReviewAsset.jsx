import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import { getCategoryStyle } from "../../utils/categoryStyles";

const STATUS_STYLES = {
  approved: "bg-emerald-100 text-emerald-700",
  pending: "bg-amber-100 text-amber-700",
  rejected: "bg-red-100 text-red-700",
};

export default function ReviewAsset() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewNotes, setReviewNotes] = useState("");

  const token = localStorage.getItem("token");

  const handleApprove = async () => {
    try {
      await api.put(
        `/admin/assets/review/${id}/approve`,
        { notes: reviewNotes },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/admin");
    } catch (err) {
      console.error("Failed to approve asset", err);
    }
  };

  const handleReject = async () => {
    try {
      await api.put(
        `/admin/assets/review/${id}/reject`,
        { notes: reviewNotes },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/admin");
    } catch (err) {
      console.error("Failed to reject asset", err);
    }
  };

  useEffect(() => {
    const fetchAsset = async () => {
      try {
        const res = await api.get(`/admin/assets/review/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAsset(res.data.asset);
      } catch (err) {
        console.error("Failed to fetch asset", err);
      }
      setLoading(false);
    };

    fetchAsset();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-10 font-body animate-pulse space-y-4">
        <div className="h-8 w-1/3 bg-[#F1F0EC] rounded" />
        <div className="h-96 bg-[#F1F0EC] rounded-2xl" />
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-10 font-body">
        <p className="text-red-600">Asset not found</p>
      </div>
    );
  }

  const style = getCategoryStyle(asset.category);

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 pb-32 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <button
        onClick={() => navigate(-1)}
        className="text-sm text-[#6B6B76] hover:text-[#17171B] mb-4 transition-colors"
      >
        ← Back
      </button>

      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
        Case File — {id.slice(-6)}
      </p>
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-6">
        Review Asset — {asset.title}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Preview */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76] mb-3">
            Preview
          </p>
          <img
            src={asset.secureUrl}
            alt="preview"
            className="rounded-xl border border-[#E6E4DF] w-full"
          />
        </div>

        {/* Info */}
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6 md:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: style.color }} />
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
                {style.label}
              </span>
            </div>
            <span
              className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${
                STATUS_STYLES[asset.status] || "bg-gray-100 text-gray-600"
              }`}
            >
              {asset.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm mb-4">
            <div className="flex justify-between py-2 border-b border-[#E6E4DF]">
              <span className="text-[#6B6B76]">Creator</span>
              <span className="font-medium text-[#17171B]">{asset.seller?.name}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#E6E4DF]">
              <span className="text-[#6B6B76]">Email</span>
              <span className="font-medium text-[#17171B] truncate">{asset.seller?.email}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#E6E4DF]">
              <span className="text-[#6B6B76]">License</span>
              <span className="font-medium text-[#17171B] capitalize">{asset.license}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#E6E4DF]">
              <span className="text-[#6B6B76]">Submitted</span>
              <span className="font-mono text-xs text-[#17171B]">
                {new Date(asset.createdAt).toLocaleString()}
              </span>
            </div>
          </div>

          {asset.tags?.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-[#6B6B76] mb-2">Tags</p>
              <div className="flex flex-wrap gap-2">
                {asset.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-[#FAFAF8] border border-[#E6E4DF] rounded-full px-3 py-1 text-xs font-medium text-[#17171B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mb-4">
            <p className="text-sm text-[#6B6B76] mb-1.5">Description</p>
            <p className="bg-[#FAFAF8] border border-[#E6E4DF] rounded-lg p-3 text-sm text-[#17171B]">
              {asset.description}
            </p>
          </div>

          <div className="flex items-center justify-between text-sm border-t border-[#E6E4DF] pt-4">
            <div className="text-[#6B6B76]">
              <span className="font-mono">{asset.fileType}</span>
              <span className="mx-2">·</span>
              <span className="font-mono">{(asset.fileSize / 1024).toFixed(1)} KB</span>
            </div>
            <a
              href={asset.assetUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#4F3DF5] font-medium hover:underline"
            >
              Download Asset File
            </a>
          </div>
        </div>
      </div>

      {/* Sticky review action bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E6E4DF] shadow-[0_-4px_20px_-8px_rgba(23,23,27,0.15)]">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <textarea
            className="flex-1 border border-[#E6E4DF] rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#4F3DF5]/30 focus:border-[#4F3DF5]"
            rows="1"
            placeholder="Add review notes..."
            value={reviewNotes}
            onChange={(e) => setReviewNotes(e.target.value)}
          />
          <div className="flex gap-2 flex-shrink-0">
            <button
              className="px-5 py-2.5 rounded-full bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
              onClick={handleApprove}
            >
              Approve
            </button>
            <button
              className="px-5 py-2.5 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition-colors"
              onClick={handleReject}
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}