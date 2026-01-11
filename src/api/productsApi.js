import { api } from "./api";

const path = process.env.REACT_APP_PRODUCTS_PATH || "/api/products";

// params example: { category, minPrice, maxPrice, sort }
export async function fetchProducts(params = {}) {
  const res = await api.get(path, { params });
  return res.data;
}
