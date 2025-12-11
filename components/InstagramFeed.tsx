import React from 'react';
import { Instagram } from 'lucide-react';

const IMAGES = [
    "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=400",
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=400",
    "https://images.unsplash.com/photo-1602751584552-8ba420552259?q=80&w=400",
    "https://images.unsplash.com/photo-1630019852942-e5e1237d6d1b?q=80&w=400",
    "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?q=80&w=400"
];

export const InstagramFeed: React.FC = () => {
    return (
        <section className="py-20 bg-white">
             <div className="text-center mb-12">
                <Instagram className="mx-auto mb-4 text-bijou-pink" size={32} />
                <h2 className="font-display font-black text-2xl uppercase tracking-widest text-gray-900 mb-2">@BIJOULED</h2>
                <p className="text-gray-500">Tag us to be featured</p>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-6 border-t border-b border-gray-100">
                {IMAGES.map((src, idx) => (
                    <div key={idx} className="relative aspect-square group overflow-hidden bg-gray-100 border-r border-gray-100 last:border-r-0">
                        <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={`Instagram ${idx}`} />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                            <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" size={24} />
                        </div>
                    </div>
                ))}
             </div>
        </section>
    )
}