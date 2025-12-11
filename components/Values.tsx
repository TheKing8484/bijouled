import React from 'react';
import { Truck, ShieldCheck, Heart } from 'lucide-react';

export const Values: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6">
            <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-bijou-pink">
              <ShieldCheck size={32} />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">Authentic Quality</h3>
            <p className="text-gray-500 text-sm">Genuine 925 Sterling Silver and high-grade 316L Stainless Steel.</p>
          </div>
          <div className="p-6 border-l-0 md:border-l border-r-0 md:border-r border-gray-200">
            <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-bijou-grey">
              <Truck size={32} />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">Reliable Shipping</h3>
            <p className="text-gray-500 text-sm">Fast and secure delivery across South Africa.</p>
          </div>
          <div className="p-6">
            <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-rose-400">
              <Heart size={32} />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">Made with Love</h3>
            <p className="text-gray-500 text-sm">Hand-picked designs curated for your unique style.</p>
          </div>
        </div>
      </div>
    </section>
  );
};