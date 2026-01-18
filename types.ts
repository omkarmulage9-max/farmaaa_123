
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  MANAGER = 'MANAGER',
  DELIVERY = 'DELIVERY'
}

export enum OrderStatus {
  PENDING = 'Pending',
  ON_THE_WAY = 'On the Way',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  weight: string;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  orderDate: string;
  deliveryTime: string;
  address: string;
  otp?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  likedItems: string[];
}
