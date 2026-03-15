import { createContext, useReducer, useEffect } from 'react';
import { saveCart, getCart } from '../utils/localStorage';

export const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD': {
      const exists = state.find((item) => item.id === action.payload.id);
      if (exists) return state;
      return [...state, { ...action.payload, quantity: 1 }];
    }
    case 'REMOVE':
      return state.filter((item) => item.id !== action.payload);
    case 'INCREASE':
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    case 'DECREASE':
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], () => getCart());

  // Sync cart to localStorage on every change
  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
