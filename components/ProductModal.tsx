import React from 'react';
import { X, ShoppingBag, Check } from 'lucide-react';
import { Product, ProductType } from '../types';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!isOpen) return null;

  const isSilver = product.type === ProductType.SILVER;
  const themeColor = isSilver ? 'text-bijou-pink' : 'text-slate-600';
  const btnColor = isSilver ? 'bg-bijou-pink hover:bg-bijou-pinkDark' : 'bg-slate-600 hover:bg-slate-800';
  const badgeColor = isSilver ? 'bg-bijou-pink/10 text-bijou-pink' : 'bg-slate-100 text-slate-600';

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity backdrop-blur-sm" 
        onClick={onClose}
      ></div>

      <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform overflow-hidden bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-4xl border-t-4 border-b-4 border-transparent">
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 z-10 p-2 bg-white/80 rounded-full"
          >
            <X size={24} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Image Side */}
            <div className="relative aspect-square md:aspect-auto md:h-full bg-gray-100">
              <img 
                src={product.image} 
                alt={product.name} 
                className="h-full w-full object-cover"
              />
            </div>

            {/* Content Side */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className={`inline-block self-start px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${badgeColor}`}>
                {isSilver ? 'Sterling Silver Collection' : 'Stainless Steel Collection'}
              </div>
              
              <h2 className="font-display font-black text-3xl md:text-4xl text-gray-900 mb-2">
                {product.name}
              </h2>
              
              <p className="text-gray-400 uppercase tracking-widest text-sm mb-6">
                {product.category}
              </p>

              <div className={`text-3xl font-bold mb-6 ${themeColor}`}>
                R {product.price.toFixed(2)}
              </div>

              <div className="prose prose-sm text-gray-500 mb-8">
                <p>{product.description}</p>
              </div>

              {/* Attributes (Fake) */}
              <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                <div>
                  <span className="block text-gray-400 font-bold text-xs uppercase">Material</span>
                  <span className="text-gray-900">{isSilver ? '925 Sterling Silver' : '316L Stainless Steel'}</span>
                </div>
                <div>
                  <span className="block text-gray-400 font-bold text-xs uppercase">Availability</span>
                  <span className="text-green-600 flex items-center"><Check size={14} className="mr-1"/> In Stock</span>
                </div>
              </div>

              <button 
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className={`w-full py-4 px-8 flex items-center justify-center text-white font-bold uppercase tracking-widest transition-all duration-300 ${btnColor}`}
              >
                <ShoppingBag className="mr-2" size={20} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};