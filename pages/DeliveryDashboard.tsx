
import React, { useState } from 'react';
import { useOrders } from '../context/OrderContext';
import { OrderStatus } from '../types';

const DeliveryDashboard: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [showOtpModal, setShowOtpModal] = useState<string | null>(null);
  const [otpValue, setOtpValue] = useState('');

  const availableTasks = orders.filter(o => o.status === OrderStatus.ON_THE_WAY);
  const pendingTasks = orders.filter(o => o.status === OrderStatus.PENDING);

  const handleVerifyOtp = (orderId: string) => {
    // In a real app, verify against order.otp
    updateOrderStatus(orderId, OrderStatus.DELIVERED);
    setShowOtpModal(null);
    setOtpValue('');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-black text-gray-900">Delivery Hub</h1>
        <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-2xl font-black text-sm animate-pulse">
           STATUS: ONLINE
        </div>
      </div>

      <div className="space-y-12">
        {/* Active Assignments */}
        <section>
          <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
            Your Active Tasks ({availableTasks.length})
          </h2>
          <div className="space-y-6">
            {availableTasks.length > 0 ? availableTasks.map(order => (
              <div key={order.id} className="bg-white rounded-[32px] shadow-xl border-l-8 border-emerald-500 p-8">
                <div className="flex flex-col md:flex-row justify-between gap-8">
                  <div className="flex-grow space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-black text-gray-900">{order.id}</h3>
                      <span className="bg-emerald-50 text-emerald-600 px-4 py-1 rounded-full text-xs font-black uppercase">On The Way</span>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-2xl space-y-4 border border-gray-100">
                       <div className="flex gap-4">
                         <i className="fa-solid fa-location-dot text-rose-500 text-xl"></i>
                         <p className="font-bold text-gray-700 leading-snug">{order.address}</p>
                       </div>
                       <div className="h-40 bg-gray-200 rounded-xl relative overflow-hidden flex items-center justify-center group">
                          <i className="fa-solid fa-map text-gray-400 text-5xl"></i>
                          <div className="absolute inset-0 bg-emerald-900/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                            <button className="bg-white text-emerald-600 px-6 py-2 rounded-full font-black shadow-lg">Open in Maps</button>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="md:w-64 flex flex-col justify-between gap-4">
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <p className="text-xs font-black text-gray-400 uppercase mb-2">Earnings</p>
                      <h4 className="text-2xl font-black text-emerald-600">₹45.00</h4>
                    </div>
                    <button 
                      onClick={() => setShowOtpModal(order.id)}
                      className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-emerald-700 transition"
                    >
                      MARK DELIVERED
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-[32px] p-16 text-center">
                 <p className="text-gray-400 font-black text-lg">No active deliveries. Good job!</p>
              </div>
            )}
          </div>
        </section>

        {/* Available Pool */}
        <section>
          <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
            <span className="w-2 h-6 bg-yellow-400 rounded-full"></span>
            Available Nearby ({pendingTasks.length})
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
             {pendingTasks.map(order => (
               <div key={order.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-black text-gray-900">{order.id}</h4>
                    <span className="text-xs font-bold text-emerald-600">2.4 km away</span>
                  </div>
                  <p className="text-sm text-gray-500 font-medium line-clamp-2 mb-6">{order.address}</p>
                  <button 
                    onClick={() => updateOrderStatus(order.id, OrderStatus.ON_THE_WAY)}
                    className="mt-auto bg-gray-900 text-white py-3 rounded-xl font-black hover:bg-emerald-600 transition"
                  >
                    ACCEPT DELIVERY
                  </button>
               </div>
             ))}
          </div>
        </section>
      </div>

      {/* OTP Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[40px] p-12 max-w-sm w-full text-center space-y-8 animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-3xl mx-auto">
              <i className="fa-solid fa-lock"></i>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900">Verify Customer OTP</h3>
              <p className="text-gray-500 font-medium">Ask customer for the 4-digit code</p>
            </div>
            <input 
              type="text" 
              maxLength={4} 
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-6 text-center text-4xl font-black tracking-[1em] focus:outline-none focus:border-emerald-500 transition"
              value={otpValue}
              onChange={(e) => setOtpValue(e.target.value)}
              placeholder="----"
            />
            <div className="flex gap-4">
              <button onClick={() => setShowOtpModal(null)} className="flex-1 text-gray-400 font-black hover:text-gray-600 transition">CANCEL</button>
              <button 
                onClick={() => handleVerifyOtp(showOtpModal)}
                disabled={otpValue.length < 4}
                className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-black disabled:opacity-50 transition shadow-lg"
              >
                VERIFY
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeliveryDashboard;
