import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import ProductSection from "../components/ProductSection";
import { CartContext } from "../contexts/CartContext";

export default function CategoryProducts() {
  const { slug } = useParams();
  const cartCtx = useContext(CartContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/api/products?category=${slug}`);
      setProducts(data);
    })();
  }, [slug]);

  return (
    <div className="container">
      <ProductSection
        title={`Category: ${slug}`}
        products={products}
        onAdd={(id) => cartCtx.add(id, 1)}
      />
    </div>
  );
}
