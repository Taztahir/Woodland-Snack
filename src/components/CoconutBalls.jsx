import React from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, Award, Heart } from 'lucide-react';
import snackBalls from '../assets/snack_balls.png';

export default function CoconutBalls({ onAddToCart, onSampleClick }) {
  const productInfo = {
    id: 'coconut-balls-pack',
    title: 'Crunchy Coconut Balls',
    subtitle: 'Hazelnut Cream Filled Energy Bites',
    price: 5.99,
    image: snackBalls,
    description: 'Slow-rolled organic oats, shredded coconut, and natural peanut butter encasing a rich, creamy hazelnut center. Formulated to provide long-lasting mental and physical energy.',
    weight: '160g'
  };

  const specs = [
    { label: 'Plant Protein', val: '12g', icon: <Flame className="w-4 h-4 text-accent-red" /> },
    { label: 'Dietary Fiber', val: '8g', icon: <Heart className="w-4 h-4 text-primary-medium" /> },
    { label: 'Organic Sweetened', val: '100%', icon: <Award className="w-4 h-4 text-accent-yellow" /> }
  ];

  return (
    <section id="coconut-balls" className="py-16 md:py-24 bg-bg-cream transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Card Flex Container */}
        <div className="bg-bg-card rounded-[2rem] sm:rounded-[3rem] border border-primary-medium/10 p-5 sm:p-8 md:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute left-[-20%] bottom-[-20%] w-[60%] h-[60%] bg-[#ebdcc3]/20 rounded-full blur-[100px] pointer-events-none" />

          {/* Left Text Column (Grid: 7 cols) */}
          <div className="lg:col-span-7 text-left space-y-4 sm:space-y-6 relative z-10">
            
            <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-widest text-primary-medium bg-primary-medium/10 px-4 py-1.5 rounded-full inline-block">
              Signature Product
            </span>

            <div className="space-y-2">
              <h2 className="font-serif font-extrabold text-3xl sm:text-4xl md:text-5xl text-text-dark tracking-tight leading-tight">
                Crunchy Coconut Balls
              </h2>
              <p className="font-serif font-bold text-base sm:text-lg text-primary-medium">
                {productInfo.subtitle}
              </p>
            </div>

            <p className="text-text-muted text-xs sm:text-sm md:text-base leading-relaxed font-medium">
              {productInfo.description}
            </p>

            {/* Quick Specs badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-2 sm:pt-4">
              {specs.map((spec) => (
                <div key={spec.label} className="bg-bg-cream/50 p-2 sm:p-3 rounded-xl sm:rounded-2xl border border-primary-medium/5 text-center flex flex-col items-center">
                  {spec.icon}
                  <span className="text-xs sm:text-sm font-extrabold text-text-dark mt-1">{spec.val}</span>
                  <span className="text-[8px] sm:text-[10px] text-text-muted font-semibold">{spec.label}</span>
                </div>
              ))}
            </div>

            {/* Bullet List Details */}
            <ul className="space-y-2 pt-2 sm:pt-4">
              <li className="flex items-center gap-2 text-[10px] sm:text-xs text-text-muted font-semibold">
                <Check className="w-3.5 h-3.5 text-primary-medium stroke-[3] flex-shrink-0" />
                <span>Sweetened with 100% raw maple syrup (No refined sugar)</span>
              </li>
              <li className="flex items-center gap-2 text-[10px] sm:text-xs text-text-muted font-semibold">
                <Check className="w-3.5 h-3.5 text-primary-medium stroke-[3] flex-shrink-0" />
                <span>Gluten-free, vegan, and dairy-free certified</span>
              </li>
              <li className="flex items-center gap-2 text-[10px] sm:text-xs text-text-muted font-semibold">
                <Check className="w-3.5 h-3.5 text-primary-medium stroke-[3] flex-shrink-0" />
                <span>Individually wrapped in compostable wrappers</span>
              </li>
            </ul>

            {/* Button Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 sm:pt-6">
              <button
                id="coconut-buy-btn"
                onClick={() => onAddToCart({ id: productInfo.id, title: productInfo.title, price: productInfo.price, image: productInfo.image, weight: productInfo.weight })}
                className="px-6 sm:px-8 py-3 bg-primary-medium text-white font-extrabold rounded-full hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-primary-medium/20 text-xs sm:text-sm"
              >
                Buy Pack (${productInfo.price.toFixed(2)})
              </button>
              
              <button
                id="coconut-sample-btn"
                onClick={onSampleClick}
                className="px-5 sm:px-6 py-3 border-2 border-primary-medium text-primary-dark dark:text-primary-light hover:bg-primary-medium/10 font-extrabold rounded-full transition-all text-xs sm:text-sm"
              >
                Try Free Sample
              </button>
            </div>

          </div>

          {/* Right Image Column (Grid: 5 cols) */}
          <div className="lg:col-span-5 flex justify-center items-center relative z-10">
            <motion.div
              whileHover={{ rotate: 3, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="w-full max-w-[280px] sm:max-w-sm aspect-square bg-bg-cream rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 border border-primary-medium/5 flex items-center justify-center shadow-lg relative"
            >
              {/* Spinning star motif */}
              <div className="absolute top-3 right-3 bg-accent-yellow text-text-dark text-[8px] sm:text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow">
                Pure Energy
              </div>
              
              <img
                src={productInfo.image}
                alt={productInfo.title}
                className="w-[90%] h-[90%] object-contain drop-shadow-2xl select-none pointer-events-none"
              />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
