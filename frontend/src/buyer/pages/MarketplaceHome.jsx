import { useEffect, useState } from "react";
import axios from "axios";
import AssetCard from "../components/AssetCard";
import api from "../../services/api";

export default function MarketplaceHome() {
  const [assets, setAssets] = useState([]);
  const [filteredAssets, setFilteredAssets] = useState([]);
  const [search, setSearch] = useState("");

  const fetchAssets = async () => {
    try {
      const res = await api.get("/assets/public", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setAssets(res.data.assets);
      setFilteredAssets(res.data.assets);
    } catch (err) {
      console.log("Failed to load assets", err);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  // SEARCH FILTER (client-side)
  useEffect(() => {
    const result = assets.filter((a) =>
      a.title.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredAssets(result);
  }, [search, assets]);

  return (
    <div className="p-6">
      {/* SEARCH BAR */}
      <div className="mb-4 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search assets…"
          className="border px-3 py-2 rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="px-3 py-2 border rounded">Filter</button>
      </div>

      {/* GRID */}
      {filteredAssets.length === 0 && <p>No assets found.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 h-auto">
        {filteredAssets.map((asset) => (
          <AssetCard key={asset._id} asset={asset} />
        ))}
      </div>
    </div>
  );
}
