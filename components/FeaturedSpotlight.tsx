import React from 'react';
import { Link } from 'react-router-dom';

export const FeaturedSpotlight: React.FC = () => {
  return (
    <section className="py-24 bg-bijou-pinkLight/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/50 skew-x-12 transform origin-top-right"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2 relative group">
             <div className="aspect-[4/5] bg-gray-200 overflow-hidden rounded-sm shadow-2xl relative z-10">
               <img 
                 src="https://images.unsplash.com/photo-1590548777894-3d9cfc289947?q=80&w=1200" 
                 alt="Featured Signet Ring" 
                 className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
               />
             </div>
             {/* Decorative floating image */}
             <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-white p-3 shadow-xl hidden md:block rotate-3 z-20 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                <img 
                  src="https://images.unsplash.com/photo-1622396347101-52591a53c30a?q=80&w=600" 
                  alt="Detail view" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="absolute -top-6 -left-6 w-32 h-32 border-4 border-bijou-pink/30 z-0"></div>
          </div>
          
          <div className="w-full md:w-1/2">
             <span className="text-bijou-pink font-bold tracking-widest uppercase text-xs mb-4 block flex items-center">
               <span className="w-8 h-[2px] bg-bijou-pink mr-3"></span>
               Editor's Pick
             </span>
             <h2 className="font-display font-black text-4xl md:text-6xl text-gray-900 mb-6 leading-none">
               THE MODERN<br/>HEIRLOOM
             </h2>
             <p className="text-gray-600 text-lg mb-8 leading-relaxed font-light max-w-md">
               Our signature Signet Ring collection reimagines history for the contemporary wearer. Crafted in solid Sterling Silver or durable Stainless Steel, each piece is designed to be worn, loved, and passed down.
             </p>
             <div className="flex flex-col sm:flex-row gap-4">
               <Link to="/shop/silver/rings" className="px-8 py-4 bg-gray-900 text-white font-bold uppercase tracking-wider text-sm hover:bg-bijou-pink transition-all duration-300 text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                 Shop Silver Rings
               </Link>
               <Link to="/shop/steel/rings" className="px-8 py-4 border-2 border-gray-900 text-gray-900 font-bold uppercase tracking-wider text-sm hover:bg-gray-900 hover:text-white transition-all duration-300 text-center">
                 Shop Steel Rings
               </Link>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};