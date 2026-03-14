import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white p-2 rounded font-bold">G</div>
              <span className="text-2xl font-bold text-white tracking-tight">GEMPLUS</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Leading technical services provider in Dubai, Sharjah, and Abu Dhabi. We specialize in high-quality home maintenance and emergency repairs.
            </p>
            <div className="flex gap-4">
              {/* Social Media Icons (Placeholders) */}
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-blue-600 transition">FB</a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-blue-600 transition">IG</a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-blue-600 transition">LN</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-blue-500 transition">Home</a></li>
              <li><a href="#about" className="hover:text-blue-500 transition">About Us</a></li>
              <li><a href="#services" className="hover:text-blue-500 transition">Our Services</a></li>
              <li><a href="#contact" className="hover:text-blue-500 transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-center gap-2"><span>→</span> AC Maintenance</li>
              <li className="flex items-center gap-2"><span>→</span> Electrical Works</li>
              <li className="flex items-center gap-2"><span>→</span> Plumbing Services</li>
              <li className="flex items-center gap-2"><span>→</span> Painting & Handyman</li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <span className="text-blue-500 text-xl">📍</span>
                <p>Office 102, Dubai Business Village, <br /> Dubai, UAE</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-500 text-xl">📞</span>
                <p>+971 52 398 0484</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-500 text-xl">📧</span>
                <p>info@gemplustech.com</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest text-slate-500">
          <p>© 2026 Gemplus Technical Services. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;