import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchProducts } from "../api/productsApi";

// Fallback products (in case backend is offline). Also useful for quick UI testing.
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: "MagSafe Power Bank",
    price: 59,
    category: "Power & charging",
    description:
      "Compact magnetic power bank with 20 000 mAh capacity and fast charging for phones and small laptops."
  },
  {
    id: 2,
    name: "USB-C GaN Charger 65W",
    price: 39,
    category: "Power & charging",
    description:
      "Small GaN wall charger with two USB-C ports and one USB-A port. Charges laptops and phones fast."
  },
  {
    id: 3,
    name: "Noise-canceling Earbuds",
    price: 89,
    category: "Audio & headphones",
    description:
      "Wireless earbuds with active noise canceling and transparency mode. Includes charging case."
  },
  {
    id: 4,
    name: "USB-C Hub 8-in-1",
    price: 49,
    category: "Cables & hubs",
    description:
      "HDMI + USB-A + USB-C + SD reader hub for modern laptops. Supports 4K display output."
  },
  {
    id: 5,
    name: "Desk Charging Station",
    price: 69,
    category: "Desk setup",
    description:
      "Multi-device charging station for phone, earbuds and smartwatch. Keeps your desk tidy."
  }
];

const ProductsContext = createContext(null);

export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Filters/state for UI
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Lab 9: additional filters on Catalog tab
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");

  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setSort("");
  };

  // Only "filters" must be on backend via GET (category/min/max/sort).
  // Text search can stay client-side per lab hint, so we DO NOT send `searchQuery` to backend.
  const backendParams = useMemo(() => {
    const params = {};
    if (activeCategory && activeCategory !== "All") params.category = activeCategory;
    if (minPrice !== "") params.minPrice = minPrice;
    if (maxPrice !== "") params.maxPrice = maxPrice;
    if (sort) params.sort = sort;
    return params;
  }, [activeCategory, minPrice, maxPrice, sort]);

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      try {
        const data = await fetchProducts(backendParams);

        // backend may return array or {items: []}
        const list = Array.isArray(data) ? data : (data.items || []);
        if (alive) setProducts(list);
      } catch (e) {
        // If backend isn't running, fall back so UI still works.
        if (alive) setProducts(FALLBACK_PRODUCTS);
        console.error("Failed to load products from backend. Using fallback.", e);
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => { alive = false; };
  }, [backendParams]);

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,

        activeCategory,
        setActiveCategory,

        searchQuery,
        setSearchQuery,

        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        sort,
        setSort,
        clearFilters
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error("useProducts must be used inside ProductsProvider");
  return ctx;
};
