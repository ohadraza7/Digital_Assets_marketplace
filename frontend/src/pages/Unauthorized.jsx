import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAFAF8] font-body px-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Inter:wght@400;500&family=IBM+Plex+Mono:wght@500&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div className="text-center max-w-sm">
        <div
          className="w-14 h-14 rounded-full mx-auto mb-6 flex items-center justify-center text-white font-mono text-sm font-bold"
          style={{ backgroundColor: "#E4572E" }}
        >
          ✕
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-2">
          Error 403
        </p>
        <h1 className="font-display text-2xl font-bold text-[#17171B] mb-2">
          Not authorized
        </h1>
        <p className="text-sm text-[#6B6B76] mb-8">
          You don't have permission to view this page. If you think this is a
          mistake, contact support.
        </p>
        <Link
          to="/marketplace"
          className="inline-block px-6 py-3 rounded-full bg-[#17171B] text-white text-sm font-semibold hover:bg-[#4F3DF5] transition-colors"
        >
          Back to Marketplace
        </Link>
      </div>
    </div>
  );
}