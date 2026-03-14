import React from 'react';

const services = [
  { title: "AC Maintenance", img: "/ac.jpg", desc: "Expert AC cleaning, repair, and gas top-up." },
  { title: "Plumbing", img: "/plumbing.jpg", desc: "Pipe fixing, leakage repair, and sanitary installation." },
  { title: "Electrical", img: "/electrical.jpg", desc: "Electrical fitting, fixtures, and emergency repairs." },
  { title: "Painting", img: "/painting.jpg", desc: "High-quality interior and exterior painting services." },
  { title: "Handyman", img: "/handyman.jpg", desc: "Quick fixes, furniture assembly, and mounting." },
  { title: "Civil Works", img: "/civil.jpg", desc: "Renovations, masonry, and floor tiling." },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-2">Our Expertise</h2>
          <h3 className="text-4xl font-extrabold text-slate-900">What We Offer</h3>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">We provide premium technical maintenance services across Dubai and Sharjah with 24/7 support.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h4>
                <p className="text-slate-600 text-sm mb-4">{service.desc}</p>
                <button className="text-blue-600 font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Book Now <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;