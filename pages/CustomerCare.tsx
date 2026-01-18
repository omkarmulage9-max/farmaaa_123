
import React, { useState } from 'react';

const CustomerCare: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl font-black text-gray-900">How can we help?</h1>
        <p className="text-gray-500 text-lg font-medium">Our super-fast support team is here for you 24/7</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {[
          { icon: 'comments', title: 'Live Chat', desc: 'Average response: 2 mins' },
          { icon: 'phone', title: 'Call Us', desc: '+91 1800-FARMAA' },
          { icon: 'envelope', title: 'Email', desc: 'help@farmaa.in' }
        ].map(item => (
          <div key={item.title} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center hover:shadow-xl transition-all group">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-600 transition-colors">
              <i className={`fa-solid fa-${item.icon} text-emerald-600 text-2xl group-hover:text-white`}></i>
            </div>
            <h3 className="font-black text-xl text-gray-800 mb-2">{item.title}</h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-50">
        <div className="md:w-1/3 bg-emerald-600 p-12 text-white flex flex-col justify-center">
          <h2 className="text-3xl font-black mb-6">Report a Bug</h2>
          <p className="text-emerald-100 font-medium">Found something glitchy? Let us know and we'll fix it immediately!</p>
          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-4">
               <i className="fa-solid fa-shield-halved text-2xl text-yellow-400"></i>
               <span className="text-sm font-bold">Encrypted & Secure</span>
            </div>
          </div>
        </div>

        <div className="md:w-2/3 p-12">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
               <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-4xl">
                 <i className="fa-solid fa-check"></i>
               </div>
               <h3 className="text-2xl font-black text-gray-900">Thank You!</h3>
               <p className="text-gray-500 font-medium">Your report has been received. Our engineering team is looking into it.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase mb-2 tracking-widest">Report Title</label>
                <input 
                  required
                  type="text" 
                  placeholder="e.g. App crashes on checkout" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase mb-2 tracking-widest">Description</label>
                <textarea 
                  required
                  rows={4} 
                  placeholder="Tell us what happened..." 
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                ></textarea>
              </div>
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase mb-2 tracking-widest">Screenshot (Optional)</label>
                <div className="relative group cursor-pointer">
                  <input type="file" className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                  <div className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-400 group-hover:border-emerald-300 group-hover:text-emerald-500 transition">
                    <i className="fa-solid fa-cloud-arrow-up text-3xl mb-2"></i>
                    <span className="text-sm font-bold">Click or Drag to Upload</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-emerald-700 transition shadow-xl">
                SUBMIT REPORT
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerCare;
