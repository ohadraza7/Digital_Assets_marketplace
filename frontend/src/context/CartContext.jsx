import { createContext, useState, useEffect } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (user?.role !== "buyer") return;

    try {
      const res = await api.get("/buyer/cart");
      setCart(res.data.items || []);
    } catch (err) {
      console.error("Failed to fetch cart", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) loadCart();
  }, []);

  const addToCart = async (assetId) => {
    try {
      const res = await api.post("/buyer/cart/add", { assetId });
      setCart(res.data.cart.items);
      toast.success("Asset added to cart!");
    } catch (err) {
      console.error("Add to cart failed", err);
      toast.error("Could not add to cart");
    }
  };

  const removeFromCart = async (assetId) => {
    try {
      const res = await api.delete(`/buyer/cart/remove/${assetId}`);
      const updatedItems = Array.isArray(res.data.cart?.items)
        ? res.data.cart.items
        : [];
      setCart(updatedItems);
    } catch (err) {
      console.error("Remove from cart failed", err);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}