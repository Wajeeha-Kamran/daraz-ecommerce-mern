import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function AdDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      console.log('AdDetail - Loading ad with ID:', id);
      setLoading(true);
      try {
        const { data } = await api.get(`/api/banners/${id}`);
        console.log('AdDetail - Successfully loaded ad:', data);
        setAd(data);
      } catch (error) {
        console.error("AdDetail - Error loading ad:", error);
        console.error("AdDetail - Error response:", error.response);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <div className="skeleton" style={{ height: '400px', borderRadius: '16px', marginBottom: '20px' }}></div>
        <div className="skeleton" style={{ height: '40px', borderRadius: '8px', maxWidth: '300px', margin: '0 auto' }}></div>
      </div>
    );
  }

  if (!ad) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2>Ad not found</h2>
        <Link to="/" className="primaryBtn" style={{ display: 'inline-block', marginTop: '20px', padding: '12px 24px' }}>
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 0' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '20px', fontSize: '14px', color: 'var(--text-muted)' }}>
        <Link to="/" style={{ color: 'var(--daraz-primary)' }}>Home</Link>
        <span> / </span>
        <span>{ad.title}</span>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border)'
      }}>
        {/* Ad Image */}
        <div style={{
          width: '100%',
          maxHeight: '600px',
          overflow: 'hidden',
          background: 'var(--gray-100)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img
            src={`/ads/${ad.imageKey}`}
            alt={ad.title}
            style={{
              width: '100%',
              height: 'auto',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Ad Info */}
        <div style={{ padding: '32px' }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '900',
            marginBottom: '24px',
            color: 'var(--text)'
          }}>
            {ad.title}
          </h1>

          {/* Related Categories */}
          {ad.relatedCategorySlugs && ad.relatedCategorySlugs.length > 0 && (
            <div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '700',
                marginBottom: '16px',
                color: 'var(--text-muted)'
              }}>
                🏷️ Related Categories
              </h3>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px'
              }}>
                {ad.relatedCategorySlugs.map((slug) => (
                  <button
                    key={slug}
                    onClick={() => navigate(`/category/${slug}`)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '20px',
                      border: '2px solid var(--daraz-primary)',
                      background: 'transparent',
                      color: 'var(--daraz-primary)',
                      fontWeight: '600',
                      fontSize: '14px',
                      cursor: 'pointer',
                      transition: 'var(--transition)',
                      textTransform: 'capitalize'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = 'var(--daraz-primary)';
                      e.target.style.color = 'white';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = 'var(--daraz-primary)';
                    }}
                  >
                    {slug.replaceAll('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA Button */}
          <div style={{ marginTop: '32px' }}>
            <Link
              to="/"
              className="primaryBtn"
              style={{
                display: 'inline-block',
                padding: '16px 32px',
                fontSize: '16px',
                textDecoration: 'none'
              }}
            >
              🛍️ Shop Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
