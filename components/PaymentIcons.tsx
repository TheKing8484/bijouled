import React from 'react';
import { Lock } from 'lucide-react';

export const PaymentIcons: React.FC<{ light?: boolean, showLabel?: boolean }> = ({ light = false, showLabel = true }) => {
  const textColor = light ? 'text-gray-900' : 'text-gray-500';

  return (
    <div className="flex flex-col gap-3">
      {showLabel && (
        <div className={`flex items-center text-[10px] font-bold uppercase tracking-widest ${textColor} opacity-80`}>
          <Lock size={10} className="mr-1.5" /> Guaranteed Safe & Secure Checkout
        </div>
      )}
      <div className="flex flex-wrap gap-2 items-center opacity-90 grayscale hover:grayscale-0 transition-all duration-500">
        
        {/* Visa */}
        <div className="h-8 w-12 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center p-1" title="Visa">
          <svg viewBox="0 0 36 11" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <path fill="#1434CB" d="M12.2 0L8.7 10.8H6.4L9 3.6l-3.9 7.2H2.7L8.6 0h3.6zm4.9 3.2c.7 0 1.2.3 1.2.9 0 1.7-2.3 2.1-2.3 3.1 0 .4.4.7 1.2.7.9 0 1.6-.3 2.1-.7l.3 1.5c-.5.3-1.6.7-2.7.7-2.3 0-3.8-1.1-3.8-3 0-2.6 3.6-2.8 3.6-3.8 0-.3-.4-.5-1-.5-1.1 0-1.8.3-2.4.6l-.4-1.5c.6-.4 1.8-.7 3.2-.7H33L36 0h-2.4l-1.9 8.2c-.3 1.2-1.3 2.6-2.5 2.6H27l-.1-.5L29.5.5h2.4l-1.3 6.6c.3 0 .7.1 1 .1.2 0 .4 0 .5-.1l.1-.6L33.7.5h-1.5zm-14 7.6l-1.4-7c0-.2 0-.3-.3-.4-.7-.4-1.7-.6-2.3-.6l.1.6.6.1c.9.2 1 .7 1.2 1.3l1.9 7 2.2-1z" />
          </svg>
        </div>

        {/* Mastercard */}
        <div className="h-8 w-12 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center p-1" title="Mastercard">
          <svg viewBox="0 0 24 18" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <path fill="#EB001B" d="M14.5 9c0-1.9-.9-3.7-2.3-4.8C11 3.2 9.6 2.6 8 2.6c-4.4 0-8 3.6-8 8s3.6 8 8 8c1.6 0 3-.6 4.2-1.6 1.4-1.2 2.3-2.9 2.3-4.8z" />
            <path fill="#F79E1B" d="M23.5 9c0 4.4-3.6 8-8 8-1.6 0-3-.6-4.2-1.6 1.4-1.2 2.3-2.9 2.3-4.8 0-1.9-.9-3.7-2.3-4.8 1.2-1 2.6-1.6 4.2-1.6 4.4 0 8 3.6 8 8z" />
            <path fill="#FF5F00" d="M12.2 4.2c1.4 1.2 2.3 2.9 2.3 4.8 0 1.9-.9 3.7-2.3 4.8-1.4-1.2-2.3-2.9-2.3-4.8 0-1.9.9-3.7 2.3-4.8z" />
          </svg>
        </div>

        {/* PayFast */}
        <div className="h-8 w-14 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center p-1" title="PayFast">
           <span className="font-black text-xs text-[#E31E24] tracking-tighter">Pay<span className="text-[#333333]">Fast</span></span>
        </div>

        {/* Apple Pay */}
        <div className="h-8 w-12 bg-white border border-gray-200 rounded shadow-sm flex items-center justify-center p-1" title="Apple Pay">
          <svg viewBox="0 0 38 16" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
             <path d="M5.8 6.5C5.8 4.2 7.6 3.1 9.7 3c-.5-1.1-1.6-1.8-3-1.8-1.3 0-2.5.7-2.9 1.8-.3-.1-.6-.2-.9-.2-2.1 0-3.3 1.5-3.3 3.6 0 2.3 1.5 3.9 3.6 3.9 1 0 1.9-.4 2.5-1 0 .2.1.3.1.4h2.2v-4c0-2.3-2-3.2-4.1-3.2-1.6 0-2.7.5-3.4 1.1l.6 1.4c.5-.4 1.4-.8 2.6-.8 1.1 0 1.9.5 1.9 1.5v.2c-.3-.1-.7-.2-1.2-.2-1.9 0-3.1.9-3.1 2.3 0 1.3 1 2.1 2.4 2.1 1 0 1.8-.6 2.1-1.3.1.5.6.8 1.2.8h.6V6.5h-.6zM3.8 8.8c0-.7.7-1.1 1.7-1.1.2 0 .5 0 .7.1v2.1c-.2.4-.7.6-1.2.6-.8-.1-1.2-.7-1.2-1.7zM12.9 1.6h-2.3v9.2h2.3V1.6zM22.3 6.6c0-1.6-1.1-2.7-2.5-2.7-1.2 0-2.1.8-2.4 1.9V5.9h-2.2v4.9h2.2V7.7c0-1.1.7-1.7 1.5-1.7.9 0 1.2.6 1.2 1.5v3.3h2.2V6.6zM27.5 13.9c1.6 0 2.5-.7 3.1-1.8l2.2-6.2h-2.4l-1.1 3.9-1.2-3.9h-2.4l2.3 6c-.3.7-.8.9-1.4.9h-.3v1.1h1.2z" fill="black"/>
          </svg>
        </div>

      </div>
    </div>
  );
};