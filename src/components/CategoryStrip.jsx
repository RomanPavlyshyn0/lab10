import React from "react";
import { useProducts } from "../context/ProductsContext";

const CATEGORIES = ["All", "Power & charging", "Audio & headphones", "Cables & hubs", "Desk setup"];

export const CategoryStrip = () => {
  const { activeCategory, setActiveCategory } = useProducts();

  return (
    <section className="category-strip" id="catalog">
      <div className="category-strip__inner container">
        <h2 className="category-strip__title">Browse by category</h2>
        <div className="category-strip__chips">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={
                "chip" + (activeCategory === cat ? " chip--active" : "")
              }
              type="button"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
