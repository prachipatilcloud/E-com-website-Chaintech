import { useContext, useCallback } from 'react';
import { CartContext } from '../context/CartContext';
import toast from 'react-hot-toast';

const useCart = () => {
  const { cart, dispatch } = useContext(CartContext);

  if (!cart && cart !== undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }

  const addToCart = useCallback(
    (product) => {
      const exists = cart.find((item) => item.id === product.id);
      if (exists) {
        toast('Item already in cart', { icon: 'ℹ️' });
        return;
      }
      dispatch({ type: 'ADD', payload: product });
      toast.success('Added to cart!');
    },
    [cart, dispatch]
  );

  const removeFromCart = useCallback(
    (id) => {
      dispatch({ type: 'REMOVE', payload: id });
      toast.success('Item removed');
    },
    [dispatch]
  );

  const increaseQuantity = useCallback(
    (id) => {
      dispatch({ type: 'INCREASE', payload: id });
    },
    [dispatch]
  );

  const decreaseQuantity = useCallback(
    (id) => {
      const item = cart.find((i) => i.id === id);
      if (item && item.quantity === 1) {
        dispatch({ type: 'REMOVE', payload: id });
        toast.success('Item removed');
      } else {
        dispatch({ type: 'DECREASE', payload: id });
      }
    },
    [cart, dispatch]
  );

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, [dispatch]);

  const isInCart = useCallback(
    (id) => cart.some((item) => item.id === id),
    [cart]
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    isInCart,
    totalItems,
    totalPrice,
  };
};

export default useCart;
