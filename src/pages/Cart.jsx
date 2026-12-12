import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus } from "lucide-react";
import { products } from "../data/products";
import { useStore, naira } from "../context/Store";
import Img from "../components/Img";
import ProductCard from "../components/ProductCard";
const DELIVERY = 5000;
const lines = (cart) => cart.map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty })).filter((l) => l.id);
export function Cart() {
  const { cart, setQty, remove } = useStore(); const L = lines(cart); const sub = L.reduce((s, l) => s + l.price * l.qty, 0);
  return (<div className="mx-auto max-w-4xl px-6 pb-20 pt-32"><h1 className="text-4xl font-extrabold tracking-tight">Your cart</h1>
    {!L.length ? <p className="mt-10 text-slate">Your cart is empty. <Link to="/shop" className="text-volt">Start shopping</Link></p> : <>
      <div className="mt-8 space-y-3">{L.map((l) => <div key={l.id} className="flex items-center gap-4 rounded-3xl bg-white p-3 ring-1 ring-black/5">
        <Img src={l.image} alt={l.name} className="h-20 w-20 rounded-2xl" />
        <div className="flex-1"><p className="font-semibold">{l.name}</p><p className="text-sm text-slate">{naira(l.price)}</p></div>
        <div className="flex items-center rounded-full bg-mist"><button aria-label="Decrease" className="p-2" onClick={() => setQty(l.id, l.qty - 1)}><Minus size={14} /></button><span className="w-6 text-center text-sm">{l.qty}</span><button aria-label="Increase" className="p-2" onClick={() => setQty(l.id, l.qty + 1)}><Plus size={14} /></button></div>
        <button aria-label={`Remove ${l.name}`} onClick={() => remove(l.id)} className="p-2 text-slate hover:text-ink"><Trash2 size={18} /></button></div>)}</div>
      <div className="mt-8 rounded-3xl bg-mist p-6"><p className="flex justify-between"><span>Subtotal</span>{naira(sub)}</p><p className="mt-2 flex justify-between"><span>Estimated delivery</span>{naira(DELIVERY)}</p>
        <p className="mt-4 flex justify-between border-t border-black/10 pt-4 text-lg font-bold"><span>Total</span>{naira(sub + DELIVERY)}</p>
        <Link to="/checkout" className="mt-6 block rounded-full bg-ink py-3.5 text-center font-semibold text-white hover:bg-volt">Proceed to checkout</Link></div></>}</div>);
}
export function Wishlist() {
  const { wish } = useStore(); const L = products.filter((p) => wish.includes(p.id));
  return (<div className="mx-auto max-w-6xl px-6 pb-20 pt-32"><h1 className="text-4xl font-extrabold tracking-tight">Wishlist</h1>
    {L.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{L.map((p) => <ProductCard key={p.id} p={p} />)}</div> : <p className="mt-10 text-slate">Tap the heart on any product to save it here.</p>}</div>);
}
export function Checkout() {
  const { cart, clear } = useStore(); const L = lines(cart); const [f, setF] = useState({ name: "", phone: "", address: "" }); const [err, setErr] = useState(""); const [done, setDone] = useState(false);
  const total = L.reduce((s, l) => s + l.price * l.qty, 0) + DELIVERY;
  const submit = (e) => { e.preventDefault(); if (!f.name || !/^[0-9+\s]{10,15}$/.test(f.phone) || !f.address) return setErr("Enter your name, a valid phone number, and delivery address."); setDone(true); clear(); };
  if (done) return <div className="px-6 pt-40 text-center"><h1 className="text-3xl font-extrabold">Order request received</h1><p className="mx-auto mt-3 max-w-md text-slate">Online payment is not connected yet, so no payment was taken. Our team will contact you to confirm and arrange payment.</p><Link to="/shop" className="mt-6 inline-block text-volt">Continue shopping</Link></div>;
  const inp = "w-full rounded-2xl bg-mist px-4 py-3 outline-none focus:ring-2 focus:ring-volt";
  return (<div className="mx-auto max-w-4xl px-6 pb-20 pt-32"><h1 className="text-4xl font-extrabold tracking-tight">Checkout</h1>
    {!L.length ? <p className="mt-10 text-slate">Your cart is empty. <Link to="/shop" className="text-volt">Browse products</Link></p> :
    <form onSubmit={submit} className="mt-8 grid gap-8 md:grid-cols-2">
      <div className="space-y-3">{[["name", "Full name"], ["phone", "Phone number"], ["address", "Delivery address"]].map(([k, l]) => <div key={k}><label className="mb-1 block text-sm" htmlFor={k}>{l}</label><input id={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className={inp} /></div>)}
        <p className="rounded-2xl bg-mist p-4 text-sm text-slate">Payment: pay on confirmation. Online payment will be added later.</p>{err && <p role="alert" className="text-sm text-red-600">{err}</p>}</div>
      <div className="h-fit rounded-3xl bg-mist p-6">{L.map((l) => <p key={l.id} className="flex justify-between py-1 text-sm"><span>{l.name} × {l.qty}</span>{naira(l.price * l.qty)}</p>)}
        <p className="mt-4 flex justify-between border-t border-black/10 pt-4 font-bold"><span>Total (incl. delivery)</span>{naira(total)}</p>
        <button className="mt-6 w-full rounded-full bg-ink py-3.5 font-semibold text-white hover:bg-volt">Place order request</button></div></form>}</div>);
}
