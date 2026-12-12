import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext();
const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
export const useStore = () => useContext(Ctx);
export const naira = (n) => "₦" + n.toLocaleString("en-NG");
export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load("cart"));
  const [wish, setWish] = useState(() => load("wish"));
  useEffect(() => { try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {} }, [cart]);
  useEffect(() => { try { localStorage.setItem("wish", JSON.stringify(wish)); } catch {} }, [wish]);
  const add = (id, qty = 1) => setCart((c) => c.some((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + qty } : i) : [...c, { id, qty }]);
  const setQty = (id, qty) => setCart((c) => qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => i.id === id ? { ...i, qty } : i));
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const toggleWish = (id) => setWish((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]);
  const clear = () => setCart([]);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  return <Ctx.Provider value={{ cart, wish, add, setQty, remove, toggleWish, clear, count }}>{children}</Ctx.Provider>;
}
