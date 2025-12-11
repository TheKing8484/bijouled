import React from 'react';
import { Values } from '../components/Values';

export const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="relative bg-gray-900 py-32 text-center">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2000" 
            alt="Jewelry workshop" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-6">OUR STORY</h1>
          <p className="text-gray-300 text-lg md:text-xl font-light">Crafting timeless elegance for the modern soul.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="prose prose-lg mx-auto text-gray-500">
          <p className="lead font-display text-2xl text-gray-800 font-bold mb-8">
            Bijouled was founded on a simple belief: luxury should be accessible, and quality should never be compromised.
          </p>
          <p className="mb-6">
            Nestled in the heart of Pretoria, South Africa, Bijouled has grown from a passion project into a beloved destination for jewelry lovers. We specialize in two distinct worlds: the timeless, heirloom-quality elegance of <strong>Sterling Silver</strong>, and the bold, resilient modernity of <strong>Stainless Steel</strong>.
          </p>
          
          <h3 className="font-display font-bold text-gray-900 text-xl mt-12 mb-4">Our Mission</h3>
          <p className="mb-6">
            We believe that jewelry is more than just an accessory. It is a form of expression, a memory keeper, and a daily reminder of your own unique shine. Whether you are looking for a delicate silver ring to mark a special occasion or a waterproof steel necklace for your daily adventures, we have curated a collection that speaks to you.
          </p>
          
          <h3 className="font-display font-bold text-gray-900 text-xl mt-8 mb-4">Our Commitment</h3>
          <p>
            Our commitment goes beyond beautiful designs. We are dedicated to providing an exceptional shopping experience, from our easy-to-navigate online store to our personalized customer service. Welcome to the Bijouled family.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 py-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
               <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-xl">
                  <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1000" className="w-full h-full object-cover"/>
               </div>
               <div>
                  <h2 className="font-display font-black text-3xl text-gray-900 mb-6">THE BIJOULED PROMISE</h2>
                  <ul className="space-y-6">
                     <li className="flex items-start">
                        <div className="h-2 w-2 mt-2 rounded-full bg-bijou-pink mr-4 flex-shrink-0"></div>
                        <p className="text-gray-600"><strong>Authenticity:</strong> Every silver piece is genuine 925 Sterling Silver.</p>
                     </li>
                     <li className="flex items-start">
                        <div className="h-2 w-2 mt-2 rounded-full bg-bijou-pink mr-4 flex-shrink-0"></div>
                        <p className="text-gray-600"><strong>Durability:</strong> Our Stainless Steel collection is water-resistant and tarnish-free.</p>
                     </li>
                     <li className="flex items-start">
                        <div className="h-2 w-2 mt-2 rounded-full bg-bijou-pink mr-4 flex-shrink-0"></div>
                        <p className="text-gray-600"><strong>Care:</strong> We carefully inspect every item before it reaches your hands.</p>
                     </li>
                  </ul>
               </div>
            </div>
         </div>
      </div>

      <Values />
    </div>
  );
};