
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderStatus, CartItem } from '../types';

interface OrderContextType {
  orders: Order[];
  placeOrder: (items: CartItem[], totalAmount: number, address: string) => Order;
  cancelOrder: (orderId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('farmaa_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('farmaa_orders', JSON.stringify(orders));
  }, [orders]);

  const placeOrder = (items: CartItem[], totalAmount: number, address: string) => {
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      userId: 'u1',
      items,
      totalAmount,
      status: OrderStatus.PENDING,
      orderDate: new Date().toISOString(),
      deliveryTime: '15-20 mins',
      address,
      otp: Math.floor(1000 + Math.random() * 9000).toString()
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: OrderStatus.CANCELLED } : order
    ));
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder, cancelOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrders must be used within OrderProvider');
  return context;
};
