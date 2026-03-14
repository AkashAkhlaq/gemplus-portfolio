import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Left Side: Image/Graphics */}
          <div className="w-full md:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1581092921461-7d65507b3594?auto=format&fit=crop&q=80&w=800" 
                alt="Technical Team" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-2xl shadow-xl z-20">
              <p className="text-4xl font-black italic">10+</p>
              <p className="text-sm font-bold uppercase tracking-tighter leading-tight">Years of <br /> Excellence</p>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="w-full md:w-1/2">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">About Gemplus</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 leading-tight mb-6">
              Leading Technical & Maintenance <br /> 
              <span className="text-blue-600">Experts in Dubai</span>
            </h3>
            
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Gemplus Technical Services is a premier maintenance company dedicated to providing high-quality technical solutions. We understand the importance of a well-maintained home or office in the UAE's climate.
            </p>

            {/* Core Values / Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-blue-600 text-xl font-bold">✓</span>
                <span className="font-semibold text-slate-700 text-sm">Qualified Technicians</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-blue-600 text-xl font-bold">✓</span>
                <span className="font-semibold text-slate-700 text-sm">24/7 Availability</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-blue-600 text-xl font-bold">✓</span>
                <span className="font-semibold text-slate-700 text-sm">Best Price Guarantee</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-blue-600 text-xl font-bold">✓</span>
                <span className="font-semibold text-slate-700 text-sm">Quality Materials</span>
              </div>
            </div>

            <p className="text-slate-500 italic border-l-4 border-blue-600 pl-4 mb-8">
              "Our mission is to simplify maintenance for property owners, ensuring every job is done right the first time."
            </p>

            <button className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-600 transition duration-300">
              Learn More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;