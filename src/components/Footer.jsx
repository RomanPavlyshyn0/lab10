import React from "react";

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__col">
          <div className="logo logo--small">GadgetHub</div>
          <p className="footer__text">
            Your one-stop shop for smart accessories, chargers and everyday tech.
          </p>
        </div>
        <div className="footer__col">
          <p className="footer__title">Support</p>
          <a href="#help" className="footer__link">
            Help center
          </a>
          <a href="#shipping" className="footer__link">
            Shipping &amp; returns
          </a>
          <a href="#terms" className="footer__link">
            Terms &amp; privacy
          </a>
        </div>
        <div className="footer__col">
          <p className="footer__title">Contact</p>
          <p className="footer__text">support@gadgethub.shop</p>
          <p className="footer__text">+380 (00) 000 00 00</p>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© {year} GadgetHub. All rights reserved.</span>
      </div>
    </footer>
  );
};
