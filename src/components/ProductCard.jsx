import React from "react";
import { Link } from "react-router-dom";

export const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      <div className="product-thumb" />
      <h3 className="product-title">{product.name}</h3>
      <p className="product-category">{product.category}</p>
      <p className="product-price">${product.price}.00</p>
      <Link to={`/item/${product.id}`} className="btn btn--primary product-card__btn">
        View more
      </Link>
    </article>
  );
};
