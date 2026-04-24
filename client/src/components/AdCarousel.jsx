import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AdCarousel({ ads }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    console.log('AdCarousel received ads:', ads);
    if (!ads || ads.length === 0) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % ads.length);
    }, 5000); // Auto-advance every 5 seconds

    return () => clearInterval(timer);
  }, [ads]);

  if (!ads || ads.length === 0) {
    return (
      <div className="carousel" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--gray-100)',
        color: 'var(--text-muted)',
        fontSize: '16px',
        fontWeight: '600'
      }}>
        📢 Loading advertisements...
      </div>
    );
  }

  console.log('Current ad:', ads[current]);

  const handleDotClick = (index) => {
    setCurrent(index);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + ads.length) % ads.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % ads.length);
  };

  return (
    <div className="carousel">
      <Link to={`/ad/${ads[current]._id}`}>
        <div className="carouselSlide">
          <img src={`/ads/${ads[current].imageKey}`} alt={ads[current].title} />
        </div>
      </Link>

      {/* Navigation Arrows */}
      {ads.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.preventDefault();
              handlePrev();
            }}
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255, 255, 255, 0.9)',
              color: 'var(--daraz-primary)',
              fontSize: '20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-lg)',
              transition: 'var(--transition)',
              zIndex: 10
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'white'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)'}
          >
            ‹
          </button>

          <button
            onClick={(e) => {
              e.preventDefault();
              handleNext();
            }}
            style={{
              position: 'absolute',
              right: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(255, 255, 255, 0.9)',
              color: 'var(--daraz-primary)',
              fontSize: '20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-lg)',
              transition: 'var(--transition)',
              zIndex: 10
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'white'}
            onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)'}
          >
            ›
          </button>
        </>
      )}

      {/* Dots Navigation */}
      {ads.length > 1 && (
        <div className="dots">
          {ads.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === current ? "active" : ""}`}
              onClick={() => handleDotClick(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
