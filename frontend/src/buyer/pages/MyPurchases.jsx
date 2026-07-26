import { useEffect, useState } from "react";
import api from "../../services/api";

export default function MyPurchases() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await api.get("/buyer/purchases");
        setOrders(res.data.orders || []);
      } catch (err) {
        console.error("Failed to load purchases", err);
        setError("Could not load your purchases. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

// frontend — call via authenticated axios, THEN open the actual Cloudinary URL (which needs no auth)
const handleDownload = async (assetId) => {
  try {
    const res = await api.get(`/buyer/assets/${assetId}/download`);
    const { downloadUrl, title } = res.data;

    if (!downloadUrl) {
      toast.error("Download link not available");
      return;
    }

    // sanitize title for use as a filename (remove special characters, spaces -> hyphens)
    const safeFilename = (title || "asset")
      .trim()
      .replace(/[^a-zA-Z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    const forceDownloadUrl = downloadUrl.replace(
      "/upload/",
      `/upload/fl_attachment:${safeFilename}/`
    );

    window.open(forceDownloadUrl, "_blank");
  } catch (err) {
    console.error("Download failed", err);
    toast.error(err.response?.data?.message || "Could not download asset");
  }
};

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-semibold mb-6">My Purchases</h2>
        <div className="space-y-4 animate-pulse">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-xl border" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-semibold mb-4">My Purchases</h2>
        <div className="border rounded-xl px-6 py-8 text-center">
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-semibold mb-4">My Purchases</h2>
        <div className="border rounded-xl px-6 py-12 text-center">
          <p className="text-gray-500">You have no purchases yet.</p>
          <p className="text-sm text-gray-400 mt-1">
            Assets you buy will show up here once purchased.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <h2 className="text-2xl font-semibold mb-6">My Purchases</h2>

      <div className="space-y-5">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border rounded-xl shadow-sm overflow-hidden"
          >
            <div className="flex justify-between items-center px-5 py-3 bg-gray-50 border-b">
              <div className="text-sm text-gray-500">
                Ordered on {formatDate(order.createdAt)}
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    order.status === "paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status === "paid" ? "Paid" : "Pending"}
                </span>
                <span className="font-semibold">${order.totalAmount}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
              {order.items.map((item) => (
                <div
                  key={item.asset?._id || item._id}
                  className="border rounded-xl p-4 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-semibold truncate">
                      {item.asset?.title || "Untitled Asset"}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      ${item.price}
                    </p>
                  </div>

                  <button
                    disabled={order.status !== "paid"}
                    className="mt-3 px-3 py-2 bg-black text-white rounded-lg text-sm hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    onClick={() => handleDownload(item.asset._id)}
                  >
                    Download Asset
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}