import { useEffect, useState } from "react";
import axios from "axios";

const AssetPreview = ({ assetId }) => {
  const [asset, setAsset] = useState(null);

  useEffect(() => {
    const fetchPreview = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/assets/${assetId}/preview`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      console.log(res.data);
      setAsset(res.data);
    };
    fetchPreview();
  }, [assetId]);

  if (!asset) return <p>Loading preview...</p>;

  return (
    <div
      style={{
        position: "relative",
        userSelect: "none",
      }}
      onContextMenu={(e) => e.preventDefault()} // disable right click
    >
      {/* Transparent overlay prevents drag / save */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      <img
        src={asset.previewUrl}
        alt="Preview"
        draggable={false}
        style={{
          width: "100%",
          borderRadius: "10px",
          filter: "drop-shadow(0 0 10px rgba(0,0,0,0.3))",
        }}
      />

      <p style={{ marginTop: 8, opacity: 0.6 }}>
        Preview — Full quality available after purchase
      </p>
    </div>
  );
};

export default AssetPreview;
