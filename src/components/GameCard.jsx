import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./GameCard.css";

export default function GameCard({ game }) {
  const { addToCart, toggleWish, isWished, user } = useApp();
  const navigate = useNavigate();
  const wished = isWished(game.id);
  const finalPrice = game.sale ? Math.round(game.price * (1 - game.sale / 100)) : game.price;

  return (
    <div className="game-card fade-up" onClick={() => navigate(`/game/${game.id}`)}>
      {/* Thumbnail */}
      <div className="game-card__img-wrap">
        <img src={game.image} alt={game.title} className="game-card__img" loading="lazy" />
        {game.sale > 0 && <span className="game-card__badge game-card__badge--sale">-{game.sale}%</span>}
        {game.featured && <span className="game-card__badge game-card__badge--hot">🔥 Хит</span>}
        <button
          className={`game-card__wish${wished ? " game-card__wish--active" : ""}`}
          onClick={e => { e.stopPropagation(); if (!user) navigate("/auth"); else toggleWish(game); }}
          title={wished ? "Убрать из избранного" : "В избранное"}
        >
          {wished ? "♥" : "♡"}
        </button>
      </div>

      {/* Info */}
      <div className="game-card__body">
        <div className="game-card__meta">
          <span className="tag" style={{ background: genreColor(game.genre) + "22", color: genreColor(game.genre) }}>
            {game.genre}
          </span>
          <span className="game-card__rating">★ {game.rating}</span>
        </div>
        <h3 className="game-card__title">{game.title}</h3>
        <p className="game-card__dev">{game.developer}</p>

        <div className="game-card__footer">
          <div className="game-card__price">
            {game.sale > 0 && <span className="game-card__price-old">{game.price} ₽</span>}
            <span className="game-card__price-main">{finalPrice} ₽</span>
          </div>
          <button
            className="btn btn-primary game-card__cart"
            onClick={e => { e.stopPropagation(); if (!user) navigate("/auth"); else addToCart(game); }}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}

function genreColor(genre) {
  const map = { RPG: "#7c3aed", Action: "#ef4444", Adventure: "#f59e0b", Indie: "#22c55e", Horror: "#ec4899" };
  return map[genre] || "#7c3aed";
}
