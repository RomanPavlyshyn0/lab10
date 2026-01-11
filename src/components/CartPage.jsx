import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { decreaseQty, increaseQty, removeFromCart, clearCart } from "../redux/actions";

export const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  const totals = useMemo(() => {
    const items = cart.reduce((s, p) => s + p.qty, 0);
    const price = cart.reduce((s, p) => s + Number(p.price) * p.qty, 0);
    return { items, price };
  }, [cart]);

  if (cart.length === 0) {
    return (
      <section className="section container">
        <nav className="breadcrumbs">
          <Link to="/" className="breadcrumbs__link">Home</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Cart</span>
        </nav>

        <h1 className="section__title" style={{ marginTop: 12 }}>Your cart</h1>
        <p style={{ color: "var(--text-muted)", marginTop: 10 }}>
          Your cart is empty. Go back to catalog and add something.
        </p>
        <Link to="/catalog" className="btn btn--primary" style={{ marginTop: 14 }}>
          Go to catalog
        </Link>
      </section>
    );
  }

  return (
    <section className="section container">
      <nav className="breadcrumbs">
        <Link to="/" className="breadcrumbs__link">Home</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">Cart</span>
      </nav>

      <header className="section__header" style={{ marginTop: 6 }}>
        <h1 className="section__title">Your cart</h1>
        <p className="section__subtitle">
          Items: <b>{totals.items}</b> • Total: <b>${totals.price}.00</b>
        </p>
      </header>

      <div className="cart-actions">
        <button className="btn btn--ghost" type="button" onClick={() => dispatch(clearCart())}>
          Clear cart
        </button>
        <Link to="/catalog" className="btn btn--primary">
          Continue shopping
        </Link>
      </div>

      <div className="cart-list">
        {cart.map((p) => (
          <article key={p.id} className="cart-item">
            <div className="cart-item__thumb" />
            <div className="cart-item__info">
              <h3 className="cart-item__title">{p.name}</h3>
              <p className="cart-item__meta">{p.category}</p>
              <p className="cart-item__price">${p.price}.00</p>
            </div>

            <div className="cart-item__qty">
              <button
                className="btn btn--ghost cart-item__btn"
                type="button"
                onClick={() => dispatch(decreaseQty(p.id))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="cart-item__count">{p.qty}</span>
              <button
                className="btn btn--ghost cart-item__btn"
                type="button"
                onClick={() => dispatch(increaseQty(p.id))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <div className="cart-item__subtotal">
              <span className="cart-item__subtotal-label">Subtotal</span>
              <span className="cart-item__subtotal-value">
                ${Number(p.price) * p.qty}.00
              </span>
            </div>

            <button
              className="btn btn--ghost cart-item__remove"
              type="button"
              onClick={() => dispatch(removeFromCart(p.id))}
            >
              Remove
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
