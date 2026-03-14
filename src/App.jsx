import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Phone, Mail, Facebook, 
  ArrowRight, MessageSquare, Clock, 
  CheckCircle2, MapPin, 
  ShieldCheck, Trophy
} from 'lucide-react';

// --- LOCAL ASSETS ---
import acSiteImg from "./assets/ac-site.jpg";
import doorWorkImg from "./assets/door-work.jpg";
import roadWorkImg from "./assets/road-work.jpg";
import tileWorkImg from "./assets/tile-work.jpg";
import kitchenVideo from "./assets/kitchen-video.mp4";
import paintingVideo from "./assets/painting-video.mp4";

// --- CONFIGURATION ---
const phoneNumber = "+971523980484";
const whatsappLink = `https://wa.me/${phoneNumber.replace('+', '')}`;
const facebookLink = "https://www.facebook.com/share/1ArTyPTMo2/?mibextid=wwXIfr";
const logoUrl = "/logo.jpg";
const companyName = "Gemplus Technical Services LLC";
const companyAddress = "Dubai, United Arab Emirates";

const servicesData = [
  { id: "ac-maintenance", t: "AC Maintenance", p: acSiteImg, d: "Deep coil cleaning and gas top-up." },
  { id: "plumbing", t: "Professional Plumbing", p: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800", d: "Leak detection and heater repair." },
  { id: "electrical", t: "Electrical Services", p: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2070", d: "Wiring and DB dressing solutions." },
  { id: "painting", t: "Villa Painting", p: doorWorkImg, d: "Interior and exterior wall finishes." },
  { id: "handyman", t: "Handyman Services", p: roadWorkImg, d: "TV mounting and furniture assembly." },
  { id: "civil-works", t: "Masonry & Tiling", p: tileWorkImg, d: "Tile fixing and bathroom renovation." }
];

// --- NAVBAR ---
const Navbar = () => (
  <nav className="fixed w-full z-[100] bg-white/95 backdrop-blur-md border-b-4 border-red-600 px-4 md:px-10 lg:px-16 py-3 flex justify-between items-center shadow-lg">
    <Link to="/" className="flex items-center gap-2">
      <img src={logoUrl} alt="Logo" className="h-10 md:h-14 w-auto rounded border border-gray-100" />
      <div className="flex flex-col">
        <h1 className="text-sm md:text-xl font-black text-black uppercase italic leading-none">Gemplus</h1>
        <p className="text-[6px] md:text-[8px] font-bold text-red-600 tracking-widest uppercase">Technical Services LLC</p>
      </div>
    </Link>
    <div className="hidden lg:flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-700">
      {['Home', 'About', 'Services', 'Work'].map((item) => (
        <a key={item} href={item === 'Home' ? '/' : `#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-red-600 transition-colors relative group">
          {item}
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
        </a>
      ))}
    </div>
    <a href={`tel:${phoneNumber}`} className="bg-black text-white px-4 md:px-6 py-2 md:py-2.5 rounded-xl text-[9px] md:text-[10px] font-black shadow-lg hover:bg-red-600 transition-all border-b-4 border-yellow-500">CALL EXPERT</a>
  </nav>
);

const HomePage = () => (
  <main className="overflow-x-hidden">
    {/* HERO SECTION */}
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center px-4 bg-black pt-20">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070" className="w-full h-full object-cover opacity-40" alt="Work BG" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
      </div>
      <div className="relative z-10 w-full max-w-5xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-block bg-red-600 text-white px-4 py-2 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest mb-6 border border-yellow-500 shadow-xl">#1 Maintenance Team in Dubai</span>
          <h1 className="text-3xl md:text-8xl font-black text-white uppercase italic tracking-tighter leading-[1.1] mb-6 md:mb-8">
            GEMPLUS <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-yellow-500 to-white">TECHNICAL</span> SERVICES
          </h1>
          <p className="text-gray-300 text-xs md:text-xl mb-8 md:mb-10 max-w-2xl mx-auto italic px-2">High-quality technical solutions for your home and office by {companyName}.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
            <a href="#services" className="w-full sm:w-auto bg-yellow-500 text-black px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-white transition-all text-center">Our Services</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-[#25D366] text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase flex items-center justify-center gap-2 hover:scale-105 transition-transform"><MessageSquare size={18}/> WhatsApp</a>
          </div>
        </motion.div>
      </div>
    </section>

    {/* ABOUT SECTION */}
    <section id="about" className="py-16 md:py-24 px-4 md:px-6 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="relative px-2">
          <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800" className="rounded-[2rem] md:rounded-[3rem] shadow-2xl border-[6px] md:border-[10px] border-slate-50 w-full" alt="Team" />
          <div className="absolute -bottom-4 -right-2 md:-right-6 bg-red-600 text-white p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-xl border-4 border-yellow-500">
            <h4 className="text-2xl md:text-4xl font-black italic leading-none">10+</h4>
            <p className="text-[7px] md:text-[9px] font-bold uppercase tracking-tighter">Years in Dubai</p>
          </div>
        </div>
        <div className="mt-8 lg:mt-0 text-center lg:text-left px-2">
          <span className="text-red-600 font-black uppercase text-[10px] mb-4 block tracking-widest">About Our Company</span>
          <h2 className="text-3xl md:text-6xl font-black text-black uppercase italic tracking-tighter mb-6 md:mb-8 leading-none">Who We Are.</h2>
          <p className="text-gray-500 text-sm md:text-lg italic mb-8 leading-relaxed">{companyName} is a licensed technical services firm providing top-notch facility management across the UAE.</p>
          <div className="grid grid-cols-2 gap-4 text-left">
            {['Expert Staff', '24/7 Support', 'Quality Warranty', 'Fair Pricing'].map((t, i) => (
              <div key={i} className="flex items-center gap-2 font-black text-[8px] md:text-[10px] uppercase text-slate-700 tracking-widest"><CheckCircle2 size={14} className="text-red-600 shrink-0"/> {t}</div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* SERVICES */}
    <section id="services" className="py-16 md:py-24 bg-slate-50 px-4 md:px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto text-center mb-12 md:mb-16">
        <h3 className="text-3xl md:text-5xl font-black text-black uppercase italic tracking-tighter">Our Services</h3>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {servicesData.map((s) => (
          <Link key={s.id} to={`/service/${s.id}`} className="group bg-white p-2 rounded-[2rem] md:rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all border border-slate-100 block overflow-hidden">
            <div className="h-52 md:h-60 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden relative">
              <img src={s.p} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={s.t} />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
            </div>
            <div className="p-6 md:p-8 text-center">
              <h4 className="text-lg md:text-xl font-black text-black uppercase italic mb-2">{s.t}</h4>
              <p className="text-gray-400 text-[10px] md:text-xs italic mb-6">{s.d}</p>
              <div className="text-red-600 font-black text-[9px] uppercase tracking-[0.2em] flex items-center justify-center gap-2">Details <ArrowRight size={14}/></div>
            </div>
          </Link>
        ))}
      </div>
    </section>

    {/* WORK SECTION */}
    <section id="work" className="py-16 md:py-24 bg-white px-4 md:px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h3 className="text-3xl md:text-5xl font-black text-black uppercase italic tracking-tighter">Recent Site Work</h3>
        <p className="text-red-600 font-bold mt-2 uppercase tracking-widest text-[9px] md:text-[10px]">Real Projects • Real Results</p>
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {/* Videos */}
        <div className="h-72 md:h-96 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative border-4 border-black">
          <video src={kitchenVideo} className="w-full h-full object-cover" autoPlay muted loop playsInline />
          <div className="absolute top-4 right-4 bg-red-600 text-white text-[7px] font-black px-3 py-1 rounded-full uppercase">Project 01</div>
        </div>
        <div className="h-72 md:h-96 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative border-4 border-black">
          <video src={paintingVideo} className="w-full h-full object-cover" autoPlay muted loop playsInline />
          <div className="absolute top-4 right-4 bg-red-600 text-white text-[7px] font-black px-3 py-1 rounded-full uppercase">Project 02</div>
        </div>
        {/* Images */}
        {[doorWorkImg, roadWorkImg, tileWorkImg, acSiteImg].map((img, i) => (
          <div key={i} className="h-72 md:h-96 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-slate-50 hover:border-red-600 transition-all group">
            <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Work" />
          </div>
        ))}
      </div>
    </section>

    {/* CONTACT SECTION */}
    <section id="contact" className="py-16 md:py-24 px-4 md:px-6 bg-slate-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-10">
        <div className="bg-black p-6 md:p-16 rounded-[2.5rem] md:rounded-[4rem] text-white shadow-3xl border-b-8 border-red-600">
          <h2 className="text-3xl md:text-5xl font-black mb-8 md:mb-10 italic uppercase tracking-tighter text-center lg:text-left">Get In Touch.</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input required type="text" placeholder="Name" className="w-full p-4 md:p-5 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 outline-none focus:border-red-600 font-bold text-sm" />
            <input required type="tel" placeholder="Mobile" className="w-full p-4 md:p-5 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 outline-none focus:border-red-600 font-bold text-sm" />
            <textarea placeholder="Message..." rows="4" className="w-full p-4 md:p-5 bg-white/5 rounded-xl md:rounded-2xl border border-white/10 outline-none focus:border-red-600 font-bold text-sm"></textarea>
            <button type="submit" className="w-full bg-red-600 text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase text-[10px] md:text-xs shadow-xl hover:bg-yellow-500 hover:text-black transition-all">Send Request</button>
          </form>
        </div>
        <div className="rounded-[2.5rem] md:rounded-[4rem] overflow-hidden border-[8px] md:border-[15px] border-white h-72 md:h-full min-h-[300px] shadow-sm">
          <iframe title="map" src="https://www.google.com/maps/embed?..." width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"></iframe>
        </div>
      </div>
    </section>
  </main>
);

const Footer = () => (
  <footer className="bg-black text-white pt-16 pb-32 md:pb-12 px-4 md:px-6 border-t-4 border-red-600">
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 md:mb-16">
      <div className="sm:col-span-2 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-3 mb-6">
          <img src={logoUrl} className="h-10 md:h-12 w-auto rounded bg-white p-1" alt="Logo" />
          <div className="text-left">
            <h2 className="text-lg md:text-xl font-black uppercase italic leading-none">Gemplus</h2>
            <p className="text-[7px] md:text-[8px] font-bold text-red-600 tracking-widest uppercase">Technical Services LLC</p>
          </div>
        </div>
        <p className="text-gray-500 text-xs md:text-sm italic max-w-sm mx-auto sm:mx-0">Premium technical maintenance across Dubai since 2015.</p>
        <div className="mt-8 flex justify-center sm:justify-start gap-4">
          <a href={facebookLink} target="_blank" rel="noreferrer" className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-red-600 transition-all border border-white/10"><Facebook size={18}/></a>
        </div>
      </div>
      <div className="hidden sm:block">
        <h4 className="text-[9px] md:text-[10px] font-black uppercase text-red-600 mb-6 tracking-widest">Our Services</h4>
        <ul className="text-gray-400 text-[9px] md:text-[10px] space-y-3 font-black uppercase tracking-widest">
          {servicesData.map(s => <li key={s.id}><Link to={`/service/${s.id}`} className="hover:text-white transition-all">{s.t}</Link></li>)}
        </ul>
      </div>
      <div className="text-center sm:text-left">
        <h4 className="text-[9px] md:text-[10px] font-black uppercase text-red-600 mb-6 tracking-widest">Contact Info</h4>
        <div className="text-gray-400 text-[9px] md:text-[10px] space-y-4 font-black uppercase tracking-widest italic">
          <p className="flex items-center justify-center sm:justify-start gap-3"><MapPin size={14} className="text-red-600 shrink-0"/> {companyAddress}</p>
          <a href={`tel:${phoneNumber}`} className="flex items-center justify-center sm:justify-start gap-3 hover:text-white transition-colors"><Phone size={14} className="text-red-600 shrink-0"/> {phoneNumber}</a>
          <p className="flex items-center justify-center sm:justify-start gap-3"><Mail size={14} className="text-red-600 shrink-0"/> info@gemplustech.ae</p>
        </div>
      </div>
    </div>
    <p className="text-center text-[7px] md:text-[8px] font-black text-gray-700 uppercase tracking-[0.3em] pt-8 border-t border-white/5">© 2026 {companyName}.</p>
  </footer>
);

const ServiceDetail = () => {
  const { id } = useParams();
  const service = servicesData.find(s => s.id === id);
  if (!service) return <div className="h-screen flex items-center justify-center font-black">Service Not Found</div>;
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-24 pb-32 md:pb-20 bg-white">
      <div className="relative h-[35vh] md:h-[60vh] overflow-hidden mx-2 md:mx-4 rounded-[2rem] md:rounded-[3rem] shadow-2xl border-4 border-black">
        <img src={service.p} className="w-full h-full object-cover" alt={service.t}/>
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center px-4">
          <h1 className="text-2xl md:text-8xl font-black text-white uppercase italic tracking-tighter text-center">{service.t}</h1>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid lg:grid-cols-2 gap-12 md:gap-16">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-black uppercase italic mb-6">Service Overview</h2>
          <p className="text-gray-500 text-lg md:text-xl italic leading-relaxed mb-6">Expert {service.t} solutions in Dubai by {companyName}.</p>
          <ul className="space-y-4">
            {['Certified Professionals', 'Guaranteed Satisfaction', 'Original Parts Only'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 font-bold text-slate-700 uppercase text-[10px] md:text-xs"><CheckCircle2 className="text-red-600 shrink-0" size={16} /> {item}</li>
            ))}
          </ul>
        </div>
        <div className="bg-black text-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] shadow-3xl text-center border-t-8 border-red-600">
          <h4 className="text-xl md:text-2xl font-black mb-6 md:mb-8 italic">Ready to Fix?</h4>
          <div className="flex flex-col gap-4 px-2">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="bg-[#25D366] py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase text-[10px] md:text-[11px] shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-95"><MessageSquare size={18}/> WhatsApp</a>
            <a href={`tel:${phoneNumber}`} className="bg-red-600 py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase text-[10px] md:text-[11px] shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-95"><Phone size={18}/> Call Now</a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
    else {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <Router>
    <ScrollToTop />
    <div className="font-sans text-slate-900 bg-white selection:bg-red-600 selection:text-white scroll-smooth antialiased">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service/:id" element={<ServiceDetail />} />
      </Routes>
      <Footer />
      {/* MOBILE STICKY BUTTONS - PRO LEVEL SHADOW & PADDING */}
      <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 p-3 flex gap-3 z-[200] lg:hidden shadow-[0_-10px_30px_rgba(0,0,0,0.1)] pb-safe">
        <a href={`tel:${phoneNumber}`} className="flex-1 bg-black text-white flex items-center justify-center gap-2 py-4 rounded-xl font-black text-[10px] uppercase border-b-4 border-yellow-500 active:scale-95 transition-all">CALL</a>
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="flex-1 bg-[#25D366] text-white flex items-center justify-center gap-2 py-4 rounded-xl font-black text-[10px] uppercase active:scale-95 transition-all">WHATSAPP</a>
      </div>
    </div>
  </Router>
);

export default App;