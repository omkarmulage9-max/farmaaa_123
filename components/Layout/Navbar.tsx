
import React, { useState } from 'react';
import { CATEGORIES } from '../../constants';

const Navbar: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <nav className="bg-emerald-600 text-white shadow-md">
      <div className="container mx-auto px-4 h-12 flex items-center justify-between">
        {/* Categories Scroller */}
        <div className="flex items-center space-x-6 overflow-x-auto scrollbar-hide flex-grow max-w-[70%]">
          {CATEGORIES.map(cat => (
            <button 
              key={cat} 
              className="whitespace-nowrap text-sm font-semibold hover:text-yellow-300 transition-colors uppercase tracking-wider"
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-grow max-w-md hidden md:block">
          <input 
            type="text"
            placeholder="Search for groceries..."
            className="w-full bg-emerald-700/50 border border-emerald-500 rounded-lg py-1.5 pl-10 pr-4 text-sm placeholder-emerald-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-white"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-emerald-200"></i>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
