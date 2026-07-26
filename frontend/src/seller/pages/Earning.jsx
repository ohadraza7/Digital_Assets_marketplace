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
      <div className="max-w-2xl mx-auto px-6 py-10 animate-pulse space-y-4 font-body">
        <div className="h-8 bg-[#F1F0EC] rounded w-1/3" />
        <div className="h-96 bg-[#F1F0EC] rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 font-body">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-1 text-center">
        Statement of Earnings
      </p>
      <h1 className="font-display text-2xl font-bold text-[#17171B] text-center mb-8">
        Earnings
      </h1>

      {/* Receipt tape */}
      <div className="bg-white border border-[#E6E4DF] rounded-2xl shadow-[0_2px_20px_-8px_rgba(23,23,27,0.15)] overflow-hidden">
        <div className="p-6 border-b border-dashed border-[#E6E4DF] text-center">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76] mb-2">
            Lifetime Earnings
          </p>
          <p className="font-mono text-4xl font-bold text-[#17171B]">
            ${totalLifetimeEarnings}
          </p>
        </div>

        <div className="p-6">
          {earnings.length === 0 ? (
            <p className="text-sm text-[#6B6B76] text-center py-8">
              No earnings yet — sales will appear here once assets are purchased.
            </p>
          ) : (
            <div className="font-mono text-sm">
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-[#6B6B76] pb-3 border-b border-dashed border-[#E6E4DF]">
                <span>Month</span>
                <span>Sales</span>
                <span>Amount</span>
              </div>
              {earnings.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between py-3 border-b border-dashed border-[#E6E4DF] last:border-0"
                >
                  <span className="text-[#17171B]">{item.month}</span>
                  <span className="text-[#6B6B76]">×{item.sales}</span>
                  <span className="font-semibold text-[#17171B]">${item.amount}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 pb-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#B8B6AF] text-center">
            *** End of statement ***
          </p>
        </div>
      </div>

      <p className="text-xs text-[#6B6B76] text-center mt-5">
        Payouts are processed monthly after verification.
      </p>
    </div>
  );
}