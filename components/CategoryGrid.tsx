import React from 'react';
import { CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';

export const CategoryGrid: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-bold text-2xl text-center mb-12 uppercase tracking-widest text-gray-900">
          Browse by Category
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link to={`/shop/all/${cat.filterValue.toLowerCase()}`} key={cat.name} className="group cursor-pointer">
              <div className="relative aspect-square rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-bijou-pink transition-all duration-300">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
              </div>
              <h3 className="text-center font-display font-bold text-sm uppercase tracking-wide group-hover:text-bijou-pink transition-colors">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};