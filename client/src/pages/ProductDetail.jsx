import React, { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { CartContext } from "../contexts/CartContext";
import { AuthContext } from "../contexts/AuthContext";
import { ToastContext } from "../contexts/ToastContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cartCtx = useContext(CartContext);
  const auth = useContext(AuthContext);
  const toast = useContext(ToastContext);
  const [p, setP] = useState(null);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/api/products/${id}`);
        setP(data);
      } catch (error) {
        console.error("Error loading product:", error);
        toast.error("Failed to load product");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function handleAddToCart() {
    if (!auth.isLoggedIn) {
      toast.warning("Please login to add items to cart");
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    // Stock validation
    if (quantity > p.stock) {
      toast.error(`Not enough stock available. Only ${p.stock} items in stock.`);
      setAddingToCart(false);
      return;
    }

    setAddingToCart(true);
    try {
      await cartCtx.add(p._id, quantity);
      toast.success(`Added ${quantity} ${p.title} to cart!`);
      // Refresh product data to show updated stock
      const response = await api.get(`/api/products/${id}`);
      setP(response.data);
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error(error.response?.data?.message || "Failed to add to cart. Please try again.");
    } finally {
      setAddingToCart(false);
    }
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '40px 0' }}>
        <div className="pDetail">
          <div className="skeleton" style={{ height: '480px', borderRadius: '16px' }}></div>
          <div>
            <div className="skeleton" style={{ height: '40px', marginBottom: '16px', borderRadius: '8px' }}></div>
            <div className="skeleton" style={{ height: '60px', marginBottom: '16px', borderRadius: '8px' }}></div>
            <div className="skeleton" style={{ height: '100px', borderRadius: '8px' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (!p) {
    return (
      <div className="container" style={{ padding: '40px 0', textAlign: 'center' }}>
        <h2>Product not found</h2>
        <Link to="/" className="primaryBtn" style={{ display: 'inline-block', marginTop: '20px', padding: '12px 24px' }}>
          Go to Home
        </Link>
      </div>
    );
  }

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} style={{ color: '#FFA500' }}>⭐</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" style={{ color: '#FFA500' }}>⭐</span>);
    }
    while (stars.length < 5) {
      stars.push(<span key={`empty-${stars.length}`} style={{ color: '#E5E7EB' }}>⭐</span>);
    }

    return stars;
  };

  return (
    <div className="container">
      {/* Breadcrumb */}
      <div style={{ padding: '20px 0', display: 'flex', gap: '8px', fontSize: '14px', color: 'var(--text-muted)' }}>
        <Link to="/" style={{ color: 'var(--daraz-primary)' }}>Home</Link>
        <span>/</span>
        <Link to={`/category/${p.categoryId?.slug || ''}`} style={{ color: 'var(--daraz-primary)' }}>
          {p.categoryId?.name || 'Category'}
        </Link>
        <span>/</span>
        <span>{p.title}</span>
      </div>

      <div className="pDetail">
        {/* Product Image */}
        <div style={{ position: 'relative' }}>
          <img className="pDetailImg" src={p.imageUrl} alt={p.title} />
          {p.stock < 10 && p.stock > 0 && (
            <div style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              background: '#EF4444',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '6px',
              fontWeight: '700',
              fontSize: '13px'
            }}>
              Only {p.stock} left!
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="pDetailInfo">
          <h1>{p.title}</h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px' }}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {renderStars(p.rating)}
            </div>
            <span style={{ fontWeight: '600', color: 'var(--text)' }}>
              {p.rating.toFixed(1)}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              ({Math.floor(Math.random() * 500 + 50)} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="pPrice big">
            Rs. {p.pricePKR?.toLocaleString("en-PK")}
          </div>

          {/* Description */}
          <div style={{ marginTop: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Description</h3>
            <p className="pDesc">{p.description}</p>
          </div>

          {/* Specifications */}
          <div style={{ marginTop: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px' }}>Product Details</h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              <div style={{ display: 'flex', padding: '8px', background: 'var(--gray-50)', borderRadius: '6px' }}>
                <span style={{ fontWeight: '600', width: '140px' }}>Category:</span>
                <span>{p.categoryId?.name || 'N/A'}</span>
              </div>
              <div style={{ display: 'flex', padding: '8px', background: 'var(--gray-50)', borderRadius: '6px' }}>
                <span style={{ fontWeight: '600', width: '140px' }}>Stock:</span>
                <span style={{ color: p.stock > 0 ? '#10B981' : '#EF4444', fontWeight: '600' }}>
                  {p.stock > 0 ? `${p.stock} available` : 'Out of stock'}
                </span>
              </div>
            </div>
          </div>

          {/* Quantity Selector */}
          <div style={{ marginTop: '32px' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '10px' }}>Quantity:</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  border: '2px solid var(--border)',
                  background: 'white',
                  fontWeight: '700',
                  fontSize: '20px',
                  cursor: 'pointer'
                }}
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                max={p.stock}
                style={{
                  width: '80px',
                  height: '44px',
                  textAlign: 'center',
                  border: '2px solid var(--border)',
                  borderRadius: '10px',
                  fontSize: '16px',
                  fontWeight: '700'
                }}
              />
              <button
                onClick={() => setQuantity(Math.min(p.stock, quantity + 1))}
                disabled={quantity >= p.stock}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  border: '2px solid var(--border)',
                  background: 'white',
                  fontWeight: '700',
                  fontSize: '20px',
                  cursor: quantity >= p.stock ? 'not-allowed' : 'pointer',
                  opacity: quantity >= p.stock ? 0.5 : 1
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ marginTop: '32px', display: 'grid', gap: '12px' }}>
            <button
              className="primaryBtn"
              onClick={handleAddToCart}
              disabled={addingToCart || p.stock === 0}
              style={{ height: '56px', fontSize: '16px' }}
            >
              {addingToCart ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span className="spinner"></span>
                  Adding to cart...
                </span>
              ) : p.stock === 0 ? (
                "Out of Stock"
              ) : (
                "🛒 Add to Cart"
              )}
            </button>
            <Link
              to="/cart"
              style={{
                display: 'block',
                textAlign: 'center',
                padding: '16px',
                border: '2px solid var(--daraz-primary)',
                borderRadius: '12px',
                color: 'var(--daraz-primary)',
                fontWeight: '700',
                background: 'transparent',
                textDecoration: 'none'
              }}
            >
              View Cart
            </Link>
          </div>

          {/* Trust Badges */}
          <div style={{
            marginTop: '32px',
            padding: '20px',
            background: 'var(--gray-50)',
            borderRadius: '12px',
            display: 'grid',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>✓</span>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>100% Authentic Products</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>🚚</span>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>Fast Delivery Nationwide</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '24px' }}>↩️</span>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>7 Days Easy Return</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
