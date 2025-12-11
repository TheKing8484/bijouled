import React from 'react';
import { ArrowRight } from 'lucide-react';

export const CollectionBanners: React.FC = () => {
  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Steel / Trendy Banner */}
        <div className="relative h-64 overflow-hidden group bg-slate-100 flex items-center justify-between px-8 border border-slate-200">
          <div className="z-10 relative">
            <h3 className="font-display font-black text-3xl text-slate-800 mb-2">INSTAGRAM<br/>FAVOURITES</h3>
            <p className="text-slate-500 mb-4 font-sans text-sm">Seen it on social? Shop the trend.</p>
            <button className="flex items-center text-slate-800 font-bold uppercase text-sm border-b-2 border-slate-800 pb-1 hover:text-slate-600 hover:border-slate-600 transition-colors">
              View Collection <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-slate-200 to-transparent"></div>
           {/* Abstract shape decoration */}
           <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-slate-300 rounded-full opacity-20"></div>
        </div>

        {/* Silver / Classic Banner */}
        <div className="relative h-64 overflow-hidden group bg-bijou-pinkLight flex items-center justify-between px-8 border border-bijou-pink/20">
          <div className="z-10 relative">
            <h3 className="font-display font-black text-3xl text-bijou-pinkDark mb-2">THE CLASSIC<br/>COLLECTION</h3>
            <p className="text-rose-400 mb-4 font-sans text-sm">Heirlooms for tomorrow.</p>
            <button className="flex items-center text-bijou-pinkDark font-bold uppercase text-sm border-b-2 border-bijou-pinkDark pb-1 hover:text-rose-400 hover:border-rose-400 transition-colors">
              Discover More <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-white/40 to-transparent"></div>
          {/* Abstract shape decoration */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-bijou-pink rounded-full opacity-10"></div>
        </div>

      </div>
    </section>
  );
};