import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';

export const VisitUs: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Map / Image Placeholder */}
          <div className="relative h-[400px] bg-gray-200 rounded-lg overflow-hidden shadow-lg group">
             <img 
               src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1600&auto=format&fit=crop" 
               alt="Bijouled Store Interior" 
               className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full font-bold text-gray-800 shadow-lg flex items-center animate-bounce">
                  <MapPin className="mr-2 text-bijou-pink" size={20}/> Pretoria, South Africa
                </span>
             </div>
          </div>

          {/* Info */}
          <div className="lg:pl-10">
            <h2 className="font-display font-black text-3xl md:text-4xl text-gray-900 mb-6 uppercase">
              Visit Our Store
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Experience the sparkle in person. Our boutique offers a personalized shopping experience where you can try on our latest silver and steel collections.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-bijou-pink/10 rounded-full flex items-center justify-center flex-shrink-0 text-bijou-pink mr-4">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Address</h4>
                  <p className="text-gray-600 text-sm">
                    18 Bedford Street,<br/>
                    Clearwater Flyfishing Estate,<br/>
                    Rietvalleirand, Pretoria
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-bijou-grey/10 rounded-full flex items-center justify-center flex-shrink-0 text-bijou-grey mr-4">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Opening Hours</h4>
                  <p className="text-gray-600 text-sm">
                    Monday - Friday: 09:00 - 17:00<br/>
                    Saturday: 09:00 - 13:00<br/>
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 text-blue-500 mr-4">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Contact</h4>
                  <p className="text-gray-600 text-sm">
                    012 006 1111
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=18+Bedford+Street+Clearwater+Flyfishing+Estate+Rietvalleirand+Pretoria" 
                target="_blank" 
                rel="noreferrer"
                className="inline-block px-8 py-3 bg-gray-900 text-white font-bold uppercase text-sm tracking-wider hover:bg-bijou-pink transition-colors shadow-md"
              >
                Get Directions
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};