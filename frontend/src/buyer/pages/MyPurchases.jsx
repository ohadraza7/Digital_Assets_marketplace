import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import { getCategoryStyle } from "../../utils/categoryStyles";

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

  const handleDownload = async (assetId) => {
    try {
      const res = await api.get(`/buyer/assets/${assetId}/download`);
      const { downloadUrl, title } = res.data;

      if (!downloadUrl) {
        toast.error("Download link not available");
        return;
      }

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
      <div className="max-w-6xl mx-auto px-6 py-8 font-body">
        <h1 className="font-display text-2xl font-bold text-[#17171B] mb-6">
          My Purchases
        </h1>
        <div className="space-y-4 animate-pulse">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 bg-[#F1F0EC] rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-8 font-body">
        <h1 className="font-display text-2xl font-bold text-[#17171B] mb-4">
          My Purchases
        </h1>
        <div className="border border-[#E6E4DF] rounded-2xl bg-white px-6 py-8 text-center">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!orders.length) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-8 font-body">
        <h1 className="font-display text-2xl font-bold text-[#17171B] mb-4">
          My Purchases
        </h1>
        <div className="border border-dashed border-[#E6E4DF] rounded-2xl bg-white px-6 py-16 text-center">
          <p className="text-[#17171B] font-medium mb-1">
            You have no purchases yet.
          </p>
          <p className="text-sm text-[#6B6B76]">
            Assets you buy will show up here once purchased.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 font-body">
      <h1 className="font-display text-2xl font-bold text-[#17171B] mb-6">
        My Purchases
      </h1>

      <div className="space-y-5">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-[#E6E4DF] rounded-2xl overflow-hidden"
          >
            <div className="flex justify-between items-center px-5 py-3 bg-[#FAFAF8] border-b border-[#E6E4DF]">
              <div className="text-sm text-[#6B6B76]">
                Ordered on {formatDate(order.createdAt)}
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    order.status === "paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status === "paid" ? "Paid" : "Pending"}
                </span>
                <span className="font-mono font-bold text-[#17171B]">
                  ${order.totalAmount}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
              {order.items.map((item) => {
                const style = getCategoryStyle(item.asset?.category);
                return (
                  <div
                    key={item.asset?._id || item._id}
                    className="border border-[#E6E4DF] rounded-xl p-4 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 mb-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: style.color }}
                        />
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#6B6B76]">
                          {style.label}
                        </span>
                      </div>
                      <p className="font-semibold text-[#17171B] truncate">
                        {item.asset?.title || "Untitled Asset"}
                      </p>
                      <p className="font-mono text-sm text-[#6B6B76] mt-1">
                        ${item.price}
                      </p>
                    </div>

                    <button
                      disabled={order.status !== "paid"}
                      className="mt-3 px-3 py-2 bg-[#17171B] text-white rounded-lg text-sm font-medium hover:bg-[#4F3DF5] transition-colors disabled:bg-[#D9D7D1] disabled:cursor-not-allowed"
                      onClick={() => handleDownload(item.asset._id)}
                    >
                      Download Asset
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}