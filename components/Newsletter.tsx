import React from 'react';

export const Newsletter: React.FC = () => {
    return (
        <section className="py-24 bg-gray-900 text-white text-center px-4 relative overflow-hidden">
             {/* Decorative circle */}
             <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full pointer-events-none"></div>

             <div className="max-w-2xl mx-auto relative z-10">
                 <h2 className="font-display font-black text-3xl md:text-5xl mb-6 uppercase tracking-tight">Join the Club</h2>
                 <p className="text-gray-400 mb-10 text-lg font-light leading-relaxed">
                   Subscribe to receive updates, access to exclusive deals, and more.
                 </p>
                 <div className="flex flex-col sm:flex-row gap-4">
                     <input 
                       type="email" 
                       placeholder="Enter your email" 
                       className="flex-1 bg-white/10 border border-white/20 text-white px-6 py-4 focus:outline-none focus:border-bijou-pink focus:bg-white/20 transition-all rounded-sm placeholder-gray-400" 
                     />
                     <button className="bg-bijou-pink text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-gray-900 transition-colors rounded-sm shadow-lg">
                       Subscribe
                     </button>
                 </div>
                 <p className="text-xs text-gray-600 mt-6">By signing up, you agree to our Terms and Privacy Policy.</p>
             </div>
        </section>
    )
}