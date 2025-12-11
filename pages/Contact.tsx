import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-gray-50 py-16 text-center">
        <h1 className="font-display font-black text-4xl text-gray-900 mb-4">CONTACT US</h1>
        <p className="text-gray-500 max-w-xl mx-auto px-4">
          Have a question about an order, a product, or just want to say hello? We'd love to hear from you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8 lg:col-span-1">
            <h2 className="font-display font-bold text-2xl text-gray-900">Get In Touch</h2>
            
            <div className="flex items-start">
              <div className="w-12 h-12 bg-bijou-pink/10 rounded-full flex items-center justify-center flex-shrink-0 text-bijou-pink mr-4">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                <p className="text-gray-600">012 006 1111</p>
                <p className="text-gray-400 text-sm">Mon-Fri 9am-5pm</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-bijou-grey/10 rounded-full flex items-center justify-center flex-shrink-0 text-bijou-grey mr-4">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                <p className="text-gray-600">hello@bijouled.co.za</p>
                <p className="text-gray-400 text-sm">We reply within 24 hours</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 text-blue-500 mr-4">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Address</h4>
                <p className="text-gray-600">
                  18 Bedford Street,<br/>
                  Clearwater Flyfishing Estate,<br/>
                  Rietvalleirand, Pretoria
                </p>
                <p className="text-gray-400 text-xs mt-1 uppercase font-bold tracking-wider text-rose-500">
                  (Online Store Only - No Walk-ins)
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                  <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-bijou-pink" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input type="email" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-bijou-pink" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-bijou-pink" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea rows={5} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-bijou-pink" placeholder="Write your message here..."></textarea>
              </div>
              <button className="bg-gray-900 text-white px-8 py-4 font-bold uppercase tracking-wider hover:bg-bijou-pink transition-colors w-full md:w-auto">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};