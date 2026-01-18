
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email || 'demo@farmaa.in', role);
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white rounded-[50px] shadow-2xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row border border-gray-50">
        <div className="md:w-1/2 bg-emerald-600 p-12 text-white flex flex-col justify-center space-y-8">
           <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
             <i className="fa-solid fa-leaf text-white text-4xl"></i>
           </div>
           <h1 className="text-5xl font-black leading-tight">Welcome to FarMaa</h1>
           <p className="text-emerald-100 text-lg font-medium">Log in to manage your orders, favorites, and fast-track your delivery experience.</p>
           <div className="pt-8 space-y-4">
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-check-circle text-yellow-400"></i>
                <span className="font-bold">10-minute delivery</span>
              </div>
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-check-circle text-yellow-400"></i>
                <span className="font-bold">Pure organic produce</span>
              </div>
           </div>
        </div>

        <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-gray-900">Sign In</h2>
              <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">Enter your credentials</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                  <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-300"></i>
                  <input 
                    type="email" 
                    placeholder="you@example.com"
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition font-medium"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Select Role (Simulator Only)</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(UserRole).map(r => (
                    <button 
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-3 rounded-xl text-[10px] font-black tracking-widest uppercase transition ${
                        role === r ? 'bg-emerald-600 text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-emerald-700 transition shadow-xl mt-4">
              CONTINUE
            </button>

            <p className="text-center text-gray-400 text-sm font-medium">
              By continuing, you agree to our <span className="text-emerald-600 underline font-bold">Terms & Privacy Policy</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
