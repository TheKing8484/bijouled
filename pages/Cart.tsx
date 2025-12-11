import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PaymentIcons } from '../components/PaymentIcons';

export const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="font-display font-bold text-3xl mb-4 text-gray-900">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added any jewels yet.</p>
        <Link to="/" className="px-8 py-3 bg-bijou-pink text-white font-bold uppercase text-sm hover:bg-bijou-pinkDark transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="font-display font-black text-3xl mb-12 uppercase tracking-wide">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row items-center gap-6 border-b border-gray-100 py-6">
              <div className="w-24 h-24 bg-gray-50 rounded-md overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-gray-900">{item.name}</h3>
                <p className="text-sm text-gray-500">{item.category}</p>
              </div>

              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-600"
                >
                  <Minus size={16} />
                </button>
                <span className="font-bold w-4 text-center">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1 rounded-full hover:bg-gray-100 text-gray-600"
                >
                  <Plus size={16} />
                </button>
              </div>

              <div className="font-bold text-gray-900 min-w-[80px] text-right">
                R {(item.price * item.quantity).toFixed(2)}
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8 rounded-lg sticky top-24 border border-gray-100 shadow-sm">
            <h3 className="font-bold text-xl mb-6">Order Summary</h3>
            
            <div className="flex justify-between mb-4 text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-bold">R {cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4 text-sm">
              <span className="text-gray-600">Shipping</span>
              <span className="text-green-600 font-bold">Free</span>
            </div>
            
            <div className="border-t border-gray-200 my-4"></div>
            
            <div className="flex justify-between mb-8 text-lg font-bold">
              <span>Total</span>
              <span>R {cartTotal.toFixed(2)}</span>
            </div>

            <Link 
              to="/checkout"
              className="w-full flex items-center justify-center px-6 py-4 bg-gray-900 text-white font-bold uppercase tracking-wider hover:bg-bijou-pink transition-colors mb-6 shadow-md"
            >
              Checkout <ArrowRight size={20} className="ml-2" />
            </Link>

            <div className="pt-4 border-t border-gray-100">
               <PaymentIcons light={false} showLabel={true} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};