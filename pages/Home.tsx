
import React from 'react';
import { MOCK_PRODUCTS, TESTIMONIALS } from '../constants';
import ProductCard from '../components/Product/ProductCard';

const Home: React.FC = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Hero Banner */}
      <section className="bg-emerald-600 pt-8 pb-16 px-4">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between text-white gap-8">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              Fresh Groceries <br />
              <span className="text-yellow-400">Delivered in 10 mins</span>
            </h1>
            <p className="text-emerald-100 text-lg">
              FarMaa brings you the freshest organic produce and daily essentials 
              directly from farm to your kitchen table.
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i}/40/40`} className="w-10 h-10 rounded-full border-2 border-emerald-600" />
                ))}
              </div>
              <p className="text-sm font-medium">Joined by 10k+ happy families</p>
            </div>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" 
              alt="Grocery Basket" 
              className="rounded-3xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Category Icons (Mobile Only) */}
      <section className="container mx-auto px-4 -mt-10">
        <div className="bg-white rounded-2xl shadow-lg p-6 grid grid-cols-4 md:grid-cols-6 gap-4">
          {['Vegetables', 'Fruits', 'Milk', 'Snacks', 'Pantry', 'Breads'].map(cat => (
            <div key={cat} className="flex flex-col items-center space-y-2 cursor-pointer group">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center group-hover:bg-yellow-400 transition-colors">
                 <i className={`fa-solid fa-${cat === 'Vegetables' ? 'carrot' : cat === 'Fruits' ? 'apple-whole' : 'bottle-water'} text-emerald-600 text-xl`}></i>
              </div>
              <span className="text-xs font-bold text-gray-700">{cat}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-gray-800 flex items-center">
            <span className="w-2 h-8 bg-emerald-500 rounded-full mr-3"></span>
            Trending Near You
          </h2>
          <button className="text-emerald-600 font-bold hover:underline">View All</button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {MOCK_PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Ad Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl p-8 flex items-center justify-between text-white overflow-hidden relative">
          <div className="space-y-4 relative z-10">
            <h3 className="text-3xl font-black">GET 50% OFF</h3>
            <p className="text-orange-900 font-bold">On your first organic fruit order</p>
            <button className="bg-emerald-800 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-900 transition shadow-lg">CLAIM NOW</button>
          </div>
          <i className="fa-solid fa-gift text-[180px] text-white/20 absolute -right-10 -bottom-10 rotate-12"></i>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-black text-center mb-12">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
                </div>
                <p className="italic text-gray-600 mb-6 text-lg">"{t.review}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center font-bold text-emerald-700">
                    {t.name[0]}
                  </div>
                  <span className="font-bold text-gray-800">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
