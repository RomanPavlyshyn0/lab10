import React, { useState } from "react";

export const Hero = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="hero" id="home">
      <div className="hero__inner container">
        <div className="hero__content">
          <span className="hero__eyebrow">New season drop</span>
          <h1 className="hero__title">
            Smart accessories for <span>smarter</span> everyday life.
          </h1>
          <p className="hero__subtitle">
            Power banks, headphones, docks and more — carefully picked gadgets that
            just work with your setup.
          </p>
          {showMore && (
            <p className="hero__subtitle hero__subtitle--extra">
              We test each accessory with real laptops and phones, so you do not have to
              guess which cable or charger will fit your setup.
            </p>
          )}
          <div className="hero__actions">
            <button className="btn btn--primary">Shop now</button>
            <button
              className="btn btn--ghost"
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
            >
              {showMore ? "Hide details" : "View more"}
            </button>
          </div>
          <div className="hero__meta">
            <div className="hero__badge">
              <span className="hero__badge-number">250+</span>
              <span className="hero__badge-label">Accessories in stock</span>
            </div>
            <div className="hero__badge">
              <span className="hero__badge-number">4.9</span>
              <span className="hero__badge-label">Average rating</span>
            </div>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__card">
            <div className="hero__product-image" />
            <div className="hero__product-info">
              <p className="hero__product-name">MagSafe Power Bank</p>
              <p className="hero__product-tag">Fast charging • 20 000 mAh</p>
              <p className="hero__product-price">$59.00</p>
            </div>
          </div>
          <div className="hero__pill hero__pill--top">Free shipping from $50</div>
          <div className="hero__pill hero__pill--bottom">2-year warranty</div>
        </div>
      </div>
    </section>
  );
};
