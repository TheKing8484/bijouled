import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, User, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../constants';
import { ProductType } from '../types';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center flex-1 md:flex-none md:justify-start">
            <Link to="/" className="font-display font-black text-3xl tracking-widest text-gray-800 flex items-end leading-none">
              BIJOULED<span className="text-bijou-pink text-4xl leading-none">.</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center h-full">
            {NAV_LINKS.map((link) => (
              <div 
                key={link.name} 
                className="relative group h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.type === ProductType.SILVER ? '/shop/silver' : link.type === ProductType.STEEL ? '/shop/steel' : link.href}
                  className={`flex items-center font-display text-sm font-bold uppercase tracking-wide transition-colors duration-200 h-full
                    ${link.type === ProductType.SILVER ? 'text-gray-600 hover:text-bijou-pink' : ''}
                    ${link.type === ProductType.STEEL ? 'text-gray-600 hover:text-bijou-grey' : ''}
                    ${!link.type ? 'text-gray-600 hover:text-black' : ''}
                  `}
                >
                  {link.name}
                  {link.categories && <ChevronDown size={14} className="ml-1 opacity-50" />}
                </Link>

                {/* Dropdown Menu */}
                {link.categories && (
                  <div className="absolute top-full left-0 w-48 bg-white shadow-lg border-t-2 border-transparent group-hover:border-bijou-pink opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="py-2">
                      {link.categories.map((cat) => (
                        <Link 
                          key={cat} 
                          to={`/shop/${link.type?.toLowerCase()}/${cat.toLowerCase()}`}
                          className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-bijou-pink"
                        >
                          {cat}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-400 hover:text-gray-600">
              <Search size={20} />
            </button>
            <Link to="/login" className="hidden sm:block text-gray-400 hover:text-gray-600">
              <User size={20} />
            </Link>
            <Link to="/cart" className="text-gray-800 hover:text-bijou-pink relative transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-bijou-pink text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in h-screen overflow-y-auto pb-20 fixed w-full z-40 left-0">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <div key={link.name}>
                <Link
                  to={link.type === ProductType.SILVER ? '/shop/silver' : link.type === ProductType.STEEL ? '/shop/steel' : link.href}
                  className="block px-3 py-4 text-base font-bold text-gray-700 hover:bg-gray-50 border-l-4 border-transparent hover:border-bijou-pink"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
                {link.categories && (
                   <div className="pl-6 bg-gray-50/50">
                     {link.categories.map(cat => (
                        <Link 
                          key={cat}
                          to={`/shop/${link.type?.toLowerCase()}/${cat.toLowerCase()}`}
                          className="block py-3 text-sm text-gray-500 font-medium"
                          onClick={() => setIsOpen(false)}
                        >
                          {cat}
                        </Link>
                     ))}
                   </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};