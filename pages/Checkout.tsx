
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

const Checkout: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();
  
  const [address, setAddress] = useState('Home: Flat 402, Green Valley Apartments, Mumbai - 400001');
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  const handlePlaceOrder = () => {
    placeOrder(cart, totalPrice + 5, address);
    clearCart();
    navigate('/orders');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-black text-gray-900 mb-10">Checkout</h1>

      <div className="grid md:grid-cols-1 gap-10">
        {/* Delivery Address */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-gray-800 flex items-center gap-2">
                <i className="fa-solid fa-location-dot text-rose-500"></i>
                Delivery Address
              </h2>
              <button className="text-emerald-600 font-bold text-sm">Change</button>
            </div>
            <div className="bg-emerald-50 p-6 rounded-2xl border-2 border-emerald-100 flex gap-4">
              <div className="bg-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                <i className="fa-solid fa-house text-emerald-600"></i>
              </div>
              <p className="text-gray-700 font-semibold leading-relaxed">
                {address}
              </p>
            </div>
          </div>

          {/* Payment Options */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-black text-gray-800 flex items-center gap-2 mb-8">
              <i className="fa-solid fa-credit-card text-emerald-600"></i>
              Payment Options
            </h2>
            
            <div className="space-y-4">
              {['UPI', 'Credit/Debit Card', 'Cash on Delivery'].map(method => (
                <label 
                  key={method}
                  className={`flex items-center justify-between p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === method ? 'border-emerald-600 bg-emerald-50' : 'border-gray-100 hover:border-emerald-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-6 h-6 rounded-full border-4 flex items-center justify-center ${
                      paymentMethod === method ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === method && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span className="font-black text-gray-800">{method}</span>
                  </div>
                  <i className={`fa-solid fa-${method === 'UPI' ? 'mobile-screen' : method.includes('Card') ? 'credit-card' : 'money-bill-wave'} text-gray-400 text-xl`}></i>
                  <input 
                    type="radio" 
                    name="payment" 
                    value={method} 
                    className="hidden" 
                    onChange={() => setPaymentMethod(method)}
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Place Order CTA */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Payable</p>
              <h3 className="text-3xl font-black text-gray-900">₹{totalPrice + 5}</h3>
            </div>
            <button 
              onClick={handlePlaceOrder}
              className="w-full sm:w-auto bg-emerald-600 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-emerald-700 transition shadow-2xl"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
