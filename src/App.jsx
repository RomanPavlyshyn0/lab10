import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CategoryStrip } from "./components/CategoryStrip";
import { HighlightGrid } from "./components/HighlightGrid";
import { Footer } from "./components/Footer";
import { Catalog } from "./components/Catalog";
import { ItemPage } from "./components/ItemPage";
import { CartPage } from "./components/CartPage";
import { ProductsProvider } from "./context/ProductsContext";

const Placeholder = ({ label }) => (
  <section className="section container">
    <h1 style={{ marginBottom: "12px" }}>{label}</h1>
    <p style={{ color: "var(--text-muted)" }}>
      This page will be implemented in the next labs. For now it is just a placeholder.
    </p>
  </section>
);

export default function App() {
  return (
    <Router>
      <ProductsProvider>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <CategoryStrip />
                    <Catalog />
                    <HighlightGrid />
                  </>
                }
              />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/item/:id" element={<ItemPage />} />
              <Route path="/about" element={<Placeholder label="About GadgetHub" />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ProductsProvider>
    </Router>
  );
}
