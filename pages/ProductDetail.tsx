import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Check, ShoppingBag, ArrowLeft, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { ProductType } from '../types';
import { PaymentIcons } from '../components/PaymentIcons';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState<string>('');

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <button onClick={() => navigate('/')} className="text-bijou-pink hover:underline">Return Home</button>
      </div>
    );
  }

  const isSilver = product.type === ProductType.SILVER;
  const themeColor = isSilver ? 'text-bijou-pink' : 'text-slate-600';
  const btnColor = isSilver ? 'bg-bijou-pink hover:bg-bijou-pinkDark' : 'bg-slate-600 hover:bg-slate-800';
  const badgeColor = isSilver ? 'bg-bijou-pink/10 text-bijou-pink' : 'bg-slate-100 text-slate-600';

  // Initialize selected image if not set
  if (!selectedImage && product.image) {
    setSelectedImage(product.image);
  }

  // Handle HTML description
  const formattedDescription = product.description.replace(/\n/g, '<br />');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-gray-500 hover:text-gray-900 mb-8 transition-colors group"
      >
        <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <div className="space-y-6">
          <div className="relative aspect-square bg-gray-50 overflow-hidden">
            <img 
              src={selectedImage || product.image} 
              alt={product.name} 
              className="w-full h-full object-contain p-8 mix-blend-multiply transition-transform duration-500 hover:scale-105 cursor-zoom-in"
            />
          </div>
          {product.additionalImages && product.additionalImages.length > 0 && (
            <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
              <button 
                onClick={() => setSelectedImage(product.image)}
                className={`flex-shrink-0 w-24 h-24 border bg-gray-50 ${selectedImage === product.image ? 'border-gray-900' : 'border-transparent hover:border-gray-300'}`}
              >
                <img src={product.image} className="w-full h-full object-contain p-2 mix-blend-multiply" alt="Main View" />
              </button>
              {product.additionalImages.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`flex-shrink-0 w-24 h-24 border bg-gray-50 ${selectedImage === img ? 'border-gray-900' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img src={img} className="w-full h-full object-contain p-2 mix-blend-multiply" alt={`View ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className={`inline-block self-start px-3 py-1 text-xs font-bold uppercase tracking-widest mb-6 ${badgeColor}`}>
            {isSilver ? 'Sterling Silver Collection' : 'Stainless Steel Collection'}
          </div>
          
          <h1 className="font-display font-black text-3xl md:text-5xl text-gray-900 mb-4 leading-tight">
            {product.name}
          </h1>
          
          <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
             <div className={`text-3xl font-bold ${themeColor}`}>
              R {product.price.toFixed(2)}
            </div>
            <div className="text-right">
               <div className="text-green-600 text-xs font-bold flex items-center justify-end uppercase tracking-wide mb-1">
                 <Check size={14} className="mr-1"/> In Stock
               </div>
               <div className="text-gray-400 text-xs">Ready to ship</div>
            </div>
          </div>

          <div 
            className="prose prose-lg text-gray-500 mb-10 leading-relaxed font-light"
            dangerouslySetInnerHTML={{ __html: formattedDescription }}
          />

          <div className="space-y-4 mb-10">
            <button 
              onClick={() => addToCart(product)}
              className={`w-full py-4 px-8 flex items-center justify-center text-white font-bold uppercase tracking-widest transition-all duration-300 ${btnColor} shadow-lg hover:shadow-xl transform hover:-translate-y-1`}
            >
              <ShoppingBag className="mr-2" size={20} />
              Add to Cart
            </button>
          </div>

          {/* Trust Badges */}
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
             <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center text-sm text-gray-600">
                   <Truck size={18} className="mr-3 text-gray-400" /> Fast Delivery
                </div>
                <div className="flex items-center text-sm text-gray-600">
                   <RotateCcw size={18} className="mr-3 text-gray-400" /> Easy Returns
                </div>
                <div className="flex items-center text-sm text-gray-600">
                   <ShieldCheck size={18} className="mr-3 text-gray-400" /> 1 Year Warranty
                </div>
                <div className="flex items-center text-sm text-gray-600">
                   <Check size={18} className="mr-3 text-gray-400" /> Authenticity Guaranteed
                </div>
             </div>
             <div className="border-t border-gray-200 pt-4">
               <PaymentIcons light={false} />
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};