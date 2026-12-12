import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, User, Heart, Home, Compass, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../context/Store";
import { categories } from "../data/products";
const links = [["/", "Home"], ["/shop", "Shop"], ["/shop/laptops", "Laptops"], ["/shop/smartphones", "Smartphones"], ["/shop/accessories", "Accessories"], ["/about", "Discover"]];
export default function Layout() {
  const { count, wish } = useStore();
  const [drawer, setDrawer] = useState(false);
  const [q, setQ] = useState(""); const [searching, setSearching] = useState(false);
  const nav = useNavigate();
  const go = (e) => { e.preventDefault(); nav(`/shop?q=${encodeURIComponent(q)}`); setSearching(false); };
  const bag = <Link to="/cart" aria-label="Cart" className="relative p-2"><ShoppingBag size={20} />{count > 0 && <motion.span key={count} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-volt text-[10px] text-white">{count}</motion.span>}</Link>;
  return (<>
    <header className="fixed inset-x-0 top-3 z-40 mx-auto w-[min(1180px,calc(100%-1.5rem))] rounded-full border border-black/5 bg-white/70 px-4 py-2 backdrop-blur-xl md:px-6">
      <div className="flex items-center justify-between">
        <button className="p-2 md:hidden" aria-label="Open menu" onClick={() => setDrawer(true)}><Menu size={20} /></button>
        <Link to="/" className="text-xl font-extrabold tracking-tight">nova<span className="text-volt">.</span></Link>
        <nav className="hidden gap-1 md:flex" aria-label="Main">{links.map(([to, l]) => <NavLink key={l} to={to} end={to === "/"} className={({ isActive }) => `rounded-full px-4 py-2 text-sm transition ${isActive ? "bg-ink text-white" : "hover:bg-mist"}`}>{l}</NavLink>)}</nav>
        <div className="flex items-center">
          <button aria-label="Search" className="p-2" onClick={() => setSearching((s) => !s)}><Search size={20} /></button>
          <Link to="/wishlist" aria-label="Wishlist" className="hidden p-2 md:block"><Heart size={20} /></Link>{bag}
        </div>
      </div>
      {searching && <form onSubmit={go} className="pb-2 pt-1"><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search laptops, phones, audio…" className="w-full rounded-full bg-mist px-5 py-3 text-sm outline-none focus:ring-2 focus:ring-volt" /></form>}
    </header>
    <AnimatePresence>{drawer && <>
      <motion.div className="fixed inset-0 z-50 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
      <motion.aside className="fixed inset-y-0 left-0 z-50 w-72 bg-white p-6" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.25 }}>
        <button aria-label="Close menu" onClick={() => setDrawer(false)} className="mb-6"><X /></button>
        {[...links.slice(0, 2), ...categories.map(([s, l]) => [`/shop/${s}`, l])].map(([to, l]) => <Link key={to} to={to} onClick={() => setDrawer(false)} className="block py-3 text-lg font-semibold">{l}</Link>)}
      </motion.aside></>}</AnimatePresence>
    <main className="pb-24 md:pb-0"><Outlet /></main>
    <footer className="bg-void px-6 py-14 text-sm text-white/70"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
      <div><p className="text-xl font-extrabold text-white">nova.</p><p className="mt-3">Thoughtfully selected technology, delivered across Nigeria.</p></div>
      <div><p className="mb-3 font-semibold text-white">Shop</p>{categories.map(([s, l]) => <Link key={s} to={`/shop/${s}`} className="block py-1 hover:text-white">{l}</Link>)}</div>
      <div><p className="mb-3 font-semibold text-white">Customer care</p>{[["contact", "Contact us"], ["faqs", "FAQs"]].map(([s, l]) => <Link key={s} to={`/${s}`} className="block py-1 hover:text-white">{l}</Link>)}</div>
      <div><p className="mb-3 font-semibold text-white">Company</p><Link to="/about" className="block py-1 hover:text-white">About us</Link></div>
    </div><p className="mx-auto mt-10 max-w-6xl text-xs">© 2026 Nova. All rights reserved.</p></footer>
    <nav aria-label="Mobile" className="fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-full border border-black/5 bg-white/80 py-2 backdrop-blur-xl md:hidden">
      {[["/", Home, "Home"], ["/shop", Compass, "Explore"], ["/shop?focus=1", Search, "Search"], ["/wishlist", Heart, `Wishlist${wish.length ? ` (${wish.length})` : ""}`], ["/contact", User, "Account"]].map(([to, I, l]) => <NavLink key={l} to={to} className="flex min-w-14 flex-col items-center gap-0.5 py-1 text-[11px]"><I size={20} />{l.split(" ")[0]}</NavLink>)}
    </nav>
  </>);
}
