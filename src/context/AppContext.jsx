import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ─── Auth ───────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gs_user")) || null; }
    catch { return null; }
  });

  const login = (username, password) => {
    // Простая "база" пользователей в localStorage
    const users = JSON.parse(localStorage.getItem("gs_users") || "[]");
    const found = users.find(u => u.username === username && u.password === password);
    if (!found) return { ok: false, msg: "Неверный логин или пароль" };
    const u = { username: found.username, avatar: found.username[0].toUpperCase() };
    setUser(u);
    localStorage.setItem("gs_user", JSON.stringify(u));
    return { ok: true };
  };

  const register = (username, password) => {
    const users = JSON.parse(localStorage.getItem("gs_users") || "[]");
    if (users.find(u => u.username === username)) return { ok: false, msg: "Такой пользователь уже существует" };
    const newUsers = [...users, { username, password }];
    localStorage.setItem("gs_users", JSON.stringify(newUsers));
    const u = { username, avatar: username[0].toUpperCase() };
    setUser(u);
    localStorage.setItem("gs_user", JSON.stringify(u));
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("gs_user");
  };

  // ─── Cart ────────────────────────────────────────────────
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gs_cart")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("gs_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((game) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === game.id);
      if (exists) return prev.map(i => i.id === game.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...game, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartTotal = cart.reduce((sum, item) => {
    const price = item.sale ? Math.round(item.price * (1 - item.sale / 100)) : item.price;
    return sum + price * item.qty;
  }, 0);

  // ─── Wishlist ────────────────────────────────────────────
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gs_wish")) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("gs_wish", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWish = useCallback((game) => {
    setWishlist(prev =>
      prev.find(i => i.id === game.id) ? prev.filter(i => i.id !== game.id) : [...prev, game]
    );
  }, []);

  const isWished = useCallback((id) => wishlist.some(i => i.id === id), [wishlist]);

  // ─── Expose ──────────────────────────────────────────────
  return (
    <AppContext.Provider value={{
      user, login, register, logout,
      cart, addToCart, removeFromCart, clearCart, cartTotal,
      wishlist, toggleWish, isWished,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
