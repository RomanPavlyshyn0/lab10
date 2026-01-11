import React from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

export const Header = () => {
  const cart = useSelector((state) => state.cart);
  const cartCount = cart.reduce((s, p) => s + (p.qty || 0), 0);
  const location = useLocation();
  const isActive = (path) =>
    location.pathname === path ? "nav__link nav__link--active" : "nav__link";

  return (
    <header className="header">
      <div className="header__inner container">
        <div className="logo">GadgetHub</div>
        <nav className="nav">
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
          <Link to="/catalog" className={isActive("/catalog")}>
            Catalog
          </Link>
          <Link to="/about" className={isActive("/about")}>
            About
          </Link>
          <Link to="/cart" className={isActive("/cart")}>
            Cart{cartCount > 0 ? ` (${cartCount})` : ""}
          </Link>
        </nav>
        <button className="header__cta">Sign in</button>
      </div>
    </header>
  );
};
