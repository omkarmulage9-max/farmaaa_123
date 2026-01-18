
import { Product, OrderStatus } from './types';

export const CATEGORIES = ['Vegetables', 'Fruits', 'Dairy', 'Groceries', 'Beverages', 'Snacks'];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Fresh Tomato',
    category: 'Vegetables',
    price: 45,
    originalPrice: 60,
    weight: '1 kg',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
    description: 'Fresh organic farm tomatoes, perfect for salads and cooking.'
  },
  {
    id: 'p2',
    name: 'Ooty Carrots',
    category: 'Vegetables',
    price: 55,
    originalPrice: 75,
    weight: '500 g',
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=400',
    description: 'Sweet and crunchy carrots sourced directly from Ooty farms.'
  },
  {
    id: 'p3',
    name: 'Amul Full Cream Milk',
    category: 'Dairy',
    price: 66,
    originalPrice: 66,
    weight: '1 L',
    image: 'https://images.unsplash.com/photo-1563636619-e910ef49e9fe?auto=format&fit=crop&q=80&w=400',
    description: 'High-quality pasteurized full cream milk.'
  },
  {
    id: 'p4',
    name: 'Alphonso Mango',
    category: 'Fruits',
    price: 350,
    originalPrice: 450,
    weight: '1 kg',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=400',
    description: 'The king of fruits - premium Ratnagiri Alphonso mangoes.'
  },
  {
    id: 'p5',
    name: 'Britannia Brown Bread',
    category: 'Groceries',
    price: 40,
    originalPrice: 45,
    weight: '400 g',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    description: 'Healthy and fiber-rich brown bread.'
  },
  {
    id: 'p6',
    name: 'Himalayan Pink Salt',
    category: 'Groceries',
    price: 120,
    originalPrice: 150,
    weight: '1 kg',
    image: 'https://images.unsplash.com/photo-1626131775753-41a6b0959400?auto=format&fit=crop&q=80&w=400',
    description: 'Pure and natural Himalayan pink salt.'
  }
];

export const TESTIMONIALS = [
  { name: 'Rahul Sharma', review: 'FarMaa delivery is incredibly fast. I got my veggies in 10 minutes!', rating: 5 },
  { name: 'Priya Patel', review: 'Best quality organic fruits in the city. Highly recommended!', rating: 4 },
  { name: 'Amit Kumar', review: 'Very convenient app. The delivery partners are professional.', rating: 5 }
];
