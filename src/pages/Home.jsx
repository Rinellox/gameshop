import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { GAMES } from "../data/games";
import GameCard from "../components/GameCard";
import { useWeather } from "../hooks/useWeather";
import { useApp } from "../context/AppContext";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useApp();
  const { weather, loading, icon } = useWeather();

  const featured = useMemo(() => GAMES.filter(g => g.featured), []);
  const onSale = useMemo(() => GAMES.filter(g => g.sale > 0), []);
  const topRated = useMemo(() => [...GAMES].sort((a, b) => b.rating - a.rating).slice(0, 4), []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__content">
          <div className="hero__text fade-up">
            <p className="hero__eyebrow">Добро пожаловать в</p>
            <h1 className="hero__title">GAME<span>VAULT</span></h1>
            <p className="hero__sub">Лучший магазин игр. Огромный выбор, лучшие цены,<br />мгновенная доставка ключей.</p>
            <div className="hero__actions">
              <button className="btn btn-primary hero__btn" onClick={() => navigate("/catalog")}>
                Смотреть каталог →
              </button>
              {!user && (
                <button className="btn btn-outline" onClick={() => navigate("/auth")}>
                  Создать аккаунт
                </button>
              )}
            </div>
          </div>

          {/* Weather widget */}
          <div className="hero__weather fade-up">
            {loading ? (
              <div className="weather-card weather-card--loading">
                <span className="pulse">Загрузка погоды…</span>
              </div>
            ) : (
              <div className="weather-card">
                <div className="weather-card__icon">{icon(weather.code)}</div>
                <div className="weather-card__info">
                  <span className="weather-card__city">{weather.city}</span>
                  <span className="weather-card__temp">{weather.temp}°C</span>
                  <span className="weather-card__wind">💨 {weather.wind} км/ч</span>
                </div>
                <p className="weather-card__tip">
                  {weather.temp < 5
                    ? "Идеальная погода остаться дома и поиграть 🎮"
                    : weather.temp < 20
                    ? "Прохладно — отличный повод взять игру! 🕹️"
                    : "Жарко на улице — спасайся играми! ❄️"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="container">
          <div className="hero__stats">
            {[["500+", "Игр"], ["24/7", "Поддержка"], ["1M+", "Игроков"], ["99%", "Довольных"]].map(([v, l]) => (
              <div key={l} className="hero__stat">
                <span className="hero__stat-val">{v}</span>
                <span className="hero__stat-label">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section container">
        <div className="section__header">
          <h2 className="section__title">🔥 Хиты продаж</h2>
          <button className="btn btn-outline" onClick={() => navigate("/catalog")}>Все игры</button>
        </div>
        <div className="games-grid">
          {featured.map(g => <GameCard key={g.id} game={g} />)}
        </div>
      </section>

      {/* Sale */}
      <section className="section container">
        <div className="section__header">
          <h2 className="section__title">💸 Скидки</h2>
          <button className="btn btn-outline" onClick={() => navigate("/catalog?filter=sale")}>Все скидки</button>
        </div>
        <div className="games-grid">
          {onSale.map(g => <GameCard key={g.id} game={g} />)}
        </div>
      </section>

      {/* Top rated */}
      <section className="section container">
        <div className="section__header">
          <h2 className="section__title">⭐ Топ по рейтингу</h2>
        </div>
        <div className="games-grid">
          {topRated.map(g => <GameCard key={g.id} game={g} />)}
        </div>
      </section>

      {/* CTA */}
      {!user && (
        <section className="cta-section container">
          <div className="cta-card">
            <h2>Создайте аккаунт и получите скидку 10%</h2>
            <p>Только для новых пользователей. Добавляйте в избранное, следите за ценами.</p>
            <button className="btn btn-primary" onClick={() => navigate("/auth?mode=register")}>
              Зарегистрироваться бесплатно
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
