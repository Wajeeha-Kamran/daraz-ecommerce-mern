import React, { useContext, useEffect, useMemo, useState } from "react";
import { CartContext } from "../contexts/CartContext";
import { ToastContext } from "../contexts/ToastContext";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProtectedRoute from "../components/ProtectedRoute";

function CartInner() {
  const cartCtx = useContext(CartContext);
  const toast = useContext(ToastContext);
  const [populated, setPopulated] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/api/cart");
        setPopulated(data);
      } catch (error) {
        console.error("Error loading cart:", error);
        toast.error("Failed to load cart");
      } finally {
        setLoading(false);
      }
    })();
  }, [cartCtx.cart]);

  const total = useMemo(() => {
    const items = populated?.items || [];
    return items.reduce((sum, i) => sum + (i.productId?.pricePKR || 0) * i.qty, 0);
  }, [populated]);

  const subtotal = total;
  const shipping = total > 0 ? (total > 5000 ? 0 : 200) : 0;
  const tax = Math.round(total * 0.05);
  const grandTotal = subtotal + shipping + tax;

  async function handlePlaceOrder() {
    setPlacingOrder(true);
    try {
      await api.post("/api/orders/place");
      await cartCtx.refresh();
      toast.success("🎉 Order placed successfully! Check your order history in Profile.");
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  }

  if (loading) {
    return (
      <div className="container" style={{ padding: '40px 0' }}>
        <h2>Your Cart</h2>
        <div style={{ marginTop: '20px', display: 'grid', gap: '12px' }}>
          <div className="skeleton" style={{ height: '120px', borderRadius: '16px' }}></div>
          <div className="skeleton" style={{ height: '120px', borderRadius: '16px' }}></div>
          <div className="skeleton" style={{ height: '120px', borderRadius: '16px' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '800' }}>Shopping Cart</h2>
        <Link to="/" style={{ color: 'var(--daraz-primary)', fontWeight: '600', fontSize: '14px' }}>
          ← Continue Shopping
        </Link>
      </div>

      {populated?.items?.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          background: 'white',
          borderRadius: '16px',
          border: '1px solid var(--border)'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🛒</div>
          <h3 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: '700' }}>Your cart is empty</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
            Looks like you haven't added anything to your cart yet
          </p>
          <Link to="/" className="primaryBtn" style={{ display: 'inline-block', padding: '14px 32px' }}>
            Start Shopping
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px' }}>
          {/* Cart Items */}
          <div>
            <div className="cartList">
              {populated.items.map((i) => (
                <div className="cartRow" key={i.productId?._id}>
                  <Link to={`/product/${i.productId?._id}`}>
                    <img src={i.productId?.imageUrl} alt={i.productId?.title} />
                  </Link>

                  <div className="cartInfo">
                    <Link
                      to={`/product/${i.productId?._id}`}
                      style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                      <div style={{ fontWeight: '600', fontSize: '15px', marginBottom: '4px' }}>
                        {i.productId?.title}
                      </div>
                    </Link>
                    <div style={{ color: 'var(--daraz-primary)', fontWeight: '800', fontSize: '18px' }}>
                      Rs. {i.productId?.pricePKR?.toLocaleString("en-PK")}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Category: {i.productId?.categoryId?.name || 'N/A'}
                    </div>
                  </div>

                  <div className="cartQty">
                    <button onClick={() => cartCtx.update(i.productId?._id, i.qty - 1)}>-</button>
                    <span>{i.qty}</span>
                    <button onClick={() => cartCtx.update(i.productId?._id, i.qty + 1)}>+</button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                    <div style={{ fontWeight: '800', fontSize: '18px', color: 'var(--text)' }}>
                      Rs. {(i.productId?.pricePKR * i.qty).toLocaleString("en-PK")}
                    </div>
                    <button
                      className="danger"
                      onClick={() => cartCtx.remove(i.productId?._id)}
                      style={{ fontSize: '13px', padding: '8px 16px' }}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div style={{
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '24px',
              position: 'sticky',
              top: '92px',
              boxShadow: 'var(--shadow-md)'
            }}>
              <h3 style={{ margin: '0 0 20px', fontSize: '20px', fontWeight: '800' }}>Order Summary</h3>

              <div style={{ display: 'grid', gap: '12px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal ({populated.items.length} items)</span>
                  <span style={{ fontWeight: '600' }}>Rs. {subtotal.toLocaleString("en-PK")}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
                  <span style={{ fontWeight: '600', color: shipping === 0 ? '#10B981' : 'inherit' }}>
                    {shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '15px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Tax (5%)</span>
                  <span style={{ fontWeight: '600' }}>Rs. {tax.toLocaleString("en-PK")}</span>
                </div>

                {total < 5000 && total > 0 && (
                  <div style={{
                    padding: '12px',
                    background: '#FFF7ED',
                    borderRadius: '8px',
                    fontSize: '13px',
                    color: '#F97316',
                    fontWeight: '500',
                    border: '1px solid #FFEDD5'
                  }}>
                    💡 Add Rs. {(5000 - total).toLocaleString("en-PK")} more for FREE delivery!
                  </div>
                )}

                <div style={{ height: '1px', background: 'var(--border)', margin: '8px 0' }}></div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px' }}>
                  <span style={{ fontWeight: '700' }}>Total</span>
                  <span style={{ fontWeight: '900', color: 'var(--daraz-primary)', fontSize: '22px' }}>
                    Rs. {grandTotal.toLocaleString("en-PK")}
                  </span>
                </div>
              </div>

              <button
                className="primaryBtn"
                onClick={handlePlaceOrder}
                disabled={placingOrder || populated.items.length === 0}
                style={{ width: '100%', height: '56px', fontSize: '16px', marginTop: '16px' }}
              >
                {placingOrder ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <span className="spinner"></span>
                    Placing Order...
                  </span>
                ) : (
                  "🎉 Place Order"
                )}
              </button>

              {/* Trust Badges */}
              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '12px', color: 'var(--text-muted)' }}>
                  WE ACCEPT
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {['💳 Card', '🏦 Bank', '📱 Wallet', '💵 COD'].map((method) => (
                    <div
                      key={method}
                      style={{
                        padding: '6px 12px',
                        background: 'var(--gray-50)',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}
                    >
                      {method}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Cart() {
  return (
    <ProtectedRoute>
      <CartInner />
    </ProtectedRoute>
  );
}
