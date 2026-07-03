import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api/client.js";

const CartContext = createContext(null);

function getOrCreateCartId() {
  let id = localStorage.getItem("greenfield_cart_id");
  if (!id) {
    id = `cart_${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem("greenfield_cart_id", id);
  }
  return id;
}

export function CartProvider({ children }) {
  const [cartId] = useState(getOrCreateCartId);
  const [cart, setCart] = useState({ items: [], subtotal: 0 });
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const data = await api.getCart(cartId);
      setCart(data);
    } catch (err) {
      console.error(err);
    }
  }, [cartId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const addItem = useCallback(
    async (product, qty = 1) => {
      setLoading(true);
      try {
        const data = await api.addToCart(cartId, product.id, qty);
        setCart(data);
        setToast(`Added ${product.name} to your cart`);
      } catch (err) {
        setToast(err.message);
      } finally {
        setLoading(false);
      }
    },
    [cartId]
  );

  const updateQty = useCallback(
    async (productId, qty) => {
      const data = await api.updateCartLine(cartId, productId, qty);
      setCart(data);
    },
    [cartId]
  );

  const removeItem = useCallback(
    async (productId) => {
      const data = await api.removeCartLine(cartId, productId);
      setCart(data);
    },
    [cartId]
  );

  const itemCount = useMemo(
    () => cart.items.reduce((sum, i) => sum + i.qty, 0),
    [cart.items]
  );

  const value = {
    cartId,
    cart,
    itemCount,
    isOpen,
    loading,
    toast,
    setToast,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addItem,
    updateQty,
    removeItem,
    refresh,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside a CartProvider");
  return ctx;
}
