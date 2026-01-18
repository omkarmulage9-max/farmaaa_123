
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';
import { CartProvider } from './context/CartContext.tsx';
import { OrderProvider } from './context/OrderContext.tsx';

// Components
import Header from './components/Layout/Header.tsx';
import Navbar from './components/Layout/Navbar.tsx';
import Footer from './components/Layout/Footer.tsx';

// Pages
import Home from './pages/Home.tsx';
import ProductDetails from './pages/ProductDetails.tsx';
import Cart from './pages/Cart.tsx';
import Checkout from './pages/Checkout.tsx';
import Orders from './pages/Orders.tsx';
import Profile from './pages/Profile.tsx';
import Login from './pages/Login.tsx';
import CustomerCare from './pages/CustomerCare.tsx';
import ManagerDashboard from './pages/ManagerDashboard.tsx';
import DeliveryDashboard from './pages/DeliveryDashboard.tsx';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <HashRouter>
            <div className="flex flex-col min-h-screen">
              <Header />
              <Navbar />
              <main className="flex-grow pb-20 md:pb-0">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/customer-care" element={<CustomerCare />} />
                  <Route path="/manager" element={<ManagerDashboard />} />
                  <Route path="/delivery" element={<DeliveryDashboard />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </HashRouter>
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
