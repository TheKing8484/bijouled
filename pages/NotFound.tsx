import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="font-display font-black text-9xl text-gray-200">404</h1>
      <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">Page Not Found</h2>
      <p className="text-gray-500 mb-8">The jewel you are looking for seems to be misplaced.</p>
      <Link to="/" className="px-8 py-3 bg-gray-900 text-white font-bold uppercase text-sm hover:bg-bijou-pink transition-colors">
        Back to Home
      </Link>
    </div>
  );
};