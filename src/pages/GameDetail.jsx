import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GAMES } from "../data/games";
import { useApp } from "../context/AppContext";
import GameCard from "../components/GameCard";
import "./GameDetail.css";

export default function GameDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWish, isWished, user } = useApp();
  const game = GAMES.find(g => g.id === Number(id));

  if (!game) return (
    <div className="gd-notfound">
      <h2>Игра не найдена</h2>
      <button className="btn btn-outline" onClick={() => navigate("/catalog")}>← Каталог</button>
    </div>
  );

  const finalPrice = game.sale ? Math.round(game.price * (1 - game.sale / 100)) : game.price;
  const wished = isWished(game.id);
  const similar = GAMES.filter(g => g.genre === game.genre && g.id !== game.id).slice(0, 4);

  return (
    <div className="gd-page">
      <div className="container">
        <button className="gd-back btn btn-outline" onClick={() => navigate(-1)}>← Назад</button>

        <div className="gd-hero">
          <div className="gd-img-wrap">
            <img src={game.image} alt={game.title} className="gd-img" />
            {game.sale > 0 && <span className="gd-sale-badge">-{game.sale}%</span>}
          </div>

          <div className="gd-info fade-up">
            <div className="gd-meta">
              <span className="tag" style={{ background: "#7c3aed22", color: "#a855f7" }}>{game.genre}</span>
              <span className="gd-platform">{game.platform.join(" · ")}</span>
            </div>
            <h1 className="gd-title">{game.title}</h1>
            <p className="gd-developer">от <strong>{game.developer}</strong> · {game.release}</p>

            <div className="gd-rating">
              <span className="gd-stars">{"★".repeat(Math.round(game.rating))}{"☆".repeat(5 - Math.round(game.rating))}</span>
              <span className="gd-rating-num">{game.rating}</span>
              <span className="gd-reviews">{game.reviews.toLocaleString("ru")} отзывов</span>
            </div>

            <p className="gd-desc">{game.description}</p>

            <div className="gd-price">
              {game.sale > 0 && <span className="gd-price-old">{game.price} ₽</span>}
              <span className="gd-price-main">{finalPrice} ₽</span>
              {game.sale > 0 && <span className="gd-economy">Экономия: {game.price - finalPrice} ₽</span>}
            </div>

            <div className="gd-actions">
              <button
                className="btn btn-primary gd-buy"
                onClick={() => { if (!user) navigate("/auth"); else { addToCart(game); navigate("/cart"); } }}
              >
                Купить сейчас
              </button>
              <button
                className="btn btn-outline gd-cart"
                onClick={() => { if (!user) navigate("/auth"); else addToCart(game); }}
              >
                В корзину
              </button>
              <button
                className={`gd-wish-btn${wished ? " active" : ""}`}
                onClick={() => { if (!user) navigate("/auth"); else toggleWish(game); }}
                title={wished ? "Убрать из избранного" : "В избранное"}
              >
                {wished ? "♥" : "♡"}
              </button>
            </div>
          </div>
        </div>

        {/* Similar */}
        {similar.length > 0 && (
          <div className="gd-similar">
            <h2 className="gd-similar-title">Похожие игры</h2>
            <div className="games-grid">
              {similar.map(g => <GameCard key={g.id} game={g} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
