import { useEffect, useState } from "react";
import axios from "../../services/api";

export default function MyPurchases() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("buyer/purchases").then((res) => {
      setOrders(res.data.orders);
      // console.log("response" + res);
    });
  }, []);

  console.log(orders);
  if (!orders.length)
    return (
      <div>
        <h2 className="text-2xl font-semibold mb-4">My Purchases</h2>
        <div className="p-max-w-6xl border rounded-xl mx-auto px-6 py-8">
          <p className="text-gray-500">You have no purchases yet.</p>
        </div>
      </div>
    );

  return (
    <div className="p-max-w-6xl  mx-auto px-6 py-8">
      <h2 className="text-2xl font-semibold mb-4">My Purchases</h2>

      {orders.map((order) => (
        <div
          key={order.items._id}
          className="mb-5 p-4 bg-white border rounded-xl shadow"
        >
          <p>Order Total: ${order.totalAmount}</p>

          <div className="grid grid-cols-3 gap-4  mt-3">
            {order.items.map((item) => (
              <div key={item.title} className="border p-3  rounded-xl">
                <p className="font-semibold">{item.asset.title}</p>

                <button
                  className="mt-2 px-3 py-1 bg-black text-white rounded"
                  onClick={() =>
                    window.open(
                      `/api/assets/${item.asset._id}/download`,
                      "_blank"
                    )
                  }
                >
                  Download Asset
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
