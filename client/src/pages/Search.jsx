import React, { useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import ProductSection from "../components/ProductSection";
import { CartContext } from "../contexts/CartContext";

export default function Search() {
  const loc = useLocation();
  const cartCtx = useContext(CartContext);
  const q = useMemo(() => new URLSearchParams(loc.search).get("q") || "", [loc.search]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/api/products?q=${encodeURIComponent(q)}`);
        setProducts(data);
      } catch (error) {
        console.error("Search error:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, [q]);

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: '28px', fontWeight: '800' }}>
          Search Results
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
          {loading ? 'Searching...' : `Found ${products.length} results for "${q}"`}
        </p>
      </div>

      {loading ? (
        <div className="grid">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '320px', borderRadius: '16px' }}></div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          background: 'white',
          borderRadius: '16px',
          border: '1px solid var(--border)'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
          <h3 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: '700' }}>No products found</h3>
          <p style={{ color: 'var(--text-muted)' }}>
            Try searching with different keywords
          </p>
        </div>
      ) : (
        <ProductSection title="" products={products} onAdd={(id) => cartCtx.add(id, 1)} />
      )}
    </div>
  );
}
