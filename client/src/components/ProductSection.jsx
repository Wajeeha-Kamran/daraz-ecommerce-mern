import React from "react";
import ProductCard from "./ProductCard";

export default function ProductSection({ title, products = [], onAdd }) {
  return (
    <section className="section">
      <div className="sectionHead">
        <h2>{title}</h2>
      </div>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}
