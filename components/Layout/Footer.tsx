
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-20 pb-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-6">
             <Link to="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center">
                <i className="fa-solid fa-leaf text-white text-2xl"></i>
              </div>
              <span className="text-3xl font-black text-white tracking-tight">FarMaa</span>
            </Link>
            <p className="leading-relaxed">
              Leading the revolution of 10-minute grocery delivery. We connect farm-fresh organic produce 
              to your kitchen instantly.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                <a key={social} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition hover:text-white">
                  <i className={`fa-brands fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="space-y-6">
            <h4 className="text-white font-black uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-emerald-500 transition">About FarMaa</Link></li>
              <li><Link to="/customer-care" className="hover:text-emerald-500 transition">Customer Care</Link></li>
              <li><Link to="/" className="hover:text-emerald-500 transition">Careers</Link></li>
              <li><Link to="/" className="hover:text-emerald-500 transition">Store Locations</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-black uppercase text-xs tracking-widest">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/customer-care" className="hover:text-emerald-500 transition">Privacy Policy</Link></li>
              <li><Link to="/customer-care" className="hover:text-emerald-500 transition">Terms & Conditions</Link></li>
              <li><Link to="/customer-care" className="hover:text-emerald-500 transition">Cancellation Policy</Link></li>
              <li><Link to="/customer-care" className="hover:text-emerald-500 transition">Help Center</Link></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-black uppercase text-xs tracking-widest">Contact Info</h4>
            <div className="space-y-4">
               <div className="flex gap-4">
                 <i className="fa-solid fa-envelope text-emerald-500"></i>
                 <span>support@farmaa.in</span>
               </div>
               <div className="flex gap-4">
                 <i className="fa-solid fa-phone text-emerald-500"></i>
                 <span>+91 1800 234 5678</span>
               </div>
               <div className="bg-gray-800 p-4 rounded-xl inline-block border border-gray-700">
                  <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-emerald-500">FSSAI License No.</p>
                  <p className="text-white font-bold text-sm">12345678901234</p>
               </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
          <p>© 2025 FarMaa Organic Private Limited. All Rights Reserved.</p>
          <div className="flex gap-4 grayscale opacity-50">
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" alt="Paypal" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" alt="Mastercard" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" className="h-4" alt="Visa" />
          </div>
        </div>
      </div>

      {/* Mobile Sticky Nav Placeholder */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-2 flex justify-around items-center z-50">
        <Link to="/" className="flex flex-col items-center text-emerald-600">
           <i className="fa-solid fa-house"></i>
           <span className="text-[10px] font-bold mt-1 uppercase">Home</span>
        </Link>
        <Link to="/cart" className="flex flex-col items-center text-gray-400">
           <i className="fa-solid fa-bag-shopping"></i>
           <span className="text-[10px] font-bold mt-1 uppercase">Cart</span>
        </Link>
        <Link to="/orders" className="flex flex-col items-center text-gray-400">
           <i className="fa-solid fa-clock-rotate-left"></i>
           <span className="text-[10px] font-bold mt-1 uppercase">History</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center text-gray-400">
           <i className="fa-solid fa-user"></i>
           <span className="text-[10px] font-bold mt-1 uppercase">Profile</span>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
