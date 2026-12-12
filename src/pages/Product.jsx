import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Minus, Plus, Truck } from "lucide-react";
import { products } from "../data/products";
import { useStore, naira } from "../context/Store";
import Img from "../components/Img";
import ProductCard from "../components/ProductCard";
export default function Product() {
  const { id } = useParams(); const p = products.find((x) => x.id === id);
  const { add } = useStore(); const nav = useNavigate(); const [qty, setQty] = useState(1);
  if (!p) return <p className="px-6 pt-40 text-center">Product not found. <Link className="text-volt" to="/shop">Back to shop</Link></p>;
  return (<div className="mx-auto max-w-6xl px-6 pb-20 pt-32">
    <div className="grid gap-10 md:grid-cols-2">
      <Img src={p.image} alt={p.name} className="aspect-square w-full rounded-[32px]" />
      <div><h1 className="text-4xl font-extrabold tracking-tight">{p.name}</h1>
        <p className="mt-4 text-2xl font-bold">{naira(p.price)}</p><p className="mt-4 text-slate">{p.desc}</p>
        <ul className="mt-6 space-y-2 text-sm">{p.specs.map((s) => <li key={s} className="rounded-2xl bg-mist px-4 py-3">{s}</li>)}</ul>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-full bg-mist"><button aria-label="Decrease" className="p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button><span className="w-8 text-center">{qty}</span><button aria-label="Increase" className="p-3" onClick={() => setQty(qty + 1)}><Plus size={16} /></button></div>
          <button onClick={() => add(p.id, qty)} className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-volt">Add to cart</button>
          <button onClick={() => { add(p.id, qty); nav("/checkout"); }} className="rounded-full bg-volt px-7 py-3.5 font-semibold text-white">Buy now</button></div>
        <p className="mt-6 flex items-center gap-2 text-sm text-slate"><Truck size={16} />Delivery across Nigeria in 2–5 working days.</p></div></div>
    <h2 className="mb-6 mt-20 text-2xl font-bold">Related products</h2>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.filter((x) => x.category === p.category && x.id !== p.id).concat(products.filter((x) => x.category !== p.category)).slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />)}</div></div>);
}
