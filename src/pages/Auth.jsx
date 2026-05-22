import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./Auth.css";

export default function Auth() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState(searchParams.get("mode") === "register" ? "register" : "login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, register, user } = useApp();
  const navigate = useNavigate();

  useEffect(() => { if (user) navigate("/"); }, [user, navigate]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) return setError("Заполните все поля");
    if (mode === "register" && password !== confirm) return setError("Пароли не совпадают");
    if (password.length < 4) return setError("Пароль минимум 4 символа");
    setLoading(true);
    await new Promise(r => setTimeout(r, 400)); // имитация запроса
    const res = mode === "login" ? login(username, password) : register(username, password);
    if (!res.ok) setError(res.msg);
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card fade-up">
        <div className="auth-logo">
          <span className="auth-logo-icon">⬡</span>
          <span className="auth-logo-text">GAME<strong>VAULT</strong></span>
        </div>

        <div className="auth-tabs">
          <button className={`auth-tab${mode === "login" ? " active" : ""}`} onClick={() => { setMode("login"); setError(""); }}>Войти</button>
          <button className={`auth-tab${mode === "register" ? " active" : ""}`} onClick={() => { setMode("register"); setError(""); }}>Регистрация</button>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <div className="auth-field">
            <label>Имя пользователя</label>
            <input
              type="text"
              placeholder="gameplayer123"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoFocus
            />
          </div>
          <div className="auth-field">
            <label>Пароль</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          {mode === "register" && (
            <div className="auth-field">
              <label>Повторите пароль</label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
              />
            </div>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? "Загрузка…" : mode === "login" ? "Войти" : "Создать аккаунт"}
          </button>
        </form>

        {mode === "login" && (
          <p className="auth-hint">
            Тестовый аккаунт: <strong>demo</strong> / <strong>demo</strong>
            <br />
            <button className="auth-hint-btn" onClick={() => { setUsername("demo"); setPassword("demo"); }}>
              Подставить →
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
