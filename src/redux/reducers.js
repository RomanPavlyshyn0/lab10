import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREASE_QTY,
  DECREASE_QTY,
  CLEAR_CART
} from "./actions";

const initialState = {
  cart: []
};

export default function rootReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const product = action.payload;
      const exists = state.cart.find((p) => p.id === product.id);
      if (exists) {
        return {
          ...state,
          cart: state.cart.map((p) =>
            p.id === product.id ? { ...p, qty: p.qty + 1 } : p
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...product, qty: 1 }]
      };
    }

    case INCREASE_QTY: {
      const id = action.payload;
      return {
        ...state,
        cart: state.cart.map((p) =>
          p.id === id ? { ...p, qty: p.qty + 1 } : p
        )
      };
    }

    case DECREASE_QTY: {
      const id = action.payload;
      return {
        ...state,
        cart: state.cart
          .map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p))
          .filter((p) => p.qty > 0)
      };
    }

    case REMOVE_FROM_CART: {
      const id = action.payload;
      return { ...state, cart: state.cart.filter((p) => p.id !== id) };
    }

    case CLEAR_CART:
      return { ...state, cart: [] };

    default:
      return state;
  }
}
