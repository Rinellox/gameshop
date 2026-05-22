import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import "./Cart.css";

export default function Cart() {
  const { cart, removeFromCart, clearCart, cartTotal, addToCart, user } = useApp();
  const navigate = useNavigate();

  if (!user) return (
    <div className="cart-page">
      <div className="container cart-empty">
        <span>🔒</span>
        <h2>Войдите, чтобы видеть корзину</h2>
        <button className="btn btn-primary" onClick={() => navigate("/auth")}>Войти</button>
      </div>
    </div>
  );

  if (cart.length === 0) return (
    <div className="cart-page">
      <div className="container cart-empty">
        <span>🛒</span>
        <h2>Корзина пуста</h2>
        <p>Добавьте игры из каталога</p>
        <button className="btn btn-primary" onClick={() => navigate("/catalog")}>Перейти в каталог</button>
      </div>
    </div>
  );

  const handleCheckout = () => {
    alert("✅ Заказ оформлен! Ключи отправлены на почту. Приятной игры!");
    clearCart();
    navigate("/");
  };

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header fade-up">
          <h1 className="cart-title">Корзина</h1>
          <button className="btn btn-outline cart-clear" onClick={clearCart}>Очистить</button>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items fade-up">
            {cart.map(item => {
              const price = item.sale ? Math.round(item.price * (1 - item.sale / 100)) : item.price;
              return (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item__img"
                    onClick={() => navigate(`/game/${item.id}`)}
                    style={{ cursor: "pointer" }}
                  />
                  <div className="cart-item__info">
                    <h3 className="cart-item__title" onClick={() => navigate(`/game/${item.id}`)}>{item.title}</h3>
                    <span className="cart-item__genre">{item.genre} · {item.developer}</span>
                    <div className="cart-item__price">
                      {item.sale > 0 && <span className="cart-item__old">{item.price} ₽</span>}
                      <span className="cart-item__main">{price} ₽</span>
                    </div>
                  </div>
                  <div className="cart-item__qty">
                    <button onClick={() => {
                      if (item.qty === 1) removeFromCart(item.id);
                      else addToCart({ ...item, qty: -2 }); // handled in context via regular addToCart
                    }}>−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => addToCart(item)}>+</button>
                  </div>
                  <div className="cart-item__total">{(price * item.qty).toLocaleString("ru")} ₽</div>
                  <button className="cart-item__remove" onClick={() => removeFromCart(item.id)} title="Удалить">✕</button>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="cart-summary fade-up">
            <h2 className="cart-summary__title">Итог</h2>
            <div className="cart-summary__rows">
              <div className="cart-summary__row">
                <span>Товаров</span>
                <span>{cart.reduce((s, i) => s + i.qty, 0)} шт.</span>
              </div>
              <div className="cart-summary__row">
                <span>Без скидок</span>
                <span>{cart.reduce((s, i) => s + i.price * i.qty, 0).toLocaleString("ru")} ₽</span>
              </div>
              <div className="cart-summary__row cart-summary__row--discount">
                <span>Скидка</span>
                <span>−{(cart.reduce((s, i) => s + i.price * i.qty, 0) - cartTotal).toLocaleString("ru")} ₽</span>
              </div>
              <div className="cart-summary__row cart-summary__row--total">
                <span>Итого</span>
                <span>{cartTotal.toLocaleString("ru")} ₽</span>
              </div>
            </div>
            <button className="btn btn-primary cart-checkout" onClick={handleCheckout}>
              Оформить заказ
            </button>
            <button className="btn btn-outline cart-continue" onClick={() => navigate("/catalog")}>
              Продолжить покупки
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
