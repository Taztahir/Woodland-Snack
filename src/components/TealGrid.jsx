import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

import snackStrawberry from '../assets/snack_strawberry.png';
import heroSnacks from '../assets/hero_snacks.png';
import snackOrange from '../assets/snack_orange.png';

export default function TealGrid({ onAddToCart }) {
  const products = [
    {
      id: 'flight-bags-01',
      snackNum: 'Snack 01',
      title: 'Fruit Bags',
      price: 8.99,
      image: snackStrawberry,
      description: 'A rich mixture of freeze-dried organic strawberries, apples, and bananas packed in a rustic travel-ready pouch.',
      brushClass: 'brush-card-1',
      bgColor: 'bg-primary-dark text-white',
      btnColor: 'bg-accent-yellow hover:bg-[#e0b020] text-text-dark',
      imgScale: 'scale-[1.1]',
      weight: '250g'
    },
    {
      id: 'mixed-seeds-02',
      snackNum: 'Snack 02',
      title: 'Mixed Seeds',
      price: 7.49,
      image: heroSnacks,
      description: 'Slow-roasted sunflower seeds, pumpkin seeds, and premium organic kernels lightly seasoned with pink Himalayan salt.',
      brushClass: 'brush-card-2',
      bgColor: 'bg-primary-medium text-white',
      btnColor: 'bg-bg-card hover:bg-bg-cream text-primary-dark',
      imgScale: 'scale-[1.0]',
      weight: '300g'
    },
    {
      id: 'veggie-chips-03',
      snackNum: 'Snack 03',
      title: 'Citrus Chips',
      price: 9.29,
      image: snackOrange,
      description: 'Thinly sliced root organic orange chips dehydrated to a crisp crunch. Natural energy, rich in Vitamin C.',
      brushClass: 'brush-card-3',
      bgColor: 'bg-[#3b8c94] text-white',
      btnColor: 'bg-accent-red hover:bg-red-700 text-white',
      imgScale: 'scale-[1.1]',
      weight: '200g'
    }
  ];

  return (
    <section id="teal-grid" className="py-16 bg-bg-cream transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title Grid */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif font-extrabold text-3xl md:text-4xl text-text-dark">
            Our Signature Selections
          </h2>
          <p className="text-sm text-text-muted">
            Special recipes crafted for outdoor hiking, travel journeys, or daily workspace snacking. Sealed in eco-friendly biodegradable packs.
          </p>
        </div>

        {/* 3 Large Brush Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {products.map((prod, idx) => (
            <motion.div
              key={prod.id}
              id={`teal-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.15, type: 'spring', stiffness: 100, damping: 15 }}
              whileHover={{ scale: 1.02 }}
              className={`p-6 sm:p-8 ${prod.bgColor} ${prod.brushClass} shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[420px] sm:min-h-[480px] group border border-black/5`}
            >
              {/* Subtle background texture */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none opacity-40" />

              {/* Top Meta info */}
              <div className="flex justify-between items-start relative z-10">
                <span className="text-[10px] sm:text-xs font-bold bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
                  {prod.snackNum}
                </span>
                <span className="font-serif font-black text-lg sm:text-xl text-accent-yellow">
                  ${prod.price.toFixed(2)}
                </span>
              </div>

              {/* Image display */}
              <div className="my-4 sm:my-6 h-36 sm:h-44 flex items-center justify-center relative z-10">
                <div className="absolute w-28 h-28 bg-white/15 dark:bg-black/10 rounded-full blur-xl transform group-hover:scale-125 transition-transform duration-500" />
                <img
                  src={prod.image}
                  alt={prod.title}
                  className={`h-full object-contain drop-shadow-2xl select-none pointer-events-none transform ${prod.imgScale} group-hover:scale-[1.15] group-hover:rotate-6 transition-transform duration-500`}
                />
              </div>

              {/* Text Area */}
              <div className="text-left space-y-2 sm:space-y-3 relative z-10">
                <h3 className="font-serif font-black text-xl sm:text-2xl tracking-tight leading-tight">
                  {prod.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed font-medium">
                  {prod.description}
                </p>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-extrabold text-white/60">
                  Weight: {prod.weight}
                </p>
              </div>

              {/* CTA Action Button */}
              <div className="mt-6 sm:mt-8 pt-3 sm:pt-4 border-t border-white/10 relative z-10">
                <button
                  id={`teal-shop-btn-${prod.id}`}
                  onClick={() => onAddToCart({ id: prod.id, title: prod.title, price: prod.price, image: prod.image, weight: prod.weight })}
                  className={`w-full py-2.5 sm:py-3 rounded-xl font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-md ${prod.btnColor} active:scale-95 focus:outline-none`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Shop Now</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
