// import { useEffect, useState } from "react";
// import axios from "axios";
// import AssetCard from "../components/AssetCard";
// import api from "../../services/api";

// export default function MarketplaceHome() {
//   const [assets, setAssets] = useState([]);
//   const [filteredAssets, setFilteredAssets] = useState([]);
//   const [search, setSearch] = useState("");

//   const fetchAssets = async () => {
//     try {
//       const res = await api.get("/assets/public", {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });
//       setAssets(res.data.assets);
//       setFilteredAssets(res.data.assets);
//     } catch (err) {
//       console.log("Failed to load assets", err);
//     }
//   };

//   useEffect(() => {
//     fetchAssets();
//   }, []);

//   // SEARCH FILTER (client-side)
//   useEffect(() => {
//     const result = assets.filter((a) =>
//       a.title.toLowerCase().includes(search.toLowerCase())
//     );

//     setFilteredAssets(result);
//   }, [search, assets]);

//   return (
//     <div className="p-6">
//       {/* SEARCH BAR */}
//       <div className="mb-4 flex items-center gap-2">
//         <input
//           type="text"
//           placeholder="Search assets…"
//           className="border px-3 py-2 rounded w-full"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <button className="px-3 py-2 border rounded">Filter</button>
//       </div>

//       {/* GRID */}
//       {filteredAssets.length === 0 && <p>No assets found.</p>}

// <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
//   {filteredAssets.map((asset) => (
//     <AssetCard key={asset._id} asset={asset} />
//   ))}
// </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import api from "../../services/api";
import AssetCard from "../components/AssetCard";
import { CATEGORY_LIST, getCategoryStyle } from "../../utils/categoryStyles";

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="#6B6B76" strokeWidth="2" />
      <path d="M20 20l-3.5-3.5" stroke="#6B6B76" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CardSkeleton() {
  return (
    <div className="bg-white border border-[#E6E4DF] rounded-2xl overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-[#F1F0EC]" />
      <div className="p-4 space-y-3">
        <div className="h-2.5 w-16 bg-[#F1F0EC] rounded" />
        <div className="h-3.5 w-3/4 bg-[#F1F0EC] rounded" />
        <div className="h-2.5 w-1/2 bg-[#F1F0EC] rounded" />
        <div className="flex justify-between pt-2">
          <div className="h-3 w-10 bg-[#F1F0EC] rounded" />
          <div className="h-6 w-20 bg-[#F1F0EC] rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export default function MarketplaceHome() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const res = await api.get("/assets/public");
        setAssets(res.data.assets || []);
      } catch (err) {
        console.error("Failed to load marketplace assets", err);
        setError("Could not load the marketplace right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const filtered = assets.filter((asset) => {
    const matchesCategory =
      activeCategory === "all" || asset.category === activeCategory;
    const matchesSearch = asset.title
      ?.toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');
        .font-display { font-family: 'Space Grotesk', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      {/* Hero */}
      <section className="font-body border-b border-[#E6E4DF] px-6 py-14 md:py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B6B76] mb-4">
              Marketplace Index
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[#17171B] leading-[1.1] mb-5">
              Everything creators are selling, cataloged by hand.
            </h1>
            <p className="text-[#6B6B76] text-base md:text-lg mb-8 max-w-md">
              Browse photo, video, music, graphics, and documents from
              verified creators — every asset reviewed before it's listed.
            </p>

            <div className="flex items-center gap-2 bg-white border border-[#E6E4DF] rounded-full px-4 py-3 max-w-md focus-within:ring-2 focus-within:ring-[#4F3DF5]/30 focus-within:border-[#4F3DF5]">
              <SearchIcon />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search assets by title..."
                className="w-full outline-none text-sm text-[#17171B] placeholder:text-[#B8B6AF]"
              />
            </div>
          </div>

          {/* Decorative specimen swatches — signature intro element */}
          <div className="hidden md:flex justify-end gap-3">
            {CATEGORY_LIST.map((cat, i) => {
              const style = getCategoryStyle(cat);
              return (
                <div
                  key={cat}
                  className="w-16 h-20 rounded-xl flex flex-col items-center justify-center font-mono text-[10px] font-semibold text-white uppercase tracking-widest shadow-sm"
                  style={{
                    backgroundColor: style.color,
                    transform: `rotate(${i % 2 === 0 ? -6 : 6}deg) translateY(${
                      i % 2 === 0 ? "0" : "12px"
                    })`,
                  }}
                >
                  {style.abbr}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-6 pt-8 pb-2 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-1.5 rounded-full text-xs font-medium font-body transition-colors ${
            activeCategory === "all"
              ? "bg-[#17171B] text-white"
              : "bg-white border border-[#E6E4DF] text-[#6B6B76] hover:border-[#17171B]"
          }`}
        >
          All
        </button>
        {CATEGORY_LIST.map((cat) => {
          const style = getCategoryStyle(cat);
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium font-body transition-colors ${
                active
                  ? "bg-[#17171B] text-white"
                  : "bg-white border border-[#E6E4DF] text-[#6B6B76] hover:border-[#17171B]"
              }`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: active ? "#fff" : style.color }}
              />
              {style.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {error ? (
          <div className="border border-[#E6E4DF] rounded-2xl py-16 text-center bg-white">
            <p className="text-[#6B6B76] font-body">{error}</p>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="border border-dashed border-[#E6E4DF] rounded-2xl py-16 text-center bg-white font-body">
            <p className="text-[#17171B] font-medium mb-1">
              Nothing here yet.
            </p>
            <p className="text-sm text-[#6B6B76]">
              Try another category or clear your search.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 font-body">
            {filtered.map((asset) => (
              <AssetCard key={asset._id} asset={asset} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}