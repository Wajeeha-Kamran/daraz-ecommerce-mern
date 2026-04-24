import React, { createContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

export const CartContext = createContext(null);

export default function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [] });

  async function refresh() {
    try {
      const { data } = await api.get("/api/cart");
      setCart(data);
    } catch {
      setCart({ items: [] });
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const value = useMemo(() => ({
    cart,
    refresh,
    async add(productId, qty = 1) {
      await api.post("/api/cart/add", { productId, qty });
      await refresh();
    },
    async update(productId, qty) {
      await api.post("/api/cart/update", { productId, qty });
      await refresh();
    },
    async remove(productId) {
      await api.post("/api/cart/remove", { productId });
      await refresh();
    },
    async clear() {
      await api.post("/api/cart/clear");
      await refresh();
    }
  }), [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
