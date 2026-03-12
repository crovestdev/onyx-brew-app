import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ShoppingBag, MapPin, ChevronDown, Plus, ShoppingCart } from 'lucide-react';
import { PRODUCTS, SPECIAL_EDITIONS } from '../constants';

export const Coffee = () => {
  const [filter, setFilter] = useState('All');

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.roast === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto w-full px-6 lg:px-20 py-8"
    >
      {/* Hero Section */}
      <div className="mb-10">
        <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden group">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAUYIZSfxe6gcFyjYyaRj0zteB6Rt_QK1ZIPGbNy7tfiqvYSi58vL3P7ijZ5lbQEw5R7J5f1x8Uekh0TD2YpwF_zr8RqTeQYKEWz3Z9lETOIWW8MOVnKbWAQIIjSm38IkLb840iWZzWSLUOWU0SF-GMOt5ow7gBUOK_DShDi908VMO8dzf5ujq0dPw5JCBni6i0gcQLgqNVum__fqNinXN2pwEALvOYMOvWz3gUoYqJW3h7WwFcwN2zYc-GZYpJ5cTWgyOz2BWzYnY")' }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-bg-dark/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8">
            <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Premium Selection</span>
            <h1 className="text-white text-4xl md:text-5xl font-extrabold tracking-tight">Our Coffee</h1>
            <p className="text-slate-300 mt-2 max-w-lg text-sm md:text-base">Ethically sourced, artisanal roasts delivered from the world's most renowned origins directly to your cup.</p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-hide">
        <button 
          onClick={() => setFilter('All')}
          className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg px-5 font-bold text-sm transition-all ${
            filter === 'All' ? 'bg-primary text-bg-dark shadow-lg shadow-primary/20' : 'bg-slate-200 dark:bg-primary/10 text-slate-700 dark:text-slate-200'
          }`}
        >
          All Roasts
        </button>
        {['Light', 'Medium', 'Dark'].map((roast) => (
          <button 
            key={roast}
            onClick={() => setFilter(roast)}
            className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg border border-transparent hover:border-primary/30 px-5 font-semibold text-sm transition-all ${
              filter === roast ? 'bg-primary text-bg-dark shadow-lg shadow-primary/20' : 'bg-slate-200 dark:bg-primary/10 text-slate-700 dark:text-slate-200'
            }`}
          >
            {roast}
            <ChevronDown className="w-4 h-4" />
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Sort by:</span>
          <button className="text-sm font-bold text-primary flex items-center gap-1">
            Newest <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <motion.div 
            layout
            key={product.id}
            className="group flex flex-col bg-white dark:bg-white/5 rounded-xl border border-slate-200 dark:border-primary/10 overflow-hidden hover:shadow-2xl hover:shadow-primary/5 transition-all"
          >
            <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src={product.image}
                referrerPolicy="no-referrer"
              />
              {product.isBestseller && (
                <div className="absolute top-4 left-4 bg-primary text-bg-dark text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">Bestseller</div>
              )}
              {product.isLimited && (
                <div className="absolute top-4 left-4 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-tighter">Limited</div>
              )}
            </div>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-slate-900 dark:text-slate-100 font-bold text-lg leading-tight">{product.name}</h3>
                <p className="text-primary font-bold">${product.price.toFixed(2)}</p>
              </div>
              <p className="text-primary/80 text-xs font-bold uppercase tracking-widest mb-3">{product.notes} | {product.roast} Roast</p>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm mb-6">
                <MapPin className="w-4 h-4" />
                <span>{product.location}</span>
              </div>
              <button className="mt-auto w-full py-3 bg-slate-900 dark:bg-primary hover:bg-slate-800 dark:hover:bg-primary/90 text-white dark:text-bg-dark font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Special Edition Section */}
      <div className="mt-20">
        <div className="flex items-center justify-between mb-8 border-b border-primary/20 pb-4">
          <h2 className="text-slate-900 dark:text-slate-100 text-2xl font-bold tracking-tight">Limited Gold Edition</h2>
          <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
            View All Specials <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPECIAL_EDITIONS.map((special) => (
            <div key={special.id} className="flex flex-col md:flex-row gap-6 bg-primary/5 border border-primary/20 p-6 rounded-xl hover:bg-primary/10 transition-colors">
              <div className="w-full md:w-1/3 aspect-square rounded-lg overflow-hidden bg-slate-800">
                <img 
                  className="w-full h-full object-cover" 
                  src={special.image}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-primary font-bold text-xs uppercase tracking-tighter mb-1">Estate Series</span>
                <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold mb-2">{special.name}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed line-clamp-2">{special.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <p className="text-primary font-bold text-lg">${special.price.toFixed(2)}</p>
                  <button className="p-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-bg-dark transition-all">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ArrowRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);
