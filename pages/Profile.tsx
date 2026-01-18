
import React from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { useOrders } from '../context/OrderContext.tsx';
import { MOCK_PRODUCTS } from '../constants.tsx';
import ProductCard from '../components/Product/ProductCard.tsx';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const { orders } = useOrders();

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-black mb-4">Please log in to view your profile</h2>
        <Link to="/login" className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold">Login</Link>
      </div>
    );
  }

  const likedProducts = MOCK_PRODUCTS.filter(p => user.likedItems.includes(p.id));
  const recentOrders = orders.slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Sidebar / User Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[40px] shadow-xl border border-gray-50 p-10 text-center overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-24 bg-emerald-600"></div>
            <div className="relative mt-4">
              <div className="w-32 h-32 bg-emerald-100 rounded-full border-4 border-white mx-auto flex items-center justify-center text-4xl font-black text-emerald-700 shadow-lg">
                {user.name[0].toUpperCase()}
              </div>
              <h2 className="text-3xl font-black text-gray-900 mt-6">{user.name}</h2>
              <p className="text-gray-500 font-medium">{user.email}</p>
              <span className="inline-block mt-4 px-4 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-100">
                {user.role}
              </span>
            </div>

            <div className="mt-10 pt-10 border-t border-gray-100 space-y-4">
              <button className="w-full bg-gray-50 text-gray-700 py-4 rounded-2xl font-black hover:bg-gray-100 transition">
                EDIT PROFILE
              </button>
              <button 
                onClick={logout}
                className="w-full bg-rose-50 text-rose-600 py-4 rounded-2xl font-black hover:bg-rose-100 transition"
              >
                LOGOUT
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-center">
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Orders</p>
              <h4 className="text-2xl font-black text-gray-900">{orders.length}</h4>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-center">
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Liked</p>
              <h4 className="text-2xl font-black text-emerald-600">{user.likedItems.length}</h4>
            </div>
          </div>

          {/* Role Specific Shortcuts */}
          {user.role !== 'CUSTOMER' && (
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-[32px] text-white shadow-xl">
              <h3 className="text-lg font-black mb-4">Internal Tools</h3>
              <div className="space-y-3">
                {user.role === 'MANAGER' && (
                  <Link to="/manager" className="block w-full text-center bg-white/10 hover:bg-white/20 py-3 rounded-xl font-bold transition">
                    Manager Dashboard
                  </Link>
                )}
                {user.role === 'DELIVERY' && (
                  <Link to="/delivery" className="block w-full text-center bg-white/10 hover:bg-white/20 py-3 rounded-xl font-bold transition">
                    Delivery Dashboard
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-12">
          {/* Liked Items Section */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                <i className="fa-solid fa-heart text-rose-500"></i>
                My Favorites
              </h3>
              {likedProducts.length > 0 && (
                <span className="text-sm font-bold text-gray-400">{likedProducts.length} Items</span>
              )}
            </div>

            {likedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {likedProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-[32px] p-12 text-center">
                <p className="text-gray-500 font-bold mb-4">You haven't liked any items yet.</p>
                <Link to="/" className="text-emerald-600 font-black hover:underline uppercase text-sm tracking-widest">Explore Products</Link>
              </div>
            )}
          </section>

          {/* Recent Orders Section */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                <i className="fa-solid fa-receipt text-emerald-600"></i>
                Recent Orders
              </h3>
              <Link to="/orders" className="text-emerald-600 font-black hover:underline text-sm uppercase tracking-widest">View All</Link>
            </div>

            <div className="space-y-4">
              {recentOrders.length > 0 ? recentOrders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                  <div>
                    <h4 className="font-black text-gray-800">{order.id}</h4>
                    <p className="text-xs text-gray-500 font-medium">
                      {new Date(order.orderDate).toLocaleDateString()} • {order.items.length} items
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-emerald-600">₹{order.totalAmount}</p>
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{order.status}</span>
                  </div>
                </div>
              )) : (
                <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-[32px] p-12 text-center">
                  <p className="text-gray-500 font-bold">No orders found.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
