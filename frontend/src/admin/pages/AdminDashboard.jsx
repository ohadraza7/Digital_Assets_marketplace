import { useEffect, useState } from "react";
import api from "../../services/api";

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

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data);
    } catch (err) {
      console.error("Dashboard load failed", err);
    }
  };

  if (!stats) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10 font-body animate-pulse space-y-4">
        <div className="h-8 w-1/3 bg-[#F1F0EC] rounded" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 bg-[#F1F0EC] rounded-2xl" />
          ))}
        </div>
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

      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1">
        Control Panel
      </p>
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard label="Total Users" value={stats.totalUsers} accent="#2F6FED" />
        <KpiCard label="Total Assets" value={stats.totalAssets} accent="#0EA88B" />
        <KpiCard label="Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} accent="#4F3DF5" />
        <KpiCard label="Pending Reviews" value={stats.pendingAssets} accent="#C0862B" />
      </div>

      <div className="bg-white border border-[#E6E4DF] rounded-2xl p-6">
        <h2 className="font-semibold text-[#17171B] mb-4">
          Recent Platform Activity
        </h2>

        {stats.recentActivity.length === 0 ? (
          <p className="text-sm text-[#6B6B76]">No activity yet</p>
        ) : (
          <div className="divide-y divide-dashed divide-[#E6E4DF]">
            {stats.recentActivity.map((log) => (
              <div key={log._id} className="flex items-center justify-between py-3">
                <span className="text-sm text-[#17171B]">{log.action}</span>
                <span className="font-mono text-xs text-[#B8B6AF] whitespace-nowrap ml-4">
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}