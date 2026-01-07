import { createContext, useState, useEffect } from "react";
import axios from "../services/api";
import toast from "react-hot-toast";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
    const res = await axios.get("/buyer/cart");
    setCart(res.data.items || []);
  };

  const addToCart = async (assetId) => {
    const res = await axios.post("/buyer/cart/add", { assetId });
    setCart(res.data.items);
    toast.success("Asset added to cart!");

    console.log("Added to cart:", res);
  };

  const removeFromCart = async (assetId) => {
    try {
      const res = await axios.delete(`/buyer/cart/remove/${assetId}`);

      const updatedItems = Array.isArray(res.data.cart?.items)
        ? res.data.cart.items
        : [];
      console.log("Response from remove:", res);
      console.log("Removed from cart:", updatedItems);

      setCart(updatedItems);
    } catch (err) {
      console.log("Remove from cart failed", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) loadCart();
  }, []);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
