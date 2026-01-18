
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const { addToCart } = useCart();
  const { toggleLike, user } = useAuth();
  const [qty, setQty] = useState(1);

  if (!product) return <div className="p-20 text-center text-2xl font-bold">Product not found!</div>;

  const isLiked = user?.likedItems.includes(product.id);

  return (
    <div className="container mx-auto px-4 py-12">
      <button onClick={() => navigate(-1)} className="mb-8 text-gray-500 hover:text-emerald-600 flex items-center gap-2 font-bold">
        <i className="fa-solid fa-arrow-left"></i> Back to Shopping
      </button>

      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-50">
        {/* Image Section */}
        <div className="md:w-1/2 p-8 bg-gray-50 flex items-center justify-center relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="max-h-[500px] w-full object-contain mix-blend-multiply drop-shadow-2xl"
          />
          <button 
            onClick={() => toggleLike(product.id)}
            className="absolute top-8 right-8 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-2xl transition hover:scale-110 active:scale-90"
          >
            <i className={`fa-${isLiked ? 'solid text-rose-500' : 'regular text-gray-400'} fa-heart`}></i>
          </button>
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <div className="space-y-6">
            <div>
              <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-black px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-2">{product.name}</h1>
              <p className="text-lg text-gray-500 font-medium">Weight: {product.weight}</p>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-4xl font-black text-emerald-600">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-gray-400 line-through">₹{product.originalPrice}</span>
              )}
              <span className="bg-yellow-400 text-emerald-900 text-sm font-bold px-3 py-1 rounded-full">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </span>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              {product.description}
            </p>

            <div className="pt-8 border-t border-gray-100">
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center bg-gray-100 rounded-2xl p-1 shadow-inner">
                  <button 
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-12 h-12 flex items-center justify-center text-2xl font-bold text-gray-600 hover:text-emerald-600"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-black text-xl">{qty}</span>
                  <button 
                    onClick={() => setQty(qty + 1)}
                    className="w-12 h-12 flex items-center justify-center text-2xl font-bold text-gray-600 hover:text-emerald-600"
                  >
                    +
                  </button>
                </div>
                <p className="text-sm font-bold text-gray-400">Total: <span className="text-gray-900">₹{product.price * qty}</span></p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                  onClick={() => addToCart(product, qty)}
                  className="bg-emerald-50 text-emerald-700 border-2 border-emerald-600 py-4 rounded-2xl font-black text-lg hover:bg-emerald-100 transition shadow-sm"
                >
                  ADD TO CART
                </button>
                <button 
                  onClick={() => { addToCart(product, qty); navigate('/cart'); }}
                  className="bg-emerald-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-emerald-700 transition shadow-xl"
                >
                  BUY NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
