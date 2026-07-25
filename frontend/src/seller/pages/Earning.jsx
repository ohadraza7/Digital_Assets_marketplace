import { useState, useEffect } from "react";
import api from "../../services/api";

export default function Earning() {
  const [earnings, setEarnings] = useState([]);
  const [totalLifetimeEarnings, setTotalLifetimeEarnings] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        const res = await api.get("/seller/earnings");
        setEarnings(res.data.earnings || []);
        setTotalLifetimeEarnings(res.data.totalLifetimeEarnings || 0);
      } catch (err) {
        console.error("Failed to load earnings", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEarnings();
  }, []);

  if (loading) {
    return (
      <div className="p-6 animate-pulse space-y-4">
        <div className="h-8 bg-gray-200 rounded w-1/4" />
        <div className="h-48 bg-gray-200 rounded" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Earnings</h1>
        <div className="text-right">
          <p className="text-sm text-gray-500">Lifetime Earnings</p>
          <p className="text-xl font-bold">${totalLifetimeEarnings}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        {earnings.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-6">
            No earnings yet — sales will appear here once assets are purchased.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600">
                <th className="pb-3">Month</th>
                <th className="pb-3">Sales</th>
                <th className="pb-3">Earnings</th>
              </tr>
            </thead>
            <tbody>
              {earnings.map((item, i) => (
                <tr key={i} className="border-t">
                  <td className="py-3">{item.month}</td>
                  <td className="py-3">{item.sales}</td>
                  <td className="py-3 font-semibold">${item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-6 text-gray-600 text-sm">
          Payouts are processed monthly after verification.
        </div>
      </div>
    </div>
  );
}