import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { ToastContext } from "../contexts/ToastContext";

export default function ProductCard({ product, onAdd }) {
  const auth = useContext(AuthContext);
  const toast = useContext(ToastContext);
  const navigate = useNavigate();

  if (!product) return null;

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} style={{ color: '#FFA500' }}>⭐</span>);
    }
    while (stars.length < 5) {
      stars.push(<span key={stars.length} style={{ color: '#E5E7EB' }}>⭐</span>);
    }
    return stars;
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!auth.isLoggedIn) {
      toast.warning("Please login to add items to cart");
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    onAdd && onAdd(product._id);
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div className="pCard">
      <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="pImgWrap">
          <img src={product.imageUrl} alt={product.title} />
          {product.discount && (
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: '#EF4444',
              color: 'white',
              padding: '4px 10px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '700'
            }}>
              -{product.discount}%
            </div>
          )}
        </div>

        <div className="pBody">
          <div className="pTitle">{product.title}</div>
          <div className="pPrice">Rs. {product.pricePKR?.toLocaleString("en-PK")}</div>
          <div className="pRating">
            <div style={{ display: 'flex', gap: '2px', fontSize: '12px' }}>
              {renderStars(product.rating)}
            </div>
          </div>
        </div>
      </Link>

      <div style={{ padding: '0 12px 12px' }}>
        <button
          className="pAdd"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
