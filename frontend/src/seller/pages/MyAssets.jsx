import { useEffect, useState } from "react";
import axios from "../../services/api";
import { Link } from "react-router-dom";

export default function MyAssets() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    const res = await axios.get("/seller/dashboard-get-my-assets");

    setAssets(res.data.assets);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold">My Assets</h1>
          <p className="text-gray-500 text-sm">
            Manage and track your uploaded assets
          </p>
        </div>

        <Link
          to="/seller/upload"
          className="bg-blue-600 text-white px-4 py-2 rounded-md"
        >
          Upload New Asset
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Asset</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Downloads</th>
              <th className="text-right p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {assets.map((asset) => (
              <tr key={asset._id} className="border-b">
                <td className="p-3 flex items-center gap-3">
                  <img src={asset.previewUrl} className="w-12 h-12 rounded" />
                  <div>
                    <p className="font-medium">{asset.title}</p>
                    <p className="text-xs text-gray-500">{asset.fileType}</p>
                  </div>
                </td>

                <td>{asset.category}</td>
                <td>${asset.price}</td>

                <td>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium
                    ${
                      asset.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {asset.status}
                  </span>
                </td>

                <td>{asset.downloads}</td>

                <td className="p-3 text-right space-x-2">
                  <button className="text-blue-600">View</button>
                  <button className="text-gray-600">Edit</button>
                  <button className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {assets.length === 0 && (
          <p className="p-6 text-center text-gray-500">
            No assets uploaded yet.
          </p>
        )}
      </div>
    </div>
  );
}
