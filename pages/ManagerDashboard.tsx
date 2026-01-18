
import React, { useState } from 'react';
import { useOrders } from '../context/OrderContext';
import { OrderStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const ManagerDashboard: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [activeFilter, setActiveFilter] = useState<OrderStatus | 'ALL'>('ALL');

  const stats = [
    { label: 'Total Sales', value: '₹42,500', icon: 'wallet', color: 'emerald' },
    { label: 'Active Orders', value: orders.filter(o => o.status === OrderStatus.PENDING).length, icon: 'clock', color: 'yellow' },
    { label: 'Delivered', value: orders.filter(o => o.status === OrderStatus.DELIVERED).length, icon: 'check-double', color: 'emerald' },
    { label: 'Cancelled', value: orders.filter(o => o.status === OrderStatus.CANCELLED).length, icon: 'xmark', color: 'rose' }
  ];

  const dummySalesData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 5000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
  ];

  const filteredOrders = activeFilter === 'ALL' ? orders : orders.filter(o => o.status === activeFilter);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-gray-900">Manager Dashboard</h1>
          <p className="text-gray-500 font-medium">Monitor performance and manage operations</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black shadow-lg hover:bg-emerald-700 transition">
            <i className="fa-solid fa-plus mr-2"></i> ADD PRODUCT
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className={`w-12 h-12 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl flex items-center justify-center mb-4 text-xl`}>
              <i className={`fa-solid fa-${stat.icon}`}></i>
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <h3 className="text-2xl font-black text-gray-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      {/* Analytics */}
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
          <h3 className="text-xl font-black text-gray-800 mb-8">Weekly Revenue</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dummySalesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="sales" stroke="#059669" strokeWidth={4} dot={{ r: 6, fill: '#059669' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
          <h3 className="text-xl font-black text-gray-800 mb-8">Order Volume</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dummySalesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f0fdf4' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="sales" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Orders Management */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b flex flex-col md:flex-row justify-between items-center gap-6">
          <h3 className="text-xl font-black text-gray-800">Operational Orders</h3>
          <div className="flex bg-gray-100 p-1 rounded-2xl overflow-x-auto max-w-full">
            {['ALL', ...Object.values(OrderStatus)].map(status => (
              <button 
                key={status}
                onClick={() => setActiveFilter(status as any)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase whitespace-nowrap transition ${
                  activeFilter === status ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase">Order Details</th>
                <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase">Status</th>
                <th className="px-8 py-4 text-left text-xs font-black text-gray-400 uppercase">Amount</th>
                <th className="px-8 py-4 text-right text-xs font-black text-gray-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredOrders.length > 0 ? filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-8 py-6">
                    <p className="font-black text-gray-800">{order.id}</p>
                    <p className="text-xs text-gray-500 font-medium">{order.items.length} items • {new Date(order.orderDate).toLocaleDateString()}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase ${
                      order.status === OrderStatus.DELIVERED ? 'bg-emerald-100 text-emerald-700' :
                      order.status === OrderStatus.CANCELLED ? 'bg-rose-100 text-rose-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-black text-gray-800">₹{order.totalAmount}</td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                       {order.status === OrderStatus.PENDING && (
                         <>
                           <button 
                            onClick={() => updateOrderStatus(order.id, OrderStatus.ON_THE_WAY)}
                            className="bg-emerald-50 text-emerald-600 p-2 rounded-xl hover:bg-emerald-100"
                            title="Dispatch Order"
                           >
                             <i className="fa-solid fa-truck"></i>
                           </button>
                           <button 
                            onClick={() => updateOrderStatus(order.id, OrderStatus.CANCELLED)}
                            className="bg-rose-50 text-rose-600 p-2 rounded-xl hover:bg-rose-100"
                            title="Cancel Order"
                           >
                             <i className="fa-solid fa-ban"></i>
                           </button>
                         </>
                       )}
                       <button className="bg-gray-100 text-gray-600 p-2 rounded-xl hover:bg-gray-200">
                         <i className="fa-solid fa-eye"></i>
                       </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-8 py-12 text-center text-gray-400 font-bold">No orders found matching this filter</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
