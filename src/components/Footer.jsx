import React from 'react';
import { Leaf, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-cream pt-8 pb-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Dark paint-stroke style footer container */}
        <div className="bg-primary-dark text-white rounded-[2.5rem] p-8 md:p-12 shadow-xl brush-hero-bg relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 border border-black/10">
          
          {/* Left: Branding */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="p-1 bg-white/10 rounded-full">
                <Leaf className="w-6 h-6 fill-accent-yellow stroke-accent-yellow text-accent-yellow" />
              </div>
              <span className="font-serif font-black text-xl tracking-tight">
                Woodland <span className="text-accent-yellow font-sans font-medium">Cloves</span>
              </span>
            </a>
            <p className="text-xs text-white/60 max-w-xs leading-relaxed font-medium">
              Handcrafting premium organic snacks since 2026. Sourced from local farmers, prepared with love.
            </p>
          </div>

          {/* Center: Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs font-bold text-white/80">
            <a href="#hero" className="hover:text-accent-yellow transition-colors">Welcome</a>
            <a href="#features-grid" className="hover:text-accent-yellow transition-colors">Our Menu</a>
            <a href="#teal-grid" className="hover:text-accent-yellow transition-colors">Features</a>
            <a href="#showcase" className="hover:text-accent-yellow transition-colors">Stories</a>
            <a href="#coconut-balls" className="hover:text-accent-yellow transition-colors">Products</a>
          </div>

          {/* Right: Social icons & details */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            {/* Socials */}
            <div className="flex items-center gap-4">
              <a href="#" className="p-2.5 bg-white/10 hover:bg-accent-yellow hover:text-text-dark rounded-full transition-all" aria-label="Follow us on Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-white/10 hover:bg-accent-yellow hover:text-text-dark rounded-full transition-all" aria-label="Follow us on Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-white/10 hover:bg-accent-yellow hover:text-text-dark rounded-full transition-all" aria-label="Follow us on Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-white/10 hover:bg-accent-yellow hover:text-text-dark rounded-full transition-all" aria-label="Ask questions on Discord">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="text-center mt-6 text-[10px] font-extrabold text-text-muted uppercase tracking-wider">
          <p>© {new Date().getFullYear()} Woodland Cloves. All Rights Reserved. Designed with care.</p>
        </div>

      </div>
    </footer>
  );
}
