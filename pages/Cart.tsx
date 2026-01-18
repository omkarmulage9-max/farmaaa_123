
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-md mx-auto space-y-8">
          <div className="w-32 h-32 bg-emerald-50 rounded-full flex items-center justify-center mx-auto">
            <i className="fa-solid fa-cart-shopping text-5xl text-emerald-300"></i>
          </div>
          <h2 className="text-3xl font-black text-gray-800">Your basket is empty!</h2>
          <p className="text-gray-500 font-medium">Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="inline-block bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-emerald-700 transition shadow-xl uppercase">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-black text-gray-900 mb-8 flex items-center gap-3">
        <i className="fa-solid fa-shopping-bag text-emerald-600"></i>
        Review Your Cart ({totalItems})
      </h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items List */}
        <div className="flex-grow space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-4 md:p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4 md:gap-6">
              <img src={item.image} alt={item.name} className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-2xl bg-gray-50" />
              
              <div className="flex-grow">
                <h3 className="text-lg font-black text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-500 font-medium">{item.weight}</p>
                <div className="flex items-center gap-2 mt-2">
                   <span className="font-bold text-emerald-600">₹{item.price}</span>
                   {item.originalPrice > item.price && <span className="text-xs text-gray-400 line-through">₹{item.originalPrice}</span>}
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="flex items-center bg-gray-100 rounded-xl p-1">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 flex items-center justify-center font-bold text-gray-500 hover:text-emerald-600"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center font-bold text-gray-500 hover:text-emerald-600"
                  >
                    +
                  </button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-rose-500 text-xs font-black uppercase hover:underline">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bill Details */}
        <div className="lg:w-96 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-50 sticky top-24">
            <h3 className="text-xl font-black text-gray-900 mb-6 border-b pb-4">Bill Details</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600 font-medium">
                <span>Items Total</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-medium">
                <span>Delivery Charge</span>
                <span className="text-emerald-600">FREE</span>
              </div>
              <div className="flex justify-between text-gray-600 font-medium">
                <span>Handling Fee</span>
                <span>₹5</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-2xl font-black text-gray-900">
                <span>To Pay</span>
                <span>₹{totalPrice + 5}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-emerald-700 transition shadow-lg flex items-center justify-center gap-3"
            >
              PROCEED TO CHECKOUT
              <i className="fa-solid fa-arrow-right"></i>
            </button>

            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              <i className="fa-solid fa-shield-check text-emerald-500"></i>
              Secure Payments Guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
