import React, { useContext, useEffect, useState } from "react";
import api from "../services/api";
import CategorySidebar from "../components/CategorySidebar";
import AdCarousel from "../components/AdCarousel";
import ProductSection from "../components/ProductSection";
import { CartContext } from "../contexts/CartContext";

export default function Home() {
  const cartCtx = useContext(CartContext);

  const [categories, setCategories] = useState([]);
  const [ads, setAds] = useState([]);
  const [flash, setFlash] = useState([]);
  const [justForYou, setJustForYou] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [c, a, f, j] = await Promise.all([
          api.get("/api/categories"),
          api.get("/api/banners"),
          api.get("/api/products/random?limit=12"),
          api.get("/api/products/random?limit=24")
        ]);
        console.log('Loaded categories:', c.data);
        console.log('Loaded ads:', a.data);
        console.log('Flash products:', f.data);
        console.log('Just for you products:', j.data);

        setCategories(c.data);
        setAds(a.data);
        setFlash(f.data);
        setJustForYou(j.data);
      } catch (error) {
        console.error('Error loading home page data:', error);
      }
    })();
  }, []);

  async function onAdd(id) {
    await cartCtx.add(id, 1);
  }

  return (
    <div className="container">
      <div className="homeTop">
        <CategorySidebar categories={categories} />
        <AdCarousel ads={ads} />
      </div>

      <ProductSection title="Flash Sale" products={flash} onAdd={onAdd} />
      <ProductSection title="Just For You" products={justForYou} onAdd={onAdd} />
    </div>
  );
}
