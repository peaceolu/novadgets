import { Link, useParams, useSearchParams } from "react-router-dom";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
export default function Shop() {
  const { cat } = useParams(); const [sp, setSp] = useSearchParams();
  const q = (sp.get("q") || "").toLowerCase(); const sort = sp.get("sort") || "";
  let list = products.filter((p) => (!cat || p.category === cat) && (!q || (p.name + p.desc).toLowerCase().includes(q)));
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  const title = cat ? categories.find((c) => c[0] === cat)?.[1] : "Shop all";
  const pill = (on) => `rounded-full px-4 py-2 text-sm ${on ? "bg-ink text-white" : "bg-mist hover:bg-[#e4e7eb]"}`;
  return (<div className="mx-auto max-w-6xl px-6 pb-20 pt-32">
    <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex gap-2 overflow-x-auto"><Link to="/shop" className={pill(!cat)}>All</Link>{categories.map(([s, l]) => <Link key={s} to={`/shop/${s}`} className={`${pill(cat === s)} whitespace-nowrap`}>{l}</Link>)}</div>
      <select aria-label="Sort" value={sort} onChange={(e) => { const n = new URLSearchParams(sp); n.set("sort", e.target.value); setSp(n); }} className="rounded-full bg-mist px-4 py-2 text-sm">
        <option value="">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
    </div>
    {list.length ? <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      : <p className="mt-16 text-center text-slate">No products match. Try a different search or category.</p>}
  </div>);
}
