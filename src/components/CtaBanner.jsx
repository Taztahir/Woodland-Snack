import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Sparkles, Send } from 'lucide-react';

export default function CtaBanner({ onSubscribeSuccess }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return;

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      onSubscribeSuccess(email);
      setEmail('');
      setLoading(false);
    }, 1000);
  };

  return (
    <section id="cta-banner" className="py-8 bg-bg-cream transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Red brush banner shape container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-accent-red text-white py-10 px-5 sm:px-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-xl overflow-hidden brush-hero-bg text-center flex flex-col items-center justify-center gap-6"
        >
          {/* Subtle decoration textures */}
          <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
          
          {/* Top badge */}
          <span className="inline-flex items-center gap-1 bg-white/25 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 fill-current text-accent-yellow" />
            <span>Limited Offer</span>
          </span>

          {/* Heading */}
          <h2 className="font-serif font-black text-2xl sm:text-3xl md:text-5xl tracking-tight leading-tight max-w-2xl">
            To Eat Better is to Live Better.
          </h2>
          
          <p className="text-sm md:text-base text-white/90 max-w-lg font-medium leading-relaxed">
            Join the Woodland Cloves newsletter club to receive nutritional guides, snack releases, and <span className="font-extrabold text-accent-yellow">20% off</span> your first order.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col sm:flex-row gap-3 mt-4 relative z-10">
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted w-5 h-5" />
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white text-text-dark text-sm border-none focus:outline-none focus:ring-2 focus:ring-accent-yellow shadow-inner"
              />
            </div>
            
            <button
              id="newsletter-subscribe-btn"
              type="submit"
              disabled={loading}
              className="px-6 py-3.5 bg-accent-yellow hover:bg-[#e6b515] text-text-dark font-extrabold rounded-full transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 text-sm shadow-md shadow-black/10 flex-shrink-0"
            >
              <span>{loading ? 'Subscribing...' : 'Subscribe'}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

        </motion.div>
        
      </div>
    </section>
  );
}
