import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import "./index.css";
import { StoreProvider } from "./context/Store";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import { Cart, Wishlist, Checkout } from "./pages/Cart";
import Info from "./pages/Info";
function Top() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter><MotionConfig reducedMotion="user"><StoreProvider><Top />
    <Routes><Route element={<Layout />}>
      <Route index element={<Home />} /><Route path="shop" element={<Shop />} /><Route path="shop/:cat" element={<Shop />} />
      <Route path="product/:id" element={<Product />} /><Route path="cart" element={<Cart />} /><Route path="wishlist" element={<Wishlist />} />
      <Route path="checkout" element={<Checkout />} />
      <Route path="about" element={<Info k="about" />} /><Route path="contact" element={<Info k="contact" />} /><Route path="faqs" element={<Info k="faqs" />} />
    </Route></Routes></StoreProvider></MotionConfig></BrowserRouter>);
