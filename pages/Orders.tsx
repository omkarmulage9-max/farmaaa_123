
import React from 'react';
import { useOrders } from '../context/OrderContext';
import { OrderStatus } from '../types';

const Orders: React.FC = () => {
  const { orders, cancelOrder } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="max-w-md mx-auto">
          <i className="fa-solid fa-box-open text-7xl text-gray-200 mb-8 block"></i>
          <h2 className="text-3xl font-black text-gray-800 mb-4">No orders yet</h2>
          <p className="text-gray-500 mb-8">Place your first order to see it here!</p>
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold">Start Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-black text-gray-900 mb-12 flex items-center gap-4">
        <i className="fa-solid fa-clock-rotate-left text-emerald-600"></i>
        My Orders
      </h1>

      <div className="space-y-8">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Order Header */}
            <div className="bg-gray-50 p-6 flex flex-wrap justify-between items-center gap-4 border-b border-gray-100">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">Order ID</p>
                <h3 className="text-lg font-black text-gray-800">{order.id}</h3>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">Status</p>
                <span className={`px-4 py-1 rounded-full text-xs font-black uppercase ${
                  order.status === OrderStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' :
                  order.status === OrderStatus.CANCELLED ? 'bg-rose-100 text-rose-700' :
                  'bg-yellow-100 text-yellow-700 animate-pulse'
                }`}>
                  {order.status}
                </span>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">Total</p>
                <h3 className="text-lg font-black text-emerald-600">₹{order.totalAmount}</h3>
              </div>
            </div>

            {/* Order Content */}
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                   <h4 className="font-black text-gray-900 uppercase text-sm tracking-widest border-b pb-2">Items</h4>
                   {order.items.map(item => (
                     <div key={item.id} className="flex justify-between items-center">
                       <span className="text-gray-600 font-medium">{item.name} <span className="text-gray-400 text-xs">x{item.quantity}</span></span>
                       <span className="font-bold">₹{item.price * item.quantity}</span>
                     </div>
                   ))}
                </div>

                <div className="space-y-6">
                  <div className="bg-emerald-50 p-6 rounded-2xl space-y-4">
                     <h4 className="font-black text-emerald-800 uppercase text-xs tracking-widest">Delivery Details</h4>
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-600">
                         <i className="fa-solid fa-map-location-dot"></i>
                       </div>
                       <p className="text-sm font-semibold text-emerald-900 line-clamp-2">{order.address}</p>
                     </div>
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-emerald-600">
                         <i className="fa-solid fa-truck-fast"></i>
                       </div>
                       <p className="text-sm font-black text-emerald-900">Arriving in: {order.deliveryTime}</p>
                     </div>
                  </div>
                  
                  {order.status === OrderStatus.PENDING && (
                    <div className="flex gap-4">
                      <button 
                        onClick={() => cancelOrder(order.id)}
                        className="flex-1 border-2 border-rose-100 text-rose-600 py-3 rounded-xl font-black text-sm hover:bg-rose-50 transition"
                      >
                        CANCEL ORDER
                      </button>
                      <button className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-black text-sm hover:bg-emerald-700 transition">
                        TRACK LIVE
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
