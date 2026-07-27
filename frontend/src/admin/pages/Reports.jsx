import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function KpiCard({ label, value, accent }) {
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

function StatRow({ label, value }) {
  return (
    <div className="flex justify-between py-2.5 border-b border-dashed border-[#E6E4DF] last:border-0">
      <span className="text-sm text-[#6B6B76]">{label}</span>
      <span className="font-mono text-sm font-semibold text-[#17171B]">{value}</span>
    </div>
  );
}

export default function Reports() {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchReports = async () => {
    try {
      const res = await api.get("/admin/reports", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(res.data);
    } catch (err) {
      console.error("Failed to load reports", err);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (!data) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10 font-body animate-pulse space-y-4">
        <div className="h-8 w-1/3 bg-[#F1F0EC] rounded" />
        <div className="h-64 bg-[#F1F0EC] rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 font-body">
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
        Platform Statement
      </p>
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-8">
        Reports & Analytics
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total Users" value={data.users.totalUsers} accent="#2F6FED" />
        <KpiCard label="Total Assets" value={data.assets.totalAssets} accent="#0EA88B" />
        <KpiCard label="Pending Assets" value={data.assets.pendingAssets} accent="#C0862B" />
        <KpiCard label="Revenue (Simulated)" value={`$${data.revenue.totalRevenue || 0}`} accent="#4F3DF5" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
          <h2 className="font-semibold text-[#17171B] mb-3">
            Asset Moderation Summary
          </h2>
          <StatRow label="Approved Assets" value={data.assets.approvedAssets} />
          <StatRow label="Rejected Assets" value={data.assets.rejectedAssets} />
          <StatRow label="Pending Review" value={data.assets.pendingAssets} />
        </div>

        <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
          <h2 className="font-semibold text-[#17171B] mb-3">
            User Distribution
          </h2>
          <StatRow label="Creators" value={data.users.totalCreators} />
          <StatRow label="Buyers" value={data.users.totalBuyers} />
        </div>
      </div>

      <div className="bg-white border border-[#E6E4DF] rounded-2xl overflow-hidden">
        <h2 className="font-semibold text-[#17171B] p-6 pb-0 mb-3">
          Recent Asset Activity
        </h2>

        <div className="divide-y divide-dashed divide-[#E6E4DF]">
          <div className="grid grid-cols-3 gap-4 px-6 py-2.5 font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
            <span>Title</span>
            <span>Status</span>
            <span>Uploaded</span>
          </div>
          {data.recentAssets.map((asset) => (
            <div
              key={asset._id}
              className="grid grid-cols-3 gap-4 px-6 py-3 text-sm items-center"
            >
              <span className="text-[#17171B] truncate">{asset.title}</span>
              <span className="capitalize text-[#6B6B76]">{asset.status}</span>
              <span className="font-mono text-xs text-[#B8B6AF]">
                {new Date(asset.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}