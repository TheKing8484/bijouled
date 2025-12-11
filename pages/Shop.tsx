import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { ProductType } from '../types';
import { Filter, X, ChevronRight, SlidersHorizontal } from 'lucide-react';

const PRICE_RANGES = [
  { id: 'under-300', label: 'Under R300', min: 0, max: 300 },
  { id: '300-500', label: 'R300 - R500', min: 300, max: 500 },
  { id: '500-800', label: 'R500 - R800', min: 500, max: 800 },
  { id: '800-plus', label: 'R800 +', min: 800, max: 100000 },
];

export const Shop: React.FC = () => {
  const { metal, category } = useParams<{ metal?: string; category?: string }>();
  const navigate = useNavigate();
  
  // Local state for filters
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Normalize current params
  const currentMetal = metal?.toLowerCase() || 'all';
  const currentCategory = category?.toLowerCase() || 'all';

  // Determine styling based on metal context
  const isSilver = currentMetal === 'silver';
  const isSteel = currentMetal === 'steel';
  const activeColorClass = isSilver ? 'text-bijou-pink border-bijou-pink' : isSteel ? 'text-slate-600 border-slate-600' : 'text-gray-900 border-gray-900';
  const checkboxColorClass = isSilver ? 'text-bijou-pink focus:ring-bijou-pink' : isSteel ? 'text-slate-600 focus:ring-slate-500' : 'text-gray-900 focus:ring-gray-900';

  // Toggle Price Filter
  const togglePriceFilter = (rangeId: string) => {
    setSelectedPriceRanges(prev => 
      prev.includes(rangeId) ? prev.filter(id => id !== rangeId) : [...prev, rangeId]
    );
  };

  // Helper to handle navigation
  const handleNav = (targetMetal: string, targetCategory: string) => {
    navigate(`/shop/${targetMetal.toLowerCase()}/${targetCategory.toLowerCase() === 'all' ? '' : targetCategory.toLowerCase()}`);
    setIsMobileMenuOpen(false);
  };

  // Filtering Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // 1. Metal Filter
    if (currentMetal !== 'all') {
      const metalEnum = currentMetal.toUpperCase() as ProductType;
      if (product.type !== metalEnum) return false;
    }

    // 2. Category Filter
    if (currentCategory !== 'all') {
      if (product.category.toLowerCase() !== currentCategory) return false;
    }

    // 3. Price Filter
    if (selectedPriceRanges.length > 0) {
      const matchesPrice = selectedPriceRanges.some(rangeId => {
        const range = PRICE_RANGES.find(r => r.id === rangeId);
        if (!range) return false;
        return product.price >= range.min && product.price < range.max;
      });
      if (!matchesPrice) return false;
    }

    return true;
  });

  const pageTitle = `${currentMetal === 'all' ? 'All Jewelry' : currentMetal === 'silver' ? 'Sterling Silver' : 'Stainless Steel'}`;

  // Sidebar Component (Reused for Desktop & Mobile)
  const FilterSidebar = () => (
    <div className="space-y-10">
      
      {/* Metal Filter */}
      <div>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest mb-4 text-gray-900">Collection</h3>
        <div className="space-y-2">
          {['All', 'Silver', 'Steel'].map((m) => (
            <button
              key={m}
              onClick={() => handleNav(m, currentCategory)}
              className={`block w-full text-left text-sm transition-colors ${currentMetal === m.toLowerCase() ? `font-bold ${activeColorClass.split(' ')[0]}` : 'text-gray-500 hover:text-gray-900'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest mb-4 text-gray-900">Category</h3>
        <div className="space-y-2">
          <button
             onClick={() => handleNav(currentMetal, 'all')}
             className={`block w-full text-left text-sm transition-colors ${currentCategory === 'all' ? `font-bold ${activeColorClass.split(' ')[0]}` : 'text-gray-500 hover:text-gray-900'}`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleNav(currentMetal, cat.filterValue)}
              className={`block w-full text-left text-sm transition-colors ${currentCategory === cat.filterValue.toLowerCase() ? `font-bold ${activeColorClass.split(' ')[0]}` : 'text-gray-500 hover:text-gray-900'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="font-display font-bold text-sm uppercase tracking-widest mb-4 text-gray-900">Price</h3>
        <div className="space-y-3">
          {PRICE_RANGES.map((range) => (
            <label key={range.id} className="flex items-center cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedPriceRanges.includes(range.id)}
                onChange={() => togglePriceFilter(range.id)}
                className={`w-4 h-4 border-gray-300 rounded focus:ring-0 ${checkboxColorClass}`}
              />
              <span className={`ml-3 text-sm text-gray-500 group-hover:text-gray-900 transition-colors ${selectedPriceRanges.includes(range.id) ? 'font-medium text-gray-900' : ''}`}>
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      
      {/* Header & Breadcrumbs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-8 border-b border-gray-100">
        <div>
          <div className="flex items-center text-xs text-gray-400 mb-2 uppercase tracking-wide">
            <Link to="/" className="hover:text-gray-900">Home</Link>
            <ChevronRight size={12} className="mx-2" />
            <span className="text-gray-900 font-bold">{currentMetal}</span>
            {currentCategory !== 'all' && (
              <>
                <ChevronRight size={12} className="mx-2" />
                <span>{currentCategory}</span>
              </>
            )}
          </div>
          <h1 className="font-display font-black text-3xl md:text-4xl text-gray-900 uppercase tracking-tight">
            {pageTitle}
          </h1>
        </div>
        
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="mt-4 md:mt-0 flex items-center md:hidden px-4 py-2 border border-gray-300 rounded text-sm font-bold uppercase text-gray-700 hover:bg-gray-50"
        >
          <SlidersHorizontal size={16} className="mr-2" /> Filters
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24">
            <FilterSidebar />
          </div>
        </aside>

        {/* Mobile Sidebar Drawer */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
            <div className="absolute inset-y-0 left-0 w-3/4 max-w-xs bg-white shadow-xl p-6 overflow-y-auto animate-fade-in-left">
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-display font-bold text-xl uppercase tracking-widest">Filters</h2>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X size={24} className="text-gray-500" />
                </button>
              </div>
              <FilterSidebar />
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 w-full bg-gray-900 text-white py-3 font-bold uppercase text-sm tracking-wider"
              >
                Show Results
              </button>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1">
          {/* Top Categories (Mobile Only - Horizontal Scroll) */}
          <div className="lg:hidden mb-8 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 flex gap-3">
             <button
               onClick={() => handleNav(currentMetal, 'all')}
               className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border ${currentCategory === 'all' ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500'}`}
             >
               All
             </button>
             {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => handleNav(currentMetal, cat.filterValue)}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider border ${currentCategory === cat.filterValue.toLowerCase() ? (isSilver ? 'bg-bijou-pink border-bijou-pink text-white' : 'bg-gray-900 border-gray-900 text-white') : 'border-gray-200 text-gray-500'}`}
                >
                  {cat.name}
                </button>
             ))}
          </div>

          {/* Results Count */}
          <div className="mb-6 text-sm text-gray-500 font-medium">
            Showing {filteredProducts.length} results
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-lg border border-gray-100 flex flex-col items-center">
              <Filter size={48} className="text-gray-300 mb-4" />
              <h3 className="font-display text-xl text-gray-600 mb-2">No products found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your filters to see more results.</p>
              <button 
                onClick={() => { setSelectedPriceRanges([]); handleNav('all', 'all'); }} 
                className="px-8 py-3 bg-gray-900 text-white font-bold uppercase text-sm hover:bg-gray-800 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};