import { useState } from "react";
import PendingAssets from "../components/PendingAssets";
import ApprovedAssets from "../components/ApprovedAssets";
import RejectedAssets from "../components/RejectedAssets";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];

export default function AssetsModeration() {
  const [tab, setTab] = useState("pending");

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
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-6">
        Asset Moderation
      </h1>

      <div className="flex gap-2 mb-6">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              tab === t.key
                ? "bg-[#17171B] text-white"
                : "bg-white border border-[#E6E4DF] text-[#6B6B76] hover:border-[#17171B]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "pending" && <PendingAssets />}
      {tab === "approved" && <ApprovedAssets />}
      {tab === "rejected" && <RejectedAssets />}
    </div>
  );
}