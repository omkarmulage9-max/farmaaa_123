
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleLike, user } = useAuth();
  const navigate = useNavigate();

  const isLiked = user?.likedItems.includes(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleBuyNow = () => {
    addToCart(product, 1);
    navigate('/cart');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group relative">
      {/* Badge */}
      {discount > 0 && (
        <span className="absolute top-2 left-2 bg-yellow-400 text-emerald-900 text-[10px] font-bold px-2 py-0.5 rounded-full z-10 shadow-sm">
          {discount}% OFF
        </span>
      )}

      {/* Like Button */}
      <button 
        onClick={() => toggleLike(product.id)}
        className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition"
      >
        <i className={`fa-${isLiked ? 'solid' : 'regular'} fa-heart ${isLiked ? 'text-rose-500' : 'text-gray-400'}`}></i>
      </button>

      {/* Image */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden h-40">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </Link>

      {/* Details */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-2">
          <h3 className="text-sm font-bold text-gray-800 line-clamp-1">{product.name}</h3>
          <p className="text-xs text-gray-500 font-medium">{product.weight}</p>
        </div>

        <div className="flex items-center justify-between mb-4 mt-auto">
          <div>
            <span className="text-lg font-black text-emerald-600">₹{product.price}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-gray-400 line-through ml-2">₹{product.originalPrice}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={() => addToCart(product)}
            className="flex-1 bg-emerald-50 text-emerald-700 text-xs font-bold py-2 rounded-lg hover:bg-emerald-100 transition border border-emerald-100"
          >
            ADD
          </button>
          <button 
            onClick={handleBuyNow}
            className="flex-1 bg-emerald-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-emerald-700 transition"
          >
            BUY
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
