import React from 'react';
import { Product, ProductType } from '../types';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const isSilver = product.type === ProductType.SILVER;

  // Visual logic based on type
  const cardBorder = isSilver ? 'border-bijou-pink/30 hover:border-bijou-pink' : 'border-slate-200 hover:border-slate-400';
  const cardBg = isSilver ? 'hover:bg-bijou-pinkLight/30' : 'hover:bg-slate-50';
  const badgeColor = isSilver ? 'bg-bijou-pink text-white' : 'bg-slate-200 text-slate-700';
  const btnColor = isSilver 
    ? 'bg-bijou-pink hover:bg-bijou-pinkDark text-white' 
    : 'bg-bijou-grey hover:bg-bijou-greyDark text-white';
  const priceColor = isSilver ? 'text-bijou-pinkDark' : 'text-slate-600';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product page
    addToCart(product);
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className={`group relative bg-white border ${cardBorder} transition-all duration-300 p-4 flex flex-col ${cardBg} cursor-pointer h-full`}
    >
      
      {/* Category Badge */}
      <div className={`absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold uppercase tracking-wide ${badgeColor}`}>
        {isSilver ? 'Sterling Silver' : 'Stainless Steel'}
      </div>

      {/* Image */}
      <div className="relative aspect-square overflow-hidden mb-4 bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Quick Add Button (Desktop Sticky) */}
        <button 
          onClick={handleAddToCart}
          className={`absolute bottom-4 right-4 p-3 rounded-full shadow-md transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ${btnColor} z-20`}
          aria-label="Add to cart"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Details */}
      <div className="flex flex-col flex-grow text-center">
        <h3 className="font-display font-bold text-gray-900 text-lg mb-1 leading-tight group-hover:text-gray-600 transition-colors line-clamp-2">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
          {product.category}
        </p>
        <div className={`mt-auto font-sans font-bold text-xl ${priceColor}`}>
          R {product.price.toFixed(2)}
        </div>
      </div>
      
      {/* Mobile-only static Add Button */}
      <div className="md:hidden mt-4">
        <button 
          onClick={handleAddToCart}
          className={`w-full py-3 font-bold text-sm uppercase tracking-wide ${btnColor}`}
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
};