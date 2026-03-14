import React from 'react';

const Home = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-slate-900 overflow-hidden">
      {/* Background Pattern or Image */}
      <div className="absolute inset-0 opacity-30">
        <img src="/hero-bg.jpg" className="w-full h-full object-cover" alt="Maintenance background" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="text-white">
          <span className="bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">Reliable & Professional</span>
          <h1 className="text-5xl md:text-7xl font-black mt-6 leading-tight">
            Premium Home <br /> <span className="text-blue-500">Maintenance</span>
          </h1>
          <p className="text-slate-300 mt-6 text-lg max-w-md">
            Dubai's leading technical services provider. We fix everything from AC to Electrical systems with expert precision.
          </p>
          <div className="flex gap-4 mt-10">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg transition">Our Services</button>
            <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl font-bold transition">Contact Us</button>
          </div>
        </div>
        
        {/* Feature Box */}
        <div className="hidden md:grid grid-cols-2 gap-4">
          <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10">
            <h5 className="text-3xl font-bold text-blue-500">24/7</h5>
            <p className="text-slate-400 text-sm">Emergency Support</p>
          </div>
          <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 mt-8">
            <h5 className="text-3xl font-bold text-blue-500">100%</h5>
            <p className="text-slate-400 text-sm">Satisfaction Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
