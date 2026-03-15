import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CartItem from '../components/CartItem';
import useCart from '../hooks/useCart';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-page-bg">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121 0 2.09-.773 2.34-1.865l1.907-8.342A1.125 1.125 0 0018.113 3H7.106M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
            </div>
            <h2 className="font-poppins font-bold text-xl text-navy mb-2">Your cart is empty</h2>
            <p className="font-inter text-sm text-gray-400 mb-6">Start adding items you love</p>
            <button
              onClick={() => navigate('/products')}
              className="bg-emerald text-white font-inter font-semibold px-6 py-2.5 rounded-lg hover:bg-emerald/90 active:scale-[0.98] transition-all duration-200"
            >
              Browse Products
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-page-bg">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <h1 className="font-poppins font-bold text-2xl text-navy">My Cart</h1>
          <span className="bg-emerald text-white text-xs font-inter font-semibold px-2.5 py-1 rounded-full">
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
          {/* Cart items list */}
          <div className="space-y-3">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                image={item.image}
                title={item.title}
                price={item.price}
                quantity={item.quantity}
                onIncrease={() => increaseQuantity(item.id)}
                onDecrease={() => decreaseQuantity(item.id)}
                onRemove={() => removeFromCart(item.id)}
              />
            ))}
          </div>

          {/* Order summary */}
          <div className="lg:sticky lg:top-[84px] h-fit">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-poppins font-semibold text-lg text-navy mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 mb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm font-inter">
                    <span className="text-gray-500 truncate mr-2">
                      {item.title} × {item.quantity}
                    </span>
                    <span className="text-navy font-medium whitespace-nowrap">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <hr className="border-gray-200 mb-4" />

              <div className="flex justify-between items-center mb-6">
                <span className="font-poppins font-bold text-navy">Total</span>
                <span className="font-poppins font-bold text-[22px] text-emerald">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => toast('Feature coming soon!', { icon: 'ℹ️' })}
                className="w-full py-3 bg-emerald text-white font-inter font-semibold rounded-lg hover:bg-emerald/90 active:scale-[0.98] transition-all duration-200"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;
