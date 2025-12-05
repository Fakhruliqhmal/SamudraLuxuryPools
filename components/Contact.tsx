import React from 'react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-900 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl font-serif font-bold text-white mb-6">Start Your Project</h2>
            <p className="text-gray-400 mb-10 text-lg">
              Ready to transform your backyard into a luxury retreat? Contact Samudra Luxury Pools today. 
              Kami boleh buatkan pool yang gempak untuk anda.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-samudra-blue/10 p-3 rounded-full text-samudra-blue">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Call Us</h4>
                  <p className="text-gray-400">+60 12-345 6789</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-samudra-blue/10 p-3 rounded-full text-samudra-blue">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Email</h4>
                  <p className="text-gray-400">hello@samudrapools.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-samudra-blue/10 p-3 rounded-full text-samudra-blue">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold">Office</h4>
                  <p className="text-gray-400">Level 35, Pavilion Tower,<br/>Kuala Lumpur, Malaysia</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-samudra-blue hover:text-white transition-colors text-gray-400"><Instagram className="w-5 h-5"/></a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-samudra-blue hover:text-white transition-colors text-gray-400"><Facebook className="w-5 h-5"/></a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-samudra-blue hover:text-white transition-colors text-gray-400"><Twitter className="w-5 h-5"/></a>
            </div>
          </div>

          {/* Form */}
          <div className="glass-panel p-8 rounded-2xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">First Name</label>
                  <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-samudra-blue transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-samudra-blue transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-samudra-blue transition-colors" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Service Interested In</label>
                <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-samudra-blue transition-colors">
                  <option>New Pool Construction</option>
                  <option>Renovation</option>
                  <option>Maintenance</option>
                  <option>Landscaping</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-samudra-blue transition-colors"></textarea>
              </div>

              <button className="w-full bg-samudra-blue hover:bg-sky-600 text-white font-bold py-4 rounded-lg shadow-lg shadow-samudra-blue/30 transition-all transform hover:-translate-y-1">
                Send Enquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;