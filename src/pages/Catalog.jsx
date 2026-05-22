import React, { useState, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { GAMES, GENRES, PLATFORMS } from "../data/games";
import GameCard from "../components/GameCard";
import "./Catalog.css";

const SORT_OPTIONS = [
  { value: "popular", label: "По популярности" },
  { value: "price_asc", label: "Цена: по возрастанию" },
  { value: "price_desc", label: "Цена: по убыванию" },
  { value: "rating", label: "По рейтингу" },
];

export default function Catalog() {
  const [searchParams] = useSearchParams();
  const initFilter = searchParams.get("filter");

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("Все");
  const [platform, setPlatform] = useState("Все");
  const [sort, setSort] = useState("popular");
  const [onlySale, setOnlySale] = useState(initFilter === "sale");
  const [priceMax, setPriceMax] = useState(5000);

  const filtered = useMemo(() => {
    let list = [...GAMES];

    // search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(g =>
        g.title.toLowerCase().includes(q) ||
        g.developer.toLowerCase().includes(q) ||
        g.genre.toLowerCase().includes(q)
      );
    }
    // genre
    if (genre !== "Все") list = list.filter(g => g.genre === genre);
    // platform
    if (platform !== "Все") list = list.filter(g => g.platform.includes(platform));
    // sale
    if (onlySale) list = list.filter(g => g.sale > 0);
    // price
    list = list.filter(g => {
      const p = g.sale ? Math.round(g.price * (1 - g.sale / 100)) : g.price;
      return p <= priceMax;
    });
    // sort
    if (sort === "price_asc") list.sort((a, b) => (a.sale ? Math.round(a.price*(1-a.sale/100)) : a.price) - (b.sale ? Math.round(b.price*(1-b.sale/100)) : b.price));
    else if (sort === "price_desc") list.sort((a, b) => (b.sale ? Math.round(b.price*(1-b.sale/100)) : b.price) - (a.sale ? Math.round(a.price*(1-a.sale/100)) : a.price));
    else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => b.reviews - a.reviews);

    return list;
  }, [search, genre, platform, sort, onlySale, priceMax]);

  const reset = useCallback(() => {
    setSearch(""); setGenre("Все"); setPlatform("Все");
    setSort("popular"); setOnlySale(false); setPriceMax(5000);
  }, []);

  return (
    <div className="catalog-page">
      <div className="container">
        <div className="catalog-header fade-up">
          <h1 className="catalog-title">Каталог игр</h1>
          <span className="catalog-count">{filtered.length} игр</span>
        </div>

        <div className="catalog-layout">
          {/* Sidebar */}
          <aside className="catalog-sidebar fade-up">
            <div className="sidebar-section">
              <label className="sidebar-label">Поиск</label>
              <div className="search-box">
                <span className="search-box__icon">🔍</span>
                <input
                  type="text"
                  placeholder="Название, разработчик…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="search-box__input"
                />
                {search && <button className="search-box__clear" onClick={() => setSearch("")}>✕</button>}
              </div>
            </div>

            <div className="sidebar-section">
              <label className="sidebar-label">Жанр</label>
              <div className="filter-pills">
                {GENRES.map(g => (
                  <button key={g} className={`filter-pill${genre === g ? " active" : ""}`} onClick={() => setGenre(g)}>{g}</button>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <label className="sidebar-label">Платформа</label>
              <div className="filter-pills">
                {PLATFORMS.map(p => (
                  <button key={p} className={`filter-pill${platform === p ? " active" : ""}`} onClick={() => setPlatform(p)}>{p}</button>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <label className="sidebar-label">Макс. цена: <strong>{priceMax} ₽</strong></label>
              <input
                type="range"
                min={100} max={5000} step={100}
                value={priceMax}
                onChange={e => setPriceMax(+e.target.value)}
                className="price-slider"
              />
            </div>

            <div className="sidebar-section">
              <label className="filter-checkbox">
                <input type="checkbox" checked={onlySale} onChange={e => setOnlySale(e.target.checked)} />
                <span>Только со скидкой</span>
              </label>
            </div>

            <button className="btn btn-outline catalog-reset" onClick={reset}>Сбросить фильтры</button>
          </aside>

          {/* Main */}
          <div className="catalog-main">
            <div className="catalog-toolbar">
              <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {filtered.length === 0 ? (
              <div className="catalog-empty">
                <span>😔</span>
                <p>Ничего не найдено. Попробуйте изменить фильтры.</p>
                <button className="btn btn-outline" onClick={reset}>Сбросить</button>
              </div>
            ) : (
              <div className="games-grid">
                {filtered.map(g => <GameCard key={g.id} game={g} />)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
