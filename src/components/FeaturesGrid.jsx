import React from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

import snackDip from '../assets/snack_dip.png';
import snackBurger from '../assets/snack_burger.png';
import snackStrawberry from '../assets/snack_strawberry.png';
import snackOrange from '../assets/snack_orange.png';

export default function FeaturesGrid({ onAddToCart }) {
  const cards = [
    {
      id: 'dip-taste',
      title: 'Your Favorite Taste',
      subtitle: 'Creamy Herb Yogurt Dip',
      price: 3.99,
      image: snackDip,
      bgColor: 'bg-[#fcf5e8] dark:bg-zinc-900',
      borderColor: 'border-[#ebdcc3] dark:border-zinc-800',
      bulletColor: 'bg-accent-yellow',
      bullets: ['Rich Greek Yogurt base', 'Fresh garlic & chives', 'Zero artificial additives'],
      weight: '100g'
    },
    {
      id: 'burger-daily',
      title: 'Freshly Made Daily',
      subtitle: 'Classic Slider Burger',
      price: 6.99,
      image: snackBurger,
      bgColor: 'bg-[#fbfbe9] dark:bg-zinc-900',
      borderColor: 'border-[#eaead0] dark:border-zinc-800',
      bulletColor: 'bg-primary-medium',
      bullets: ['Whole grain toasted buns', 'Organic protein patty', 'Served hot and fresh'],
      weight: '180g'
    },
    {
      id: 'strawberry-all',
      title: 'We Have it For Be',
      subtitle: 'Organic Strawberry Bites',
      price: 5.49,
      image: snackStrawberry,
      bgColor: 'bg-[#fdf4f4] dark:bg-zinc-900',
      borderColor: 'border-[#f3dede] dark:border-zinc-800',
      bulletColor: 'bg-accent-red',
      bullets: ['No added sugar or syrup', 'Low-temperature dehydrated', 'High in Vitamin C & fiber'],
      weight: '100g'
    },
    {
      id: 'orange-delicious',
      title: 'Nutritious & Delicious',
      subtitle: 'Sun-dried Citrus Chips',
      price: 4.89,
      image: snackOrange,
      bgColor: 'bg-[#f4f7f6] dark:bg-zinc-900',
      borderColor: 'border-[#dee7e5] dark:border-zinc-800',
      bulletColor: 'bg-primary-light',
      bullets: ['100% organic orange slices', 'Tangy, crunchy snack', 'Excellent immune support'],
      weight: '120g'
    }
  ];

  return (
    <section id="features-grid" className="py-16 bg-bg-cream/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title / Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif font-extrabold text-3xl md:text-4xl text-text-dark">
            Crafted for Healthy Snacking
          </h2>
          <p className="text-sm text-text-muted">
            Satisfy your snack cravings guilt-free. Carefully curated ingredients prepared daily with clean, health-focused standards.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              id={`feature-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, type: 'spring', stiffness: 100, damping: 15 }}
              whileHover={{ y: -8 }}
              className={`p-4 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] border ${card.bgColor} ${card.borderColor} flex flex-col justify-between shadow-sm transition-all duration-300 group`}
            >
              <div className="space-y-4 sm:space-y-6">
                {/* Floating Image Container */}
                <div className="h-28 sm:h-36 md:h-40 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-white/40 dark:bg-black/10 rounded-full blur-xl transform scale-75 group-hover:scale-95 transition-all duration-500" />
                  <img
                    src={card.image}
                    alt={card.subtitle}
                    className="h-full object-contain drop-shadow-md select-none pointer-events-none transform group-hover:scale-105 group-hover:rotate-3 transition-transform duration-500"
                  />
                </div>

                {/* Text Title & Subtitle */}
                <div className="text-left space-y-1">
                  <h3 className="text-[9px] sm:text-xs font-extrabold text-text-muted uppercase tracking-wider">
                    {card.title}
                  </h3>
                  <h4 className="font-serif font-extrabold text-sm sm:text-base md:text-lg text-text-dark leading-tight line-clamp-1 sm:line-clamp-none">
                    {card.subtitle}
                  </h4>
                  <p className="text-[10px] sm:text-xs font-bold text-primary-dark dark:text-primary-light">
                    Weight: {card.weight}
                  </p>
                </div>

                {/* Bullets List - Hidden on mobile, visible on tablet+ */}
                <ul className="hidden sm:block text-left space-y-2">
                  {card.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs text-text-muted font-medium">
                      <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${card.bulletColor}`} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price and Add button */}
              <div className="flex justify-between items-center mt-4 sm:mt-8 pt-3 sm:pt-4 border-t border-primary-medium/5">
                <span className="font-serif font-black text-sm sm:text-lg text-primary-dark dark:text-primary-light">
                  ${card.price.toFixed(2)}
                </span>
                
                <button
                  id={`add-btn-${card.id}`}
                  onClick={() => onAddToCart({ id: card.id, title: card.subtitle, price: card.price, image: card.image, weight: card.weight })}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-primary-medium text-white flex items-center justify-center hover:bg-primary-dark transition-colors shadow-md shadow-primary-medium/10 active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-medium"
                  aria-label={`Add ${card.subtitle} to bag`}
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
