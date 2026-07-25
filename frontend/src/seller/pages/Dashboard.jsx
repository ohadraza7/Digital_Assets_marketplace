import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/seller/dashboard/stats");
        setStats([
          { title: "Total Assets", value: res.data.totalAssets },
          { title: "Approved Assets", value: res.data.approvedAssets },
          { title: "Pending Approval", value: res.data.pendingAssets },
          { title: "Total Earnings", value: `$${res.data.totalEarnings}` },
        ]);
      } catch (err) {
        console.error("Failed to load dashboard stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Seller Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-5 border animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
                <div className="h-6 bg-gray-200 rounded w-1/3" />
              </div>
            ))
          : stats.map((item, i) => (
              <div key={i} className="bg-white rounded-xl shadow p-5 border">
                <p className="text-sm text-gray-500">{item.title}</p>
                <h2 className="text-2xl font-bold mt-2">{item.value}</h2>
              </div>
            ))}
      </div>

      <div className="mt-10 bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-3">Platform Notice</h2>
        <p className="text-gray-600 text-sm">
          Uploaded assets are reviewed by admin before appearing in the
          marketplace. Ensure licensing and content originality.
        </p>
      </div>
    </div>
  );
}