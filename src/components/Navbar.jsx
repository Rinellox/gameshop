import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout, cart, wishlist } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <nav className={`navbar${scrolled ? " navbar--scrolled" : ""}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">⬡</span>
          <span className="navbar__logo-text">GAME<strong>VAULT</strong></span>
        </Link>

        {/* Links */}
        <div className={`navbar__links${menuOpen ? " navbar__links--open" : ""}`}>
          <Link to="/" className={`navbar__link${location.pathname === "/" ? " active" : ""}`}>Главная</Link>
          <Link to="/catalog" className={`navbar__link${location.pathname === "/catalog" ? " active" : ""}`}>Каталог</Link>
          <Link to="/news" className={`navbar__link${location.pathname === "/news" ? " active" : ""}`}>Новости</Link>
          {user && <Link to="/wishlist" className={`navbar__link${location.pathname === "/wishlist" ? " active" : ""}`}>Избранное {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}</Link>}
        </div>

        {/* Right */}
        <div className="navbar__right">
          {user ? (
            <>
              <Link to="/cart" className="navbar__icon-btn" title="Корзина">
                🛒
                {cartCount > 0 && <span className="badge badge--accent">{cartCount}</span>}
              </Link>
              <button className="navbar__avatar" onClick={() => navigate("/profile")} title={user.username}>
                {user.avatar}
              </button>
              <button className="btn btn-outline navbar__logout" onClick={logout}>Выйти</button>
            </>
          ) : (
            <Link to="/auth" className="btn btn-primary">Войти</Link>
          )}
          <button className="navbar__burger" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </nav>
  );
}
