import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [asset, setAsset] = useState(null);

  useEffect(() => {
    const loadAsset = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/assets/${id}/details`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setAsset(res.data);
    };

    loadAsset();
  }, [id]);

  if (!asset) return <p>Loading checkout...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      <div className="flex gap-4">
        <img
          src={asset.previewUrl}
          className="w-40 h-28 object-cover rounded"
        />

        <div>
          <h3 className="font-semibold">{asset.title}</h3>
          <p>Category: {asset.category}</p>
          <p className="font-bold mt-2">${asset.price}</p>
        </div>
      </div>

      <button
        className="mt-6 px-5 py-2 bg-black text-white rounded"
        onClick={() => navigate(`/buyer/purchase/confirm/${asset._id}`)}
      >
        Proceed to Payment
      </button>
    </div>
  );
}
