import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { PaymentIcons } from '../components/PaymentIcons';
import { ShieldCheck } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate payment
    alert('Thank you for your purchase!');
    clearCart();
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-display font-black text-3xl mb-8 uppercase text-center">Checkout</h1>
      
      <form onSubmit={handlePayment} className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
             <h3 className="font-bold text-lg">Shipping Address</h3>
          </div>
          
          <div className="space-y-4">
            <input required type="text" placeholder="Full Name" className="w-full border border-gray-300 p-3 rounded focus:border-bijou-pink outline-none transition-colors" />
            <input required type="email" placeholder="Email Address" className="w-full border border-gray-300 p-3 rounded focus:border-bijou-pink outline-none transition-colors" />
            <input required type="text" placeholder="Street Address" className="w-full border border-gray-300 p-3 rounded focus:border-bijou-pink outline-none transition-colors" />
            <div className="grid grid-cols-2 gap-4">
              <input required type="text" placeholder="City" className="w-full border border-gray-300 p-3 rounded focus:border-bijou-pink outline-none transition-colors" />
              <input required type="text" placeholder="Postal Code" className="w-full border border-gray-300 p-3 rounded focus:border-bijou-pink outline-none transition-colors" />
            </div>
            <input required type="tel" placeholder="Phone Number" className="w-full border border-gray-300 p-3 rounded focus:border-bijou-pink outline-none transition-colors" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
            <h3 className="font-bold text-lg mb-6">Payment Details</h3>
            
            <div className="mb-6">
               <p className="text-sm text-gray-500 mb-2">Total Amount</p>
               <p className="text-3xl font-black text-gray-900">R {cartTotal.toFixed(2)}</p>
            </div>

            <div className="mb-6">
               <PaymentIcons light={false} />
            </div>

            <div className="space-y-4">
              <input required type="text" placeholder="Card Number" className="w-full border border-gray-300 p-3 rounded bg-white focus:border-bijou-pink outline-none" />
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="MM/YY" className="w-full border border-gray-300 p-3 rounded bg-white focus:border-bijou-pink outline-none" />
                <input required type="text" placeholder="CVC" className="w-full border border-gray-300 p-3 rounded bg-white focus:border-bijou-pink outline-none" />
              </div>
            </div>
            
            <button type="submit" className="w-full bg-gray-900 text-white font-bold py-4 uppercase tracking-widest hover:bg-bijou-pink transition-colors mt-8 shadow-lg flex items-center justify-center">
              <ShieldCheck size={18} className="mr-2" /> Pay Securely
            </button>
            
            <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center">
               <ShieldCheck size={12} className="mr-1" /> SSL Encrypted Transaction
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};