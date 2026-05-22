import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import GameCard from "../components/GameCard";
import "./Wishlist.css";

export default function Wishlist() {
  const { wishlist, user } = useApp();
  const navigate = useNavigate();

  if (!user) return (
    <div className="wishlist-page">
      <div className="container wishlist-empty">
        <span>🔒</span>
        <h2>Войдите, чтобы видеть избранное</h2>
        <button className="btn btn-primary" onClick={() => navigate("/auth")}>Войти</button>
      </div>
    </div>
  );

  return (
    <div className="wishlist-page">
      <div className="container">
        <div className="wishlist-header fade-up">
          <h1 className="wishlist-title">Избранное</h1>
          <span className="wishlist-count">{wishlist.length} игр</span>
        </div>
        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <span>♡</span>
            <h2>Список пуст</h2>
            <p>Добавляйте игры в избранное, нажав на ♡ на карточке</p>
            <button className="btn btn-primary" onClick={() => navigate("/catalog")}>Перейти в каталог</button>
          </div>
        ) : (
          <div className="games-grid fade-up">
            {wishlist.map(g => <GameCard key={g.id} game={g} />)}
          </div>
        )}
      </div>
    </div>
  );
}
