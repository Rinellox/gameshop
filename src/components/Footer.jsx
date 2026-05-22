import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo-icon">⬡</span>
          <span className="footer__logo-text">GAME<strong>VAULT</strong></span>
          <p className="footer__tagline">Лучший магазин игр</p>
        </div>
        <div className="footer__links">
          <Link to="/">Главная</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/news">Новости</Link>
          <Link to="/auth">Войти</Link>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} GameVault. Учебный проект.</p>
      </div>
    </footer>
  );
}
