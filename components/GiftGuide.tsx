import React from 'react';
import { Link } from 'react-router-dom';

export const GiftGuide: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-black text-3xl text-center mb-12 uppercase tracking-tight text-gray-900">
          The Gift Edit
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {/* Card 1 */}
           <Link to="/shop/all" className="relative h-[450px] group overflow-hidden cursor-pointer block">
             <img src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800" alt="Gifts under R500" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 transition-opacity"></div>
             <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-display font-bold text-2xl mb-2">Gifts Under R500</h3>
                <span className="underline decoration-2 underline-offset-4 hover:text-bijou-pink transition-colors uppercase text-sm font-bold tracking-wider">Shop Now</span>
             </div>
           </Link>
           {/* Card 2 */}
           <Link to="/shop/silver" className="relative h-[450px] group overflow-hidden cursor-pointer block">
             <img src="https://images.unsplash.com/photo-1602751584552-8ba420552259?q=80&w=800" alt="Silver Staples" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 transition-opacity"></div>
             <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-display font-bold text-2xl mb-2">Silver Staples</h3>
                <span className="underline decoration-2 underline-offset-4 hover:text-bijou-pink transition-colors uppercase text-sm font-bold tracking-wider">Shop Silver</span>
             </div>
           </Link>
           {/* Card 3 */}
           <Link to="/shop/steel" className="relative h-[450px] group overflow-hidden cursor-pointer block">
             <img src="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?q=80&w=800" alt="The Steel Edit" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 transition-opacity"></div>
             <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-display font-bold text-2xl mb-2">The Steel Edit</h3>
                <span className="underline decoration-2 underline-offset-4 hover:text-bijou-pink transition-colors uppercase text-sm font-bold tracking-wider">Shop Steel</span>
             </div>
           </Link>
        </div>
      </div>
    </section>
  )
}