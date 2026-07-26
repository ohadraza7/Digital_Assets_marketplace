import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import useAuth from "../../hooks/useAuth";

function StatCard({ label, value, accent }) {
  return (
    <div className="bg-white border border-[#E6E4DF] rounded-2xl p-5">
      <div className="flex items-center gap-1.5 mb-3">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
          {label}
        </span>
      </div>
      <p className="text-3xl font-bold text-[#17171B] font-mono">{value}</p>
    </div>
  );
}

function StatSkeleton() {
  return (
    <div className="bg-white border border-[#E6E4DF] rounded-2xl p-5 animate-pulse">
      <div className="h-2.5 w-16 bg-[#F1F0EC] rounded mb-4" />
      <div className="h-8 w-12 bg-[#F1F0EC] rounded" />
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/seller/dashboard/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
        setError("Could not load your dashboard right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-2">
            Seller Dashboard
          </p>
          <h1 className="font-display text-3xl font-bold text-[#17171B]">
            Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
          </h1>
        </div>
        <button
          onClick={() => navigate("/seller/upload")}
          className="px-5 py-2.5 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors whitespace-nowrap"
        >
          Upload New Asset
        </button>
      </div>

      {error ? (
        <div className="border border-[#E6E4DF] rounded-2xl bg-white py-10 text-center mb-8">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <StatSkeleton key={i} />)
          ) : (
            <>
              <StatCard label="Total Assets" value={stats.totalAssets} accent="#4F3DF5" />
              <StatCard label="Approved" value={stats.approvedAssets} accent="#0EA88B" />
              <StatCard label="Pending Review" value={stats.pendingAssets} accent="#C0862B" />
              <StatCard label="Total Earnings" value={`$${stats.totalEarnings}`} accent="#2F6FED" />
            </>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <button
          onClick={() => navigate("/seller/my-assets")}
          className="bg-white border border-[#E6E4DF] rounded-2xl p-5 text-left hover:border-[#17171B] transition-colors"
        >
          <p className="font-semibold text-[#17171B] mb-1">My Assets</p>
          <p className="text-sm text-[#6B6B76]">Manage what you've uploaded</p>
        </button>
        <button
          onClick={() => navigate("/seller/earnings")}
          className="bg-white border border-[#E6E4DF] rounded-2xl p-5 text-left hover:border-[#17171B] transition-colors"
        >
          <p className="font-semibold text-[#17171B] mb-1">Earnings</p>
          <p className="text-sm text-[#6B6B76]">See sales, month by month</p>
        </button>
        <button
          onClick={() => navigate("/seller/profile")}
          className="bg-white border border-[#E6E4DF] rounded-2xl p-5 text-left hover:border-[#17171B] transition-colors"
        >
          <p className="font-semibold text-[#17171B] mb-1">Profile</p>
          <p className="text-sm text-[#6B6B76]">Update your seller details</p>
        </button>
      </div>

      <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
        <h3 className="font-semibold text-[#17171B] mb-2">Platform Notice</h3>
        <p className="text-sm text-[#6B6B76] leading-relaxed">
          Uploaded assets are reviewed by admin before appearing in the
          marketplace. Make sure licensing is correct and content is
          original — this keeps approval times short.
        </p>
      </div>
    </div>
  );
}