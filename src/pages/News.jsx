import React, { useState, useEffect } from "react";
import "./News.css";

// Используем NewsData.io free API или fallback на статичные новости
const FALLBACK_NEWS = [
  { id: 1, title: "Baldur's Gate 3 получил масштабный патч с новым контентом", date: "2024-12-15", category: "Патч", desc: "Larian Studios выпустила обновление 7.0 с новой концовкой, модами Steam Workshop и улучшенным мультиплеером.", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg" },
  { id: 2, title: "Cyberpunk 2077: DLC Phantom Liberty бьёт рекорды продаж", date: "2024-12-10", category: "Новость", desc: "Дополнение Phantom Liberty стало самым успешным DLC в истории CD Projekt Red с 5 млн проданных копий за месяц.", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg" },
  { id: 3, title: "Elden Ring: новый трейлер DLC Shadow of the Erdtree", date: "2024-12-05", category: "Анонс", desc: "FromSoftware показала новый трейлер дополнения, которое станет крупнейшим в истории студии по объёму контента.", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg" },
  { id: 4, title: "The Game Awards 2024: Baldur's Gate 3 получила 6 наград", date: "2024-12-01", category: "Награды", desc: "Игра года, лучшая история, лучшее исполнение ролей — Baldur's Gate 3 стала триумфатором крупнейшей игровой премии.", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg" },
  { id: 5, title: "Hades II вошла в ранний доступ Steam", date: "2024-11-28", category: "Релиз", desc: "Продолжение культового рогалика от Supergiant Games уже доступно в раннем доступе. Разработчики обещают 40+ часов контента.", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg" },
  { id: 6, title: "Valve анонсировала новые функции Steam Deck", date: "2024-11-20", category: "Железо", desc: "Обновление прошивки добавляет поддержку HDR, улучшенное управление энергопотреблением и новый интерфейс игровой библиотеки.", img: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg" },
];

const CATEGORIES = ["Все", "Патч", "Новость", "Анонс", "Награды", "Релиз", "Железо"];

export default function News() {
  const [news] = useState(FALLBACK_NEWS);
  const [category, setCategory] = useState("Все");
  const [search, setSearch] = useState("");

  const filtered = news.filter(n => {
    const matchCat = category === "Все" || n.category === category;
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) || n.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="news-page">
      <div className="container">
        <div className="news-header fade-up">
          <h1 className="news-title">Новости</h1>
          <p className="news-sub">Последние события игровой индустрии</p>
        </div>

        {/* Filters */}
        <div className="news-controls fade-up">
          <div className="news-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Поиск новостей…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="news-cats">
            {CATEGORIES.map(c => (
              <button key={c} className={`filter-pill${category === c ? " active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
        </div>

        {/* Featured */}
        {filtered.length > 0 && category === "Все" && !search && (
          <div className="news-featured fade-up" onClick={() => {}}>
            <div className="news-featured__img-wrap">
              <img src={filtered[0].img} alt={filtered[0].title} />
              <span className="news-badge">{filtered[0].category}</span>
            </div>
            <div className="news-featured__body">
              <span className="news-date">{new Date(filtered[0].date).toLocaleDateString("ru-RU", { year:"numeric", month:"long", day:"numeric" })}</span>
              <h2 className="news-featured__title">{filtered[0].title}</h2>
              <p className="news-featured__desc">{filtered[0].desc}</p>
              <span className="btn btn-primary" style={{ alignSelf: "flex-start" }}>Читать</span>
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="news-grid">
          {(category === "Все" && !search ? filtered.slice(1) : filtered).map(n => (
            <div key={n.id} className="news-card fade-up">
              <div className="news-card__img-wrap">
                <img src={n.img} alt={n.title} />
                <span className="news-badge">{n.category}</span>
              </div>
              <div className="news-card__body">
                <span className="news-date">{new Date(n.date).toLocaleDateString("ru-RU", { month:"short", day:"numeric" })}</span>
                <h3 className="news-card__title">{n.title}</h3>
                <p className="news-card__desc">{n.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="news-empty">
            <span>📰</span>
            <p>Новостей не найдено</p>
          </div>
        )}
      </div>
    </div>
  );
}
