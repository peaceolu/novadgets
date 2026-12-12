import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, ShieldCheck, Lock, Truck, Headset } from "lucide-react";
import { images } from "../data/images";
import { products } from "../data/products";
import Img from "../components/Img";
import ProductCard from "../components/ProductCard";
const cats = [["laptops", "Laptops", "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto"], ["smartphones", "Smartphones", "aspect-[4/3]"], ["audio", "Audio & Headphones", "aspect-[4/3]"], ["accessories", "Accessories", "aspect-[4/3] md:col-span-2"]];
export default function Home() {
  const [email, setEmail] = useState(""); const [msg, setMsg] = useState("");
  const sub = (e) => { e.preventDefault(); setMsg(/^\S+@\S+\.\S+$/.test(email) ? "ok" : "bad"); if (/^\S+@\S+\.\S+$/.test(email)) setEmail(""); };
  return (<>
    <section className="relative grid min-h-[100svh] items-end overflow-hidden bg-void text-white">
      <video className="absolute inset-0 h-full w-full object-cover" src={images.heroVideo} poster={images.heroPoster} autoPlay loop muted playsInline preload="metadata" aria-hidden />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-40">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-sm tracking-widest text-white/70">THE FUTURE, WITHIN REACH.</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">Technology that moves you forward.</h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">Discover thoughtfully selected technology, powerful devices, and everyday innovations designed to elevate the way you work, create, and live.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="rounded-full bg-volt px-7 py-3.5 font-semibold hover:brightness-110">Explore Collection</Link>
            <Link to="/about" className="rounded-full border border-white/40 px-7 py-3.5 font-semibold backdrop-blur hover:bg-white/10">Discover More</Link>
          </div>
        </motion.div>
        <ChevronDown className="mx-auto mt-14 animate-bounce motion-reduce:animate-none" aria-label="Scroll down" />
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-6 py-24">
      <h2 className="max-w-xl text-4xl font-extrabold tracking-tight md:text-5xl">Explore the world of technology.</h2>
      <p className="mt-3 text-slate">Everything you need. Nothing you don't.</p>
      <div className="mt-10 grid gap-4 md:grid-cols-4 md:grid-rows-2">
        {cats.map(([s, l, c]) => <Link key={s} to={`/shop/${s}`} className={`group relative overflow-hidden rounded-[32px] ${c}`}>
          <Img src={images[s]} alt={l} className="h-full w-full transition duration-700 group-hover:scale-105" />
          <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold backdrop-blur">{l}</span></Link>)}
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Designed to perform. Built to inspire.</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      <div className="mt-10 text-center"><Link to="/shop" className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-volt">View all products</Link></div>
    </section>
    <section className="mx-4 rounded-[40px] bg-void px-8 py-20 text-white md:mx-6"><div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
      <div><h2 className="text-4xl font-extrabold tracking-tight md:text-5xl">Your next upgrade starts here.</h2><p className="mt-4 text-white/70">Discover exceptional devices selected to keep you ahead.</p>
        <Link to="/shop" className="mt-8 inline-block rounded-full bg-volt px-7 py-3.5 font-semibold">Shop the Collection</Link></div>
      <Img src={images.promo} alt="Featured device" className="aspect-[4/3] w-full rounded-[28px]" /></div></section>
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-24 sm:grid-cols-2 lg:grid-cols-4">
      {[[ShieldCheck, "Authentic Products", "Carefully selected genuine technology."], [Lock, "Secure Payments", "Safe and reliable checkout."], [Truck, "Nationwide Delivery", "Convenient delivery across Nigeria."], [Headset, "Dedicated Support", "Assistance whenever you need it."]].map(([I, t, d]) => <div key={t}><I className="text-volt" /><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-slate">{d}</p></div>)}
    </section>
    <section className="mx-4 mb-10 rounded-[40px] bg-mist px-6 py-20 text-center md:mx-6">
      <h2 className="text-4xl font-extrabold tracking-tight">Stay ahead of what's next.</h2>
      <p className="mt-3 text-slate">Get updates on new arrivals, exclusive offers, and the latest in technology.</p>
      <form onSubmit={sub} noValidate className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="em">Email</label>
        <input id="em" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="flex-1 rounded-full bg-white px-5 py-3.5 outline-none focus:ring-2 focus:ring-volt" />
        <button className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white hover:bg-volt">Subscribe</button></form>
      <p role="status" className="mt-3 text-sm">{msg === "ok" ? "You're subscribed. Welcome aboard." : msg === "bad" ? "Enter a valid email address." : <span className="text-slate">We respect your privacy. Unsubscribe anytime.</span>}</p>
    </section>
  </>);
}
