import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Flame, Star, Sparkles } from 'lucide-react';

import heroSnacks from '../assets/hero_snacks.png';
import snackMix from '../assets/snack_mix.png';

export default function Showcase({ onAddToCart }) {
  const items = [
    {
      id: 'showcase-crisps',
      tag: 'Best Seller',
      tagIcon: <Flame className="w-3.5 h-3.5 fill-current" />,
      tagColor: 'bg-accent-red text-white',
      title: 'Herbed Potato Crisps',
      price: 4.99,
      image: heroSnacks,
      description: 'Slow-baked with wild rosemary, thyme, and organic olive oil.',
      textColor: 'text-white',
      cardBg: 'bg-zinc-950/80',
      weight: '150g'
    },
    {
      id: 'showcase-berries',
      tag: 'Fresh Choice',
      tagIcon: <Star className="w-3.5 h-3.5 fill-current" />,
      tagColor: 'bg-primary-medium text-white',
      title: 'Berry Almond Medley',
      price: 5.99,
      image: snackMix,
      description: 'Hand-picked dried forest berries and activated organic almonds.',
      textColor: 'text-white',
      cardBg: 'bg-zinc-900/90',
      weight: '180g'
    }
  ];

  return (
    <section id="showcase" className="py-16 bg-bg-cream/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Showcase Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif font-extrabold text-3xl md:text-4xl text-text-dark">
            Taste the Woodland Difference
          </h2>
          <p className="text-sm text-text-muted">
            Handcrafted in small batches. Made with organic ingredients sourced directly from growers we trust.
          </p>
        </div>

        {/* 3 Columns Row Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              id={`showcase-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.15, type: 'spring', stiffness: 100, damping: 15 }}
              whileHover={{ y: -6 }}
              className="relative h-96 rounded-[2.5rem] overflow-hidden shadow-lg border border-primary-medium/10 group flex flex-col justify-end p-6"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
              </div>

              {/* Tag Badge */}
              <div className="absolute top-6 left-6 z-10">
                <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${item.tagColor}`}>
                  {item.tagIcon}
                  <span>{item.tag}</span>
                </span>
              </div>

              {/* Card Details */}
              <div className="relative z-10 text-left space-y-3">
                <h3 className="font-serif font-extrabold text-xl text-white tracking-tight leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-white/70 leading-relaxed font-medium">
                  {item.description}
                </p>
                <div className="flex justify-between items-center pt-3 border-t border-white/10">
                  <span className="font-serif font-black text-lg text-accent-yellow">
                    ${item.price.toFixed(2)}
                  </span>
                  
                  <button
                    id={`showcase-add-${item.id}`}
                    onClick={() => onAddToCart({ id: item.id, title: item.title, price: item.price, image: item.image, weight: item.weight })}
                    className="px-4 py-2 bg-white text-primary-dark font-extrabold text-xs rounded-full hover:bg-primary-medium hover:text-white transition-all shadow-md active:scale-95 focus:outline-none"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>

            </motion.div>
          ))}

          {/* Third Card: Write well, snack right! (SVG design) */}
          <motion.div
            id="showcase-card-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 100, damping: 15 }}
            whileHover={{ y: -6 }}
            className="relative h-96 rounded-[2.5rem] overflow-hidden shadow-lg border border-primary-medium/10 bg-[#348a90] text-white flex flex-col justify-between p-6 group"
          >
            {/* Tag Badge */}
            <div className="absolute top-6 left-6 z-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-accent-yellow text-text-dark">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                <span>Delicious!</span>
              </span>
            </div>

            {/* SVG biscuit sticks representation */}
            <div className="w-full flex justify-center items-center h-48 mt-4 relative">
              <svg className="w-36 h-36" viewBox="0 0 100 100">
                {/* Wafers/Sticks in a cup */}
                <rect x="35" y="45" width="30" height="45" rx="4" fill="#1b535b" opacity="0.9" />
                <path d="M38,45 L38,90 M45,45 L45,90 M52,45 L52,90 M59,45 L59,90" stroke="#10343a" strokeWidth="1" />
                
                {/* Biscuit stick 1 (left tilt) */}
                <motion.g
                  animate={{ rotate: [-2, 2, -2] }}
                  transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                  originX={0.4}
                  originY={0.8}
                >
                  <rect x="32" y="10" width="8" height="60" rx="3" fill="#e5c185" transform="rotate(-15 36 70)" />
                  <path d="M34,12 L38,16 M33,22 L37,26 M32,32 L36,36 M31,42 L35,46" stroke="#aa7942" strokeWidth="2" transform="rotate(-15 36 70)" />
                  <rect x="32" y="10" width="8" height="8" rx="2" fill="#804a25" transform="rotate(-15 36 70)" />
                </motion.g>

                {/* Biscuit stick 2 (center straight) */}
                <motion.g
                  animate={{ rotate: [1, -1, 1] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                  originX={0.5}
                  originY={0.8}
                >
                  <rect x="46" y="5" width="8" height="65" rx="3" fill="#e5c185" />
                  <path d="M48,8 L52,12 M48,18 L52,22 M48,28 L52,32 M48,38 L52,42 M48,48 L52,52" stroke="#aa7942" strokeWidth="2" />
                  <rect x="46" y="5" width="8" height="8" rx="2" fill="#804a25" />
                </motion.g>

                {/* Biscuit stick 3 (right tilt) */}
                <motion.g
                  animate={{ rotate: [2, -2, 2] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
                  originX={0.6}
                  originY={0.8}
                >
                  <rect x="60" y="12" width="8" height="58" rx="3" fill="#e5c185" transform="rotate(20 64 70)" />
                  <path d="M62,14 L66,18 M63,24 L67,28 M64,34 L68,38 M65,44 L69,48" stroke="#aa7942" strokeWidth="2" transform="rotate(20 64 70)" />
                  <rect x="60" y="12" width="8" height="8" rx="2" fill="#804a25" transform="rotate(20 64 70)" />
                </motion.g>
              </svg>
              <div className="absolute bottom-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold">
                100% Raw Ingredients
              </div>
            </div>

            {/* Details */}
            <div className="text-left space-y-2 mt-2">
              <div className="flex justify-between items-baseline">
                <h3 className="font-serif font-extrabold text-xl tracking-tight">
                  Write well, snack right!
                </h3>
                <span className="font-serif font-black text-sm text-accent-yellow">$4.49</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                Crispy organic biscuit wafer sticks filled with rich vegan hazelnut chocolate cream.
              </p>
              
              <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-wider font-bold text-white/60">
                  Weight: 120g
                </span>
                
                <button
                  id="showcase-add-wafers"
                  onClick={() => onAddToCart({ id: 'showcase-wafers', title: 'Crunchy Wafer Sticks', price: 4.49, image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=150', weight: '120g' })}
                  className="px-4 py-1.5 bg-accent-yellow text-text-dark font-extrabold text-xs rounded-full hover:bg-white transition-all shadow-md active:scale-95 focus:outline-none"
                >
                  Add to Bag
                </button>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}
