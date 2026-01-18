
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Header: React.FC = () => {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
            <i className="fa-solid fa-leaf text-white text-xl"></i>
          </div>
          <span className="text-2xl font-bold text-emerald-700 tracking-tight hidden sm:inline">FarMaa</span>
        </Link>

        {/* Icons/Actions */}
        <div className="flex items-center space-x-4 md:space-x-8">
          <Link to="/orders" className="flex flex-col items-center text-gray-600 hover:text-emerald-600 transition">
            <i className="fa-solid fa-box text-xl"></i>
            <span className="text-[10px] uppercase font-bold mt-1 hidden md:block">Orders</span>
          </Link>

          <Link to="/profile" className="flex flex-col items-center text-gray-600 hover:text-emerald-600 transition">
            <div className="relative">
              <i className="fa-solid fa-heart text-xl text-rose-500"></i>
              {user && user.likedItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                  {user.likedItems.length}
                </span>
              )}
            </div>
            <span className="text-[10px] uppercase font-bold mt-1 hidden md:block">Likes</span>
          </Link>

          <Link to="/cart" className="flex flex-col items-center text-gray-600 hover:text-emerald-600 transition">
            <div className="relative">
              <i className="fa-solid fa-cart-shopping text-xl"></i>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold animate-bounce">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[10px] uppercase font-bold mt-1 hidden md:block">Cart</span>
          </Link>

          <div className="group relative">
            <button className="flex items-center space-x-2 bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200 transition">
              <i className="fa-solid fa-circle-user text-2xl text-gray-500"></i>
              <span className="text-sm font-medium hidden sm:inline">{user ? user.name : 'Account'}</span>
            </button>
            
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden z-[60]">
              {user ? (
                <>
                  <Link to="/profile" className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700">My Profile</Link>
                  <Link to="/orders" className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700">My Orders</Link>
                  {user.role === 'MANAGER' && <Link to="/manager" className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700">Manager Dashboard</Link>}
                  {user.role === 'DELIVERY' && <Link to="/delivery" className="block px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700">Delivery Dashboard</Link>}
                  <button onClick={logout} className="block w-full text-left px-4 py-3 text-sm text-rose-600 hover:bg-rose-50 font-bold">Logout</button>
                </>
              ) : (
                <Link to="/login" className="block px-4 py-3 text-sm text-emerald-700 hover:bg-emerald-50 font-bold">Login / Signup</Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
