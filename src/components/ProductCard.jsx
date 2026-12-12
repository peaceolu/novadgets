import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import Img from "./Img";
import { useStore, naira } from "../context/Store";
export default function ProductCard({ p }) {
  const { add, wish, toggleWish } = useStore();
  const liked = wish.includes(p.id);
  return (
    <motion.article whileHover={{ y: -4 }} className="group rounded-[28px] bg-white p-3 shadow-sm ring-1 ring-black/5">
      <div className="relative overflow-hidden rounded-[20px] bg-mist">
        <Link to={`/product/${p.id}`}><Img src={p.image} alt={p.name} className="aspect-square w-full transition duration-500 group-hover:scale-105" /></Link>
        {p.badge && <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">{p.badge}</span>}
        <button aria-label={liked ? "Remove from wishlist" : "Add to wishlist"} onClick={() => toggleWish(p.id)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90">
          <Heart size={17} className={liked ? "fill-volt text-volt" : ""} />
        </button>
      </div>
      <div className="px-2 pb-2 pt-4">
        <Link to={`/product/${p.id}`} className="font-semibold">{p.name}</Link>
        <p className="mt-1 text-sm text-slate">{p.desc}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <div><span className="font-bold">{naira(p.price)}</span>{p.old && <span className="ml-2 text-xs text-slate line-through">{naira(p.old)}</span>}</div>
          <motion.button whileTap={{ scale: 0.92 }} onClick={() => add(p.id)} className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-volt"><ShoppingBag size={15} />Add</motion.button>
        </div>
      </div>
    </motion.article>
  );
}
