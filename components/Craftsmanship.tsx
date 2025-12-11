import React from 'react';

export const Craftsmanship: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 order-2 md:order-1">
                <h2 className="font-display font-black text-3xl md:text-5xl text-gray-900 mb-6 leading-tight">
                    MASTERFUL<br/>CRAFTSMANSHIP
                </h2>
                <div className="space-y-10">
                    <div className="flex gap-6">
                        <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center font-display font-bold text-2xl text-bijou-pink flex-shrink-0 shadow-sm">1</div>
                        <div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">Ethical Sourcing</h3>
                            <p className="text-gray-500 leading-relaxed font-light">We strictly source our Sterling Silver and Stainless Steel from certified ethical suppliers who share our commitment to sustainability and fair labor practices.</p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center font-display font-bold text-2xl text-bijou-pink flex-shrink-0 shadow-sm">2</div>
                        <div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">Precision Design</h3>
                            <p className="text-gray-500 leading-relaxed font-light">Every curve, clasp, and setting is 3D modeled for precision and then hand-finished by expert jewelers to ensure a comfortable fit that stands the test of time.</p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center font-display font-bold text-2xl text-bijou-pink flex-shrink-0 shadow-sm">3</div>
                        <div>
                            <h3 className="font-bold text-xl text-gray-900 mb-2">Triple-Check Quality</h3>
                            <p className="text-gray-500 leading-relaxed font-light">Each piece undergoes a rigorous 3-step inspection process—material testing, structural integrity check, and final polish—before it is packaged in our signature boxes.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="relative group">
                    <div className="absolute inset-0 bg-bijou-pink transform translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-5 group-hover:translate-y-5"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1590548777894-3d9cfc289947?q=80&w=1000" 
                        alt="Jewelry Making Process" 
                        className="relative z-10 w-full h-auto object-cover shadow-xl grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 shadow-lg z-20 hidden md:block">
                       <span className="block text-4xl font-black text-gray-900 mb-1">10+</span>
                       <span className="block text-xs uppercase font-bold tracking-widest text-gray-500">Years of<br/>Experience</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};