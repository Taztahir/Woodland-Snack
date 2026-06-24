import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, updateQuantity, removeFromCart, onCheckout }) {
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            id="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-112 max-w-full bg-bg-card border-l border-primary-medium/20 shadow-2xl z-50 flex flex-col focus:outline-none"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            {/* Header */}
            <div className="p-6 border-b border-primary-medium/10 flex justify-between items-center bg-primary-dark text-white">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-accent-yellow" />
                <h2 id="cart-title" className="text-xl font-serif font-bold">Your Snack Bag</h2>
              </div>
              <button
                id="close-cart-btn"
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent-yellow"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-text-muted space-y-4">
                  <ShoppingBag className="w-16 h-16 stroke-1 text-primary-medium/40" />
                  <p className="font-serif text-lg">Your bag is empty.</p>
                  <p className="text-sm">Add some delicious snacks to get started!</p>
                  <button
                    id="cart-empty-shop-btn"
                    onClick={onClose}
                    className="px-6 py-2 bg-primary-medium text-white font-semibold rounded-full hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                  >
                    Browse Snacks
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex gap-4 p-3 bg-bg-cream/40 rounded-xl border border-primary-medium/5 hover:border-primary-medium/20 transition-colors"
                  >
                    {/* Item Image */}
                    <div className="w-20 h-20 bg-bg-cream rounded-lg overflow-hidden flex items-center justify-center p-1 border border-primary-medium/10 flex-shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif font-bold text-text-dark text-base leading-tight">{item.title}</h3>
                        <p className="text-xs text-text-muted mt-0.5">{item.weight || '150g'}</p>
                      </div>
                      
                      {/* Controls and Price */}
                      <div className="flex justify-between items-center mt-2">
                        {/* Qty Incrementor */}
                        <div className="flex items-center border border-primary-medium/20 rounded-full bg-white overflow-hidden">
                          <button
                            id={`qty-dec-${item.id}`}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-bg-cream text-primary-dark transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-sm font-bold text-text-dark">{item.quantity}</span>
                          <button
                            id={`qty-inc-${item.id}`}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-bg-cream text-primary-dark transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Price & Remove */}
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-bold text-primary-dark">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                          <button
                            id={`remove-item-${item.id}`}
                            onClick={() => removeFromCart(item.id)}
                            className="text-text-muted hover:text-accent-red transition-colors p-1"
                            aria-label={`Remove ${item.title} from cart`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-primary-medium/10 bg-bg-card space-y-4">
                <div className="flex justify-between text-text-dark font-semibold">
                  <span>Subtotal</span>
                  <span className="text-lg font-serif font-bold text-primary-dark">${subtotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-text-muted">Taxes and shipping calculated at checkout.</p>
                <div className="flex gap-3">
                  <button
                    id="cart-checkout-btn"
                    onClick={onCheckout}
                    className="flex-1 py-3 bg-accent-red text-white text-center font-bold rounded-full hover:bg-red-700 transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-md shadow-accent-red/20 focus:outline-none focus:ring-2 focus:ring-accent-red"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
