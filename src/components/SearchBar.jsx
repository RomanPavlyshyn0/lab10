import React from "react";
import { useProducts } from "../context/ProductsContext";

export const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useProducts();

  return (
    <div className="searchbar">
      <input
        type="text"
        placeholder="Search accessories..."
        className="searchbar__input"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};
