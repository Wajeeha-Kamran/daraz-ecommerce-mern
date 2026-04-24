import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { CartContext } from "../contexts/CartContext";
import { ToastContext } from "../contexts/ToastContext";

export default function Navbar() {
  const auth = useContext(AuthContext);
  const cartCtx = useContext(CartContext);
  const toast = useContext(ToastContext);
  const navigate = useNavigate();

  const [q, setQ] = useState("");
  const [count, setCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setCount((cartCtx.cart?.items || []).reduce((s, i) => s + (i.qty || 0), 0));
  }, [cartCtx.cart]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  async function onSearch(e) {
    e.preventDefault();
    if (!q.trim()) {
      toast.warning("Please enter something to search");
      return;
    }
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navInner">
          <Link className="brand" to="/">
            <img
              src="/brand/daraz_logo.png"
              alt="Daraz"
              className="logo"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <div style={{
              display: 'none',
              fontSize: '28px',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #F85606 0%, #FF6B1A 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Daraz
            </div>
          </Link>

          <form className="searchBar" onSubmit={onSearch}>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, categories..."
            />
            <button type="submit">🔍</button>
          </form>

          <nav className="navActions">
            <Link className="linkBtn" to="/">
              🏠 Home
            </Link>
            <Link className="linkBtn" to="/about">
              ℹ️ About
            </Link>
            <Link className="linkBtn" to="/contact">
              📞 Contact
            </Link>

            {auth.isLoggedIn ? (
              <>
                <Link className="linkBtn outline" to="/profile">
                  {auth.user?.name || "Profile"}
                </Link>
                {auth.user?.role === "admin" && (
                  <button className="linkBtn" onClick={() => navigate("/admin")}>
                    ⚙️ Admin
                  </button>
                )}
                <button className="linkBtn outline" onClick={auth.logout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="linkBtn" to="/login">
                  Login
                </Link>
                <Link className="linkBtn outline" to="/signup">
                  Sign up
                </Link>
              </>
            )}

            <Link className="cartBtn" to="/cart">
              🛒
              {count > 0 && <span className="badge">{count}</span>}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
