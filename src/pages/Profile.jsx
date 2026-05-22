import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./Profile.css";

export default function Profile() {
  const { user, logout, cart, wishlist, cartTotal } = useApp();
  const navigate = useNavigate();

  if (!user) {
    navigate("/auth");
    return null;
  }

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-hero fade-up">
          <div className="profile-avatar">{user.avatar}</div>
          <div className="profile-info">
            <h1 className="profile-name">{user.username}</h1>
            <p className="profile-sub">Участник GameVault</p>
          </div>
        </div>

        <div className="profile-stats fade-up">
          {[
            ["🛒", "В корзине", cart.reduce((s, i) => s + i.qty, 0) + " игр"],
            ["♥", "Избранное", wishlist.length + " игр"],
            ["💰", "Сумма корзины", cartTotal.toLocaleString("ru") + " ₽"],
          ].map(([icon, label, val]) => (
            <div key={label} className="profile-stat">
              <span className="profile-stat__icon">{icon}</span>
              <div>
                <div className="profile-stat__val">{val}</div>
                <div className="profile-stat__label">{label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="profile-actions fade-up">
          <button className="btn btn-outline profile-action" onClick={() => navigate("/cart")}>Перейти в корзину →</button>
          <button className="btn btn-outline profile-action" onClick={() => navigate("/wishlist")}>Перейти в избранное →</button>
          <button className="btn btn-outline profile-action" onClick={() => navigate("/catalog")}>Смотреть каталог →</button>
        </div>

        <button className="btn btn-outline profile-logout fade-up" onClick={() => { logout(); navigate("/"); }}>
          Выйти из аккаунта
        </button>
      </div>
    </div>
  );
}
