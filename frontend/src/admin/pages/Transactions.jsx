export default function Transactions() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10 font-body">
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
        Transactions
      </h1>

      <div className="border border-dashed border-[#E6E4DF] rounded-2xl bg-white py-20 text-center">
        <p className="text-[#17171B] font-medium mb-1">Coming soon</p>
        <p className="text-sm text-[#6B6B76] max-w-sm mx-auto">
          A full transaction ledger — filterable by buyer, seller, and date —
          will live here once the payments backend is wired up.
        </p>
      </div>
    </div>
  );
}