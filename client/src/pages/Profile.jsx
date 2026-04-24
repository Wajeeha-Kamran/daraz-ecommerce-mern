import React, { useContext, useEffect, useState } from "react";
import ProtectedRoute from "../components/ProtectedRoute";
import { AuthContext } from "../contexts/AuthContext";
import api from "../services/api";

function ProfileInner() {
  const auth = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/api/orders");
        setOrders(data);
      } catch (error) {
        console.error("Error loading orders:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <div className="container" style={{ padding: '40px 0' }}>
        <div className="skeleton" style={{ height: '150px', marginBottom: '20px', borderRadius: '16px' }}></div>
        <div className="profileGrid">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '100px', borderRadius: '16px' }}></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      {/* Profile Header */}
      <div className="profileHeader">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            fontWeight: '900'
          }}>
            {auth.user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 style={{ margin: '0 0 8px', fontSize: '32px', fontWeight: '900' }}>
              {auth.user?.name}
            </h1>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '16px' }}>
              Welcome back to your dashboard!
            </p>
          </div>
        </div>
      </div>

      {/* Profile Info Cards */}
      <div className="profileGrid">
        <div className="profileCard">
          <div className="label">📧 Email Address</div>
          <div className="value">{auth.user?.email}</div>
        </div>

        <div className="profileCard">
          <div className="label">👤 Account Type</div>
          <div className="value" style={{ textTransform: 'capitalize' }}>
            {auth.user?.role}
          </div>
        </div>

        <div className="profileCard">
          <div className="label">📦 Total Orders</div>
          <div className="value" style={{ color: 'var(--daraz-primary)' }}>
            {orders.length}
          </div>
        </div>
      </div>

      {/* Order History */}
      <div style={{ marginTop: '32px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px' }}>
          📋 Order History
        </h2>

        {orders.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            background: 'white',
            borderRadius: '16px',
            border: '1px solid var(--border)'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>📦</div>
            <h3 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: '700' }}>
              No orders yet
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Start shopping to see your orders here
            </p>
            <a href="/" className="primaryBtn" style={{ display: 'inline-block', padding: '12px 24px', textDecoration: 'none' }}>
              Start Shopping
            </a>
          </div>
        ) : (
          <div>
            {orders.map((o) => (
              <div className="orderCard" key={o._id}>
                <div className="orderHeader">
                  <div>
                    <span className={`orderStatus ${o.status.toLowerCase()}`}>
                      {o.status}
                    </span>
                  </div>
                  <div style={{ fontWeight: '900', fontSize: '20px', color: 'var(--daraz-primary)' }}>
                    Rs. {o.totalPKR?.toLocaleString("en-PK")}
                  </div>
                </div>

                <div style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '12px' }}>
                  🗓️ {new Date(o.createdAt).toLocaleString('en-PK', {
                    dateStyle: 'medium',
                    timeStyle: 'short'
                  })}
                </div>

                <div style={{
                  background: 'var(--gray-50)',
                  padding: '12px',
                  borderRadius: '8px',
                  marginTop: '12px'
                }}>
                  <div style={{ fontWeight: '600', marginBottom: '8px', fontSize: '14px' }}>
                    Items ({o.items?.length || 0}):
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '20px' }}>
                    {o.items?.map((i, idx) => (
                      <li key={idx} style={{ marginBottom: '4px', fontSize: '14px' }}>
                        {i.title} <span style={{ color: 'var(--text-muted)' }}>× {i.qty}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Profile() {
  return (
    <ProtectedRoute>
      <ProfileInner />
    </ProtectedRoute>
  );
}
