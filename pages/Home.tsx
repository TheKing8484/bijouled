import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { CategoryGrid } from '../components/CategoryGrid';
import { ProductCard } from '../components/ProductCard';
import { Testimonials } from '../components/Testimonials';
import { Values } from '../components/Values';
import { GiftGuide } from '../components/GiftGuide';
import { InstagramFeed } from '../components/InstagramFeed';
import { Newsletter } from '../components/Newsletter';
import { FeaturedSpotlight } from '../components/FeaturedSpotlight';
import { Craftsmanship } from '../components/Craftsmanship';
import { CollectionBanners } from '../components/CollectionBanners';
import { PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';
import { ProductType } from '../types';

export const Home: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'silver' | 'steel'>('all');

  // Filter products based on state for Trending section
  const filteredProducts = PRODUCTS.filter(p => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'silver') return p.type === ProductType.SILVER;
    if (activeFilter === 'steel') return p.type === ProductType.STEEL;
    return true;
  }).slice(0, 8); // Show first 8 matching products

  // Best sellers selection (Mix of silver and steel)
  // Selecting specific indices for a curated look
  const bestSellers = [
    PRODUCTS[0], // Silver Bangle
    PRODUCTS[4], // Silver Bee Studs
    PRODUCTS.find(p => p.id === "ST-002"), // Steel Signet
    PRODUCTS.find(p => p.id === "ST-005")  // Steel Chain
  ].filter((p): p is typeof PRODUCTS[0] => !!p);

  const activeClass = "bg-gray-900 text-white border-gray-900";
  const inactiveClass = "bg-white text-gray-500 border-gray-200 hover:border-gray-400 hover:text-gray-900";

  return (
    <>
      <Hero />
      
      <Values />

      <CategoryGrid />
      
      {/* Collection Banners - Added for visual variety */}
      <CollectionBanners />
      
      {/* Craftsmanship Section */}
      <Craftsmanship />
      
      {/* Featured Spotlight Section */}
      <FeaturedSpotlight />

      {/* NEW: Best Sellers Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto bg-white border-t border-gray-100">
        <div className="flex justify-between items-end mb-12">
           <div>
             <h2 className="font-display font-black text-3xl text-gray-900 mb-2 uppercase tracking-tight">Best Sellers</h2>
             <p className="text-gray-500">Our most coveted pieces this season.</p>
           </div>
           <Link to="/shop/all" className="hidden md:block font-bold text-sm uppercase tracking-wider border-b-2 border-gray-900 pb-1 hover:text-bijou-pink hover:border-bijou-pink transition-colors">Shop All</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {bestSellers.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
            />
          ))}
        </div>
        <div className="text-center mt-12 md:hidden">
            <Link to="/shop/all" className="font-bold text-sm uppercase tracking-wider border-b-2 border-gray-900 pb-1">Shop All</Link>
        </div>
      </section>

      {/* FILTERABLE COLLECTION SECTION (Trending Now) */}
      <section className="py-24 px-4 max-w-7xl mx-auto bg-gray-50 min-h-[800px]">
        <div className="text-center mb-12">
          <h2 className="font-display font-black text-3xl md:text-4xl text-gray-900 mb-4 uppercase tracking-tight">
            Trending Now
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Discover our handpicked favorites, from timeless Sterling Silver pieces to durable Stainless Steel essentials.
          </p>
        </div>

        {/* Filter Tool */}
        <div className="flex justify-center gap-4 mb-16">
          <button 
            onClick={() => setActiveFilter('all')}
            className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider border transition-all duration-300 transform hover:-translate-y-1 ${activeFilter === 'all' ? activeClass : inactiveClass}`}
          >
            All Collection
          </button>
          <button 
            onClick={() => setActiveFilter('silver')}
            className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider border transition-all duration-300 transform hover:-translate-y-1 ${activeFilter === 'silver' ? 'bg-bijou-pink text-white border-bijou-pink' : inactiveClass}`}
          >
            Sterling Silver
          </button>
          <button 
            onClick={() => setActiveFilter('steel')}
            className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider border transition-all duration-300 transform hover:-translate-y-1 ${activeFilter === 'steel' ? 'bg-slate-600 text-white border-slate-600' : inactiveClass}`}
          >
            Stainless Steel
          </button>
        </div>
        
        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 animate-fade-in">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
            />
          ))}
        </div>

        <div className="text-center mt-16">
           <Link 
             to={activeFilter === 'all' ? '/shop/all' : `/shop/${activeFilter}`} 
             className="inline-block border-b-2 border-gray-900 pb-1 text-gray-900 font-bold uppercase tracking-widest hover:text-bijou-pink hover:border-bijou-pink transition-colors"
           >
             View All {activeFilter === 'all' ? 'Products' : activeFilter}
           </Link>
        </div>
      </section>

      {/* Gift Guide Section */}
      <GiftGuide />

      {/* Featured Collections Split Banner */}
      <section className="py-10 bg-white">
        <div className="text-center mb-10 pt-10">
           <h2 className="font-display font-bold text-3xl text-gray-800 uppercase tracking-widest">Collections</h2>
           <div className="w-24 h-1 bg-bijou-pink mx-auto mt-4"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 min-h-[300px]">
            <Link to="/shop/all/bracelets" className="relative group overflow-hidden h-64 md:h-[400px] block">
              <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Bracelets" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white font-display font-black text-2xl uppercase tracking-widest border-b-2 border-transparent group-hover:border-white transition-all pb-1">Bracelets</h3>
              </div>
            </Link>
            <Link to="/shop/all/earrings" className="relative group overflow-hidden h-64 md:h-[400px] block">
              <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Earrings" />
              <div className="absolute inset-0 bg-bijou-pink/40 group-hover:bg-bijou-pink/50 transition-colors"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white font-display font-black text-2xl uppercase tracking-widest border-b-2 border-transparent group-hover:border-white transition-all pb-1">Earrings</h3>
              </div>
            </Link>
            <Link to="/shop/all/necklaces" className="relative group overflow-hidden h-64 md:h-[400px] block">
              <img src="https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=600" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Necklaces" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white font-display font-black text-2xl uppercase tracking-widest border-b-2 border-transparent group-hover:border-white transition-all pb-1">Necklaces</h3>
              </div>
            </Link>
            <Link to="/shop/all/rings" className="relative group overflow-hidden h-64 md:h-[400px] block">
              <img src="https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?q=80&w=600" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Rings" />
              <div className="absolute inset-0 bg-bijou-pink/40 group-hover:bg-bijou-pink/50 transition-colors"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white font-display font-black text-2xl uppercase tracking-widest border-b-2 border-transparent group-hover:border-white transition-all pb-1">Rings</h3>
              </div>
            </Link>
        </div>
      </section>

      {/* Inspirational Banner */}
      <section className="relative py-24 bg-gray-900 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2000" className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Inspirational background" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
            <h3 className="font-display font-bold text-2xl text-white/80 mb-2 tracking-wider">Life isn't perfect, but</h3>
            <h2 className="font-display font-black text-4xl md:text-6xl text-white mb-8">YOUR JEWELLERY CAN BE</h2>
            <Link to="/shop/all" className="bg-white text-gray-900 px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-bijou-pink hover:text-white transition-all duration-300 shadow-lg">Shop The Collection</Link>
        </div>
      </section>

      <InstagramFeed />

      <Testimonials />

      <Newsletter />
    </>
  );
};