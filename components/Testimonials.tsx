import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, CheckCircle, MoreHorizontal, ShieldCheck, BadgeCheck } from 'lucide-react';

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg" className="inline-block">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Authority Header */}
        <div className="flex flex-col items-center justify-center mb-16 text-center">
          <div className="flex items-center gap-3 mb-2 bg-gray-50 px-4 py-1.5 rounded-full border border-gray-100">
            <GoogleLogo />
            <span className="font-sans font-bold text-sm text-gray-600">Official Customer Reviews</span>
          </div>
          <h2 className="font-display font-black text-5xl text-gray-900 mb-4">Excellent</h2>
          <div className="flex items-center gap-4">
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={28} className="fill-[#F59E0B] text-[#F59E0B]" />
              ))}
            </div>
            <span className="text-gray-500 text-lg font-medium border-l border-gray-300 pl-4">
              5.01 based on <strong>145 verified reviews</strong>
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, index) => (
            <div key={t.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group hover:-translate-y-1">
               {/* User Header */}
               <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-3">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm ${index % 2 === 0 ? 'bg-orange-500' : 'bg-purple-600'}`}>
                      {t.author.charAt(0)}
                   </div>
                   <div className="flex flex-col">
                     <div className="flex items-center gap-1">
                       <span className="font-bold text-sm text-gray-900">{t.author}</span>
                       <BadgeCheck size={14} className="text-blue-500 fill-blue-500 text-white rounded-full" />
                     </div>
                     <span className="text-[10px] text-gray-400">Verified Buyer</span>
                   </div>
                 </div>
                 <GoogleLogo />
               </div>

               {/* Stars */}
               <div className="flex space-x-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={14} className="fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
               </div>
               
               {/* Content */}
               <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow font-medium">
                 "{t.text}"
               </p>
               
               {/* Verified Footer */}
               <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50 -mx-6 -mb-6 px-6 py-3">
                 <div className="flex items-center text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-100">
                   <ShieldCheck size={12} className="mr-1.5" /> Verified Review
                 </div>
                 <button className="text-gray-300 hover:text-gray-500">
                   <MoreHorizontal size={16} />
                 </button>
               </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <a 
              href="https://www.google.com/search?q=bijouled+pretoria+reviews" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-white text-gray-800 font-bold uppercase text-xs tracking-wider rounded border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-sm"
            >
              Read All 145 Reviews
            </a>
        </div>
      </div>
    </section>
  );
};