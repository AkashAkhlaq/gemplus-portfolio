import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Contact Info */}
          <div className="p-10 md:p-16 text-white flex flex-col justify-center bg-blue-600">
            <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-blue-100 mb-10 text-lg">
              Have an emergency? Or need a yearly maintenance contract? Drop us a message and our team will call you back in 15 minutes.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">📍</div>
                <div>
                  <p className="text-sm text-blue-100 uppercase font-bold tracking-wider">Location</p>
                  <p className="font-semibold text-lg">Dubai, UAE</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">📞</div>
                <div>
                  <p className="text-sm text-blue-100 uppercase font-bold tracking-wider">Phone</p>
                  <p className="font-semibold text-lg">+971 52 398 0484</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-10 md:p-16 bg-white text-slate-800">
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Full Name</label>
                <input type="text" placeholder="John Doe" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Service Required</label>
                <select className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                  <option>AC Repair</option>
                  <option>Plumbing</option>
                  <option>Electrical</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Message</label>
                <textarea rows="4" placeholder="How can we help?" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none"></textarea>
              </div>
              <button className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg">
                Send Inquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
