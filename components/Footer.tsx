import React from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { PaymentIcons } from './PaymentIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-20 pb-10" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1">
             <a href="#" className="font-display font-black text-2xl tracking-widest text-gray-800">
              BIJOULED<span className="text-bijou-pink">.</span>
            </a>
            <div className="mt-8 space-y-4 text-sm text-gray-500">
              <p className="flex items-start">
                <MapPin size={18} className="mr-3 mt-1 flex-shrink-0 text-bijou-pink" />
                <span>
                  18 Bedford Street,<br />
                  Clearwater Flyfishing Estate,<br />
                  Rietvalleirand, Pretoria
                </span>
              </p>
              <p className="flex items-center">
                <Phone size={18} className="mr-3 flex-shrink-0 text-bijou-pink" />
                <a href="tel:0120061111" className="hover:text-gray-900 transition-colors">012 006 1111</a>
              </p>
              <p className="flex items-start">
                <Clock size={18} className="mr-3 mt-1 flex-shrink-0 text-bijou-pink" />
                <span>
                  <strong>Support Hours:</strong><br/>
                  Mon - Fri: 09:00 - 17:00<br/>
                  Sat: 09:00 - 13:00
                </span>
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Collections</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-medium">
              <li><a href="#" className="hover:text-bijou-pink transition-colors">Sterling Silver</a></li>
              <li><a href="#" className="hover:text-slate-600 transition-colors">Stainless Steel</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Best Sellers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-medium">
              <li><a href="#" className="hover:text-gray-900 transition-colors">Shipping Information</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Returns & Exchange</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Track Order</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-4">Join our list for exclusive offers and updates.</p>
            <div className="flex mb-6">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="flex-1 bg-gray-50 border-b border-gray-300 px-0 py-2 text-sm focus:outline-none focus:border-bijou-pink transition-colors"
              />
              <button className="text-gray-900 font-bold uppercase text-xs hover:text-bijou-pink transition-colors ml-2">
                Sign Up
              </button>
            </div>
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-bijou-pink transition-colors"><Instagram size={20}/></a>
              <a href="#" className="hover:text-blue-600 transition-colors"><Facebook size={20}/></a>
              <a href="#" className="hover:text-gray-900 transition-colors"><Mail size={20}/></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-400 font-medium">© 2024 Bijouled Jewelry. Pretoria, South Africa.</p>
          <PaymentIcons light />
        </div>
      </div>
    </footer>
  );
};