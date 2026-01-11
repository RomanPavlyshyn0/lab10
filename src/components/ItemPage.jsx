import React from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/actions";
import { useProducts } from "../context/ProductsContext";

export const ItemPage = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const productId = Number(id);
  const product = products.find((p) => p.id === productId);
  const dispatch = useDispatch();

  if (!product) {
    return (
      <section className="section container">
        <p>Item not found.</p>
        <Link to="/catalog" className="btn btn--ghost" style={{ marginTop: "12px" }}>
          Back to catalog
        </Link>
      </section>
    );
  }

  return (
    <section className="section container">
      <nav className="breadcrumbs">
        <Link to="/" className="breadcrumbs__link">
          Home
        </Link>
        <span className="breadcrumbs__sep">/</span>
        <Link to="/catalog" className="breadcrumbs__link">
          Catalog
        </Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">{product.name}</span>
      </nav>

      <div className="item-layout">
        <div className="item-layout__image" />
        <div className="item-layout__content">
          <p className="item-layout__category">{product.category}</p>
          <h1 className="item-layout__title">{product.name}</h1>
          <p className="item-layout__description">{product.description}</p>
          <p className="item-layout__price">${product.price}.00</p>
          <button className="btn btn--primary" type="button" onClick={() => dispatch(addToCart(product))}>
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
};
