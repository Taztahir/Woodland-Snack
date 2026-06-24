import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Leaf, Zap } from 'lucide-react';

export default function Hero({ activeCategory, setActiveCategory, items, onAddToCart, onOrderClick }) {
  const categories = [
    { id: 'Crisps', label: 'Crisps' },
    { id: 'Burger', label: 'Burger' },
    { id: 'Berries', label: 'Berries' },
    { id: 'FruitChips', label: 'Fruit Chips' },
  ];

  const currentItem = items[activeCategory];

  return (
    <section id="hero" className="relative pt-8 pb-16 md:py-20 overflow-hidden bg-bg-cream/20">
      
      {/* Background organic shape */}
      <div className="absolute right-[-10%] top-[10%] w-[50%] h-[60%] bg-primary-medium/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute left-[-10%] bottom-[10%] w-[40%] h-[50%] bg-accent-yellow/5 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Content (Grid: 7 cols) */}
        <div className="lg:col-span-7 space-y-8 text-left z-10">
          
          {/* Subtag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-medium/10 text-primary-dark dark:text-primary-light font-bold text-xs rounded-full uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent-yellow fill-accent-yellow" />
            <span>Good to be on Snacks.</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-text-dark leading-[1.1] md:leading-[1.05]"
          >
            A Good Day
            <br />
            starts with{' '}
            <span className="relative inline-block text-white px-4 md:px-6 py-1 md:py-2 bg-primary-medium dark:bg-primary-dark brush-hero-bg z-10 transform -rotate-1 shadow-md shadow-primary-medium/10">
              Snacks.
              {/* Paintbrush SVG underlay */}
              <svg className="absolute inset-0 -z-10 w-full h-full text-primary-medium fill-current" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,0 C20,10 40,-5 60,8 C80,20 90,-5 100,5 L100,95 C80,90 60,105 40,92 C20,80 10,95 0,90 Z" />
              </svg>
            </span>
          </motion.h1>

          {/* Mobile Image Display (visible on mobile, hidden on desktop) */}
          <div className="block lg:hidden my-6 w-full max-w-[280px] sm:max-w-sm mx-auto">
            <div className="relative w-full aspect-square flex items-center justify-center">
              {/* Splatter Background */}
              <div className="absolute w-[95%] h-[95%] bg-primary-medium dark:bg-primary-dark brush-hero-bg shadow-lg pointer-events-none transform rotate-3" />
              {/* Picture Box */}
              <div className="w-[85%] aspect-square bg-bg-card rounded-[2rem] flex items-center justify-center p-4 shadow-xl relative z-10 overflow-hidden border border-primary-medium/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    className="w-full h-full flex items-center justify-center relative"
                  >
                    <img
                      src={currentItem.image}
                      alt={currentItem.title}
                      className="w-[90%] h-[90%] object-contain drop-shadow-[0_15px_25px_rgba(27,83,91,0.2)] select-none pointer-events-none"
                    />
                    <div className="absolute bottom-1.5 right-1.5 bg-white text-text-dark text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-primary-medium/10 shadow flex items-center gap-1">
                      <span className="text-accent-yellow">★</span>
                      <span>4.9</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Paragraph details (changes dynamically) */}
          <div className="min-h-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <p className="text-text-muted text-base md:text-xl font-medium max-w-xl leading-relaxed">
                  {currentItem.description}
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-6 text-xs sm:text-sm font-bold text-text-dark/80">
                  <span className="bg-bg-cream dark:bg-bg-card px-2.5 py-1 rounded-lg border border-primary-medium/5">⚡ {currentItem.calories}</span>
                  <span className="bg-bg-cream dark:bg-bg-card px-2.5 py-1 rounded-lg border border-primary-medium/5">📦 Weight: {currentItem.weight}</span>
                  <span className="text-primary-medium text-base sm:text-lg font-serif font-extrabold">${currentItem.price.toFixed(2)}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              id="hero-order-btn"
              onClick={() => onAddToCart({ id: activeCategory, ...currentItem })}
              className="px-6 sm:px-8 py-3 bg-accent-red text-white font-extrabold rounded-full hover:bg-red-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-accent-red/20 flex items-center gap-2 group text-xs sm:text-sm"
            >
              <span>Add to Bag</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              id="hero-discover-btn"
              onClick={onOrderClick}
              className="px-5 sm:px-6 py-3 border-2 border-primary-medium text-primary-dark dark:text-primary-light hover:bg-primary-medium/10 font-extrabold rounded-full transition-all text-xs sm:text-sm"
            >
              Order Instant
            </button>
          </div>

          {/* Pill Selector tabs */}
          <div className="pt-6 border-t border-primary-medium/10">
            <p className="text-[10px] sm:text-xs font-extrabold text-text-muted uppercase tracking-wider mb-3">Explore Categories</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  id={`hero-pill-${cat.id.toLowerCase()}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-bold transition-all relative overflow-hidden ${
                    activeCategory === cat.id
                      ? 'bg-primary-medium text-white shadow-md shadow-primary-medium/20 scale-105'
                      : 'bg-bg-card border border-primary-medium/20 hover:border-primary-medium text-text-muted'
                  }`}
                >
                  {cat.label}
                  {activeCategory === cat.id && (
                    <motion.div
                      layoutId="activePill"
                      className="absolute inset-0 bg-primary-medium -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Graphic: Picture display (Grid: 5 cols - hidden on mobile, flex on desktop) */}
        <div className="hidden lg:flex lg:col-span-5 relative items-center justify-center">
          
          {/* Greenish Paint Splatter Background element frame */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="absolute w-[90%] h-[90%] bg-primary-medium dark:bg-primary-dark brush-hero-bg shadow-xl pointer-events-none transform rotate-3"
            aria-hidden="true"
          />

          {/* Picture Box */}
          <div className="w-[82%] aspect-square bg-bg-card rounded-[2.5rem] flex items-center justify-center p-6 shadow-2xl relative z-10 overflow-hidden transform hover:scale-[1.02] transition-transform duration-500 border border-primary-medium/10">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="w-full h-full flex items-center justify-center relative"
              >
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="w-[90%] h-[90%] object-contain drop-shadow-[0_20px_35px_rgba(27,83,91,0.25)] select-none pointer-events-none"
                />
                
                {/* Floating Rating/Quality Badge */}
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-2 right-2 bg-white text-text-dark text-xs font-extrabold px-3 py-1.5 rounded-full border border-primary-medium/10 shadow-lg flex items-center gap-1.5"
                >
                  <span className="text-accent-yellow">★</span>
                  <span>4.9 (420+ Reviews)</span>
                </motion.div>
              </motion.div>
            </AnimatePresence>
            
          </div>

        </div>

      </div>

      {/* Brand Features bar below Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 md:mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-4 sm:p-6 md:p-8 bg-primary-medium dark:bg-primary-dark text-white rounded-3xl brush-hero-bg shadow-lg shadow-primary-medium/10 relative overflow-hidden">
          {/* Subtle decoration lines */}
          <div className="absolute inset-0 bg-white/5 opacity-50 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          
          <div className="flex items-center gap-2 sm:gap-3 relative z-10 justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-yellow flex-shrink-0">
              <Leaf className="w-4 h-4 sm:w-5 sm:h-5 fill-accent-yellow" />
            </div>
            <div className="text-left">
              <p className="font-bold text-xs sm:text-sm">Fresh & Organic</p>
              <p className="text-[9px] sm:text-[10px] text-white/70">100% sourced locally</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 relative z-10 justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-yellow flex-shrink-0">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="text-left">
              <p className="font-bold text-xs sm:text-sm">Strict Safety</p>
              <p className="text-[9px] sm:text-[10px] text-white/70">Certified hygiene labs</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 relative z-10 justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-yellow flex-shrink-0">
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-accent-yellow" />
            </div>
            <div className="text-left">
              <p className="font-bold text-xs sm:text-sm">Nutrient Rich</p>
              <p className="text-[9px] sm:text-[10px] text-white/70">High fiber & proteins</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3 relative z-10 justify-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-yellow flex-shrink-0">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 fill-accent-yellow" />
            </div>
            <div className="text-left">
              <p className="font-bold text-xs sm:text-sm">100% Clean energy</p>
              <p className="text-[9px] sm:text-[10px] text-white/70">Raw food boost</p>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
}
