import React from 'react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full flex flex-col md:flex-row h-[calc(100vh-80px)] min-h-[600px]">
      
      {/* Left Side: Sterling Silver */}
      <div className="relative w-full md:w-1/2 h-1/2 md:h-full group overflow-hidden">
        {/* Background Image - High Converting Lifestyle Shot */}
        <img 
          src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2000&auto=format&fit=crop" 
          alt="Woman wearing elegant silver jewelry" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#EBB0A0]/80 to-black/20 md:bg-gradient-to-r md:from-[#EBB0A0]/70 md:to-transparent opacity-90 md:opacity-80"></div>
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center md:items-start md:pl-20 px-6 text-center md:text-left">
          <h2 className="font-display font-black text-4xl md:text-6xl text-white mb-4 drop-shadow-md leading-tight">
            TIMELESS<br/>SILVER
          </h2>
          <p className="font-sans text-white text-lg mb-8 max-w-xs drop-shadow-sm font-medium">
            Elegant, classic designs for the sophisticated collector.
          </p>
          <Link 
            to="/shop/silver"
            className="px-10 py-4 bg-white text-bijou-pink font-display font-bold uppercase tracking-wider text-sm hover:bg-bijou-pink hover:text-white transition-all duration-300 shadow-xl rounded-sm"
          >
            Shop Silver
          </Link>
        </div>
      </div>

      {/* Right Side: Stainless Steel */}
      <div className="relative w-full md:w-1/2 h-1/2 md:h-full group overflow-hidden">
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?q=80&w=2000&auto=format&fit=crop" 
          alt="Model wearing steel jewelry" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-800/80 to-black/20 md:bg-gradient-to-l md:from-slate-700/70 md:to-transparent opacity-90 md:opacity-80"></div>
        
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-center items-center md:items-end md:pr-20 px-6 text-center md:text-right">
          <h2 className="font-display font-black text-4xl md:text-6xl text-white mb-4 drop-shadow-md leading-tight">
            DURABLE<br/>STEEL
          </h2>
          <p className="font-sans text-white text-lg mb-8 max-w-xs drop-shadow-sm font-medium">
            Bold, waterproof, and hypoallergenic styles for every day.
          </p>
          <Link 
            to="/shop/steel"
            className="px-10 py-4 bg-white text-slate-800 font-display font-bold uppercase tracking-wider text-sm hover:bg-slate-700 hover:text-white transition-all duration-300 shadow-xl rounded-sm"
          >
            Shop Steel
          </Link>
        </div>
      </div>

    </section>
  );
};