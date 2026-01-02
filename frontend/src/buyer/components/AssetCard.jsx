import { Link, useNavigate } from "react-router-dom";

export default function AssetCard({ asset }) {
  const navigate = useNavigate();

  const handleBuyClick = () => {
    navigate(`/marketplace/asset/${asset._id}`);
  };
  return (
    <div className="bg-white shadow rounded p-3 border select-none">
      {/* Secure Preview */}
      <div>
        {asset?.category === "photo" ? (
          <img
            src={asset.previewUrl}
            alt={asset.title}
            className="w-full  object-cover rounded "
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
          />
        ) : (
          <video
            src={asset.previewUrl}
            alt={asset.title}
            className="w-full rounded object-cover"
            muted
            loop
            disablePictureInPicture
            autoPlay
            draggable={false}
            controls={true}
            onContextMenu={(e) => e.preventDefault()}
          />
        )}
      </div>

      {/* Meta */}

      <div className="mt-2 space-y-1 space-x-2">
        <span className="text-xs px-2 py-1 bg-gray-200 rounded">
          {asset?.seller?.isVerifiedCreator ? (
            <span className="text-green-500 ">Verified Creator</span>
          ) : (
            "Creator"
          )}
        </span>
        <span className="text-xs px-2 py-1 bg-gray-200 rounded">
          {asset.category}
        </span>
        <span className="text-xs px-2 py-1 bg-gray-200 rounded">
          {asset?.type}
        </span>

        <h3 className="font-semibold mt-1">{asset.title}</h3>

        <p className="text-sm text-gray-500">
          {asset?.seller?.name || "Creator"}
        </p>

        <div className="flex justify-between items-center mt-2">
          <span className="font-bold">${asset.price}</span>

          <button
            className="px-3 py-1 rounded bg-black text-white"
            onClick={handleBuyClick}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
