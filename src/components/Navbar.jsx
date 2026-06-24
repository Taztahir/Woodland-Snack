import React, { useState } from 'react';
import { Leaf, Search, ShoppingBag, Sun, Moon, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ cartCount, onCartClick, theme, toggleTheme, onOrderClick }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Welcome', href: '#hero' },
    { name: 'Our Menu', href: '#features-grid' },
    { name: 'Features', href: '#teal-grid' },
    { name: 'Stories', href: '#showcase' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-bg-cream/90 backdrop-blur-md border-b border-primary-medium/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
        
        {/* Left: Logo */}
        <a id="navbar-logo" href="#hero" className="flex items-center gap-1.5 sm:gap-2 group text-primary-dark dark:text-primary-light flex-shrink-0">
          <motion.div
            whileHover={{ rotate: 15 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Leaf className="w-6 h-6 sm:w-8 h-8 fill-primary-medium stroke-primary-dark dark:stroke-primary-light text-primary-medium" />
          </motion.div>
          <span className="font-serif font-extrabold text-lg sm:text-2xl tracking-tight whitespace-nowrap">
            Woodland <span className="text-primary-medium font-sans font-medium">Cloves</span>
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-semibold text-sm text-text-muted">
          {navItems.map((item) => (
            <a
              key={item.name}
              id={`nav-link-${item.name.toLowerCase().replace(' ', '-')}`}
              href={item.href}
              className="hover:text-primary-medium transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary-medium after:transition-all hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-4">
          {/* Dark Mode Toggle */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="p-1.5 sm:p-2 text-text-muted hover:text-primary-medium hover:bg-primary-medium/10 rounded-full transition-all focus:outline-none"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            <AnimatePresence mode="wait">
              {theme === 'light' ? (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="sun"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* Search Trigger */}
          <div className="relative">
            <button
              id="search-toggle-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-1.5 sm:p-2 text-text-muted hover:text-primary-medium hover:bg-primary-medium/10 rounded-full transition-colors focus:outline-none"
              aria-label="Search snacks"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <AnimatePresence>
              {isSearchOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="absolute right-0 mt-2 w-48 sm:w-64 bg-bg-card border border-primary-medium/20 rounded-2xl p-2 shadow-xl z-50"
                >
                  <input
                    id="search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search organic snacks..."
                    className="w-full p-2 text-xs bg-bg-cream rounded-xl border border-primary-medium/10 focus:outline-none focus:ring-2 focus:ring-primary-medium text-text-dark"
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Icon */}
          <button
            id="user-profile-btn"
            className="p-2 text-text-muted hover:text-primary-medium hover:bg-primary-medium/10 rounded-full transition-colors focus:outline-none hidden sm:inline-flex"
            aria-label="Account profile"
          >
            <User className="w-5 h-5" />
          </button>

          {/* Cart Widget */}
          <button
            id="cart-toggle-btn"
            onClick={onCartClick}
            className="p-1.5 sm:p-2 text-text-muted hover:text-primary-medium hover:bg-primary-medium/10 rounded-full transition-colors relative focus:outline-none"
            aria-label={`Shopping bag containing ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 sm:w-5 sm:h-5 bg-accent-red text-white text-[9px] sm:text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm shadow-accent-red/30"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* CTA: Order Now */}
          <button
            id="navbar-order-btn"
            onClick={onOrderClick}
            className="hidden sm:inline-flex px-5 py-2 bg-primary-medium text-white text-xs font-extrabold rounded-full hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-md shadow-primary-medium/20 focus:outline-none focus:ring-2 focus:ring-primary-medium"
          >
            Order Now
          </button>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-text-muted hover:text-primary-medium focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-primary-medium/10 bg-bg-card overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-2 font-semibold">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-text-dark hover:text-primary-medium hover:bg-primary-medium/5 transition-colors text-sm"
                >
                  {item.name}
                </a>
              ))}
              <button
                id="mobile-order-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOrderClick();
                }}
                className="w-full mt-2 py-2.5 bg-primary-medium text-white text-center text-sm font-extrabold rounded-full hover:bg-primary-dark transition-all active:scale-95 shadow-md shadow-primary-medium/20"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
