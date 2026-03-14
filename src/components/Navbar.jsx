import React from 'react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Gemplus Logo" className="h-10 w-auto" />
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-slate-800">GEMPLUS</span>
            <span className="text-[10px] font-bold text-blue-600 tracking-widest uppercase -mt-1">Technical Services</span>
          </div>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#services" className="hover:text-blue-600 transition">Services</a>
          <a href="#about" className="hover:text-blue-600 transition">About</a>
          <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
        </div>

        {/* CTA Button */}
        <a href="tel:+971523980484" className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition shadow-md">
          Call: +971 52 398 0484
        </a>
      </div>
    </nav>
  );
};

export default Navbar;