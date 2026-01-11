import React, { useMemo } from "react";
import { useProducts } from "../context/ProductsContext";
import { ProductCard } from "./ProductCard";
import { SearchBar } from "./SearchBar";

export const Catalog = () => {
  const { products, activeCategory, searchQuery } = useProducts();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  return (
    <section className="section container">
      <header className="section__header">
        <h1 className="section__title">Catalog</h1>
        <p className="section__subtitle">
          All our favorite gadgets, hand-picked to upgrade your daily workflow.
        </p>
      </header>

      <SearchBar />

      {filteredProducts.length === 0 ? (
        <p style={{ marginTop: "16px", color: "var(--text-muted)" }}>
          No accessories found. Try to change category or search text.
        </p>
      ) : (
        <div className="catalog-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};
