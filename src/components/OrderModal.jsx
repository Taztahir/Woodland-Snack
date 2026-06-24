import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, CreditCard, Truck, ShoppingBag, Sparkles } from 'lucide-react';

export default function OrderModal({ isOpen, onClose, cart, clearCart }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
  });
  const [errors, setErrors] = useState({});

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 20 ? 0 : 3.99;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.zip.trim()) newErrors.zip = 'ZIP code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    if (!formData.cardName.trim()) newErrors.cardName = 'Name on card is required';
    if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s+/g, ''))) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(formData.cardExpiry)) {
      newErrors.cardExpiry = 'Expiry must be MM/YY';
    }
    if (!/^\d{3,4}$/.test(formData.cardCvc)) {
      newErrors.cardCvc = 'CVC must be 3 or 4 digits';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
      clearCart();
    }
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      name: '',
      email: '',
      address: '',
      city: '',
      zip: '',
      cardName: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="order-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={step === 3 ? handleClose : undefined}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              id="order-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="bg-bg-card w-full max-w-2xl rounded-3xl shadow-2xl border border-primary-medium/20 overflow-hidden flex flex-col focus:outline-none max-h-[90vh]"
              role="dialog"
              aria-modal="true"
            >
              {/* Header */}
              <div className="p-4 sm:p-6 border-b border-primary-medium/10 flex justify-between items-center bg-primary-dark text-white">
                <h2 className="text-lg sm:text-xl font-serif font-bold flex items-center gap-2">
                  {step === 3 ? (
                    <span className="flex items-center gap-2 text-accent-yellow"><Sparkles className="w-5 h-5" /> Order Placed!</span>
                  ) : (
                    <span>Snack Checkout</span>
                  )}
                </h2>
                {step !== 3 && (
                  <button
                    id="close-order-btn"
                    onClick={handleClose}
                    className="p-1 hover:bg-white/10 rounded-full transition-colors focus:outline-none"
                    aria-label="Close checkout"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                )}
              </div>

              {/* Progress Tracker */}
              {step !== 3 && (
                <div className="bg-bg-cream/40 px-4 sm:px-6 py-3 sm:py-4 border-b border-primary-medium/5 flex justify-center items-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-bold text-text-muted">
                  <div className={`flex items-center gap-1 sm:gap-1.5 ${step >= 1 ? 'text-primary-dark' : ''}`}>
                    <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[9px] sm:text-[10px] ${step >= 1 ? 'bg-primary-medium text-white' : 'bg-primary-medium/20'}`}>1</span>
                    <span>Shipping</span>
                  </div>
                  <div className="w-6 sm:w-8 h-px bg-primary-medium/20" />
                  <div className={`flex items-center gap-1 sm:gap-1.5 ${step >= 2 ? 'text-primary-dark' : ''}`}>
                    <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[9px] sm:text-[10px] ${step >= 2 ? 'bg-primary-medium text-white' : 'bg-primary-medium/20'}`}>2</span>
                    <span>Payment</span>
                  </div>
                  <div className="w-6 sm:w-8 h-px bg-primary-medium/20" />
                  <div className={`flex items-center gap-1 sm:gap-1.5 ${step >= 3 ? 'text-primary-dark' : ''}`}>
                    <span className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[9px] sm:text-[10px] ${step >= 3 ? 'bg-primary-medium text-white' : 'bg-primary-medium/20'}`}>3</span>
                    <span>Success</span>
                  </div>
                </div>
              )}

              {/* Content area */}
              <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4 sm:space-y-6">
                {step === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {/* Left: Shipping Form */}
                    <div className="space-y-3 sm:space-y-4">
                      <h3 className="font-serif font-bold text-text-dark text-sm sm:text-base flex items-center gap-2">
                        <Truck className="w-4 h-4 text-primary-medium" /> Shipping Address
                      </h3>
                      
                      <div>
                        <label htmlFor="name-input" className="block text-xs font-bold text-text-muted mb-1">Full Name</label>
                        <input
                          id="name-input"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full p-3 rounded-xl border ${errors.name ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                          placeholder="Zayd Tahir"
                        />
                        {errors.name && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="email-input" className="block text-xs font-bold text-text-muted mb-1">Email Address</label>
                        <input
                          id="email-input"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full p-3 rounded-xl border ${errors.email ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                          placeholder="zayd@example.com"
                        />
                        {errors.email && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="address-input" className="block text-xs font-bold text-text-muted mb-1">Street Address</label>
                        <input
                          id="address-input"
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          className={`w-full p-3 rounded-xl border ${errors.address ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                          placeholder="123 Woodland Ave"
                        />
                        {errors.address && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.address}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="city-input" className="block text-xs font-bold text-text-muted mb-1">City</label>
                          <input
                            id="city-input"
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className={`w-full p-3 rounded-xl border ${errors.city ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                            placeholder="London"
                          />
                          {errors.city && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.city}</p>}
                        </div>
                        <div>
                          <label htmlFor="zip-input" className="block text-xs font-bold text-text-muted mb-1">ZIP / Postal</label>
                          <input
                            id="zip-input"
                            type="text"
                            name="zip"
                            value={formData.zip}
                            onChange={handleInputChange}
                            className={`w-full p-3 rounded-xl border ${errors.zip ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                            placeholder="SW1A 1AA"
                          />
                          {errors.zip && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.zip}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Right: Summary panel */}
                    <div className="bg-bg-cream/40 p-5 rounded-2xl border border-primary-medium/10 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif font-bold text-text-dark text-base mb-3 flex items-center gap-2">
                          <ShoppingBag className="w-4 h-4 text-primary-medium" /> Order Details
                        </h3>
                        <div className="max-h-48 overflow-y-auto space-y-2 pr-1 mb-4">
                          {cart.map((item) => (
                            <div key={item.id} className="flex justify-between items-center text-xs">
                              <span className="text-text-muted">{item.title} <span className="font-bold">x{item.quantity}</span></span>
                              <span className="font-semibold text-text-dark">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="border-t border-primary-medium/10 pt-4 space-y-2 text-xs">
                        <div className="flex justify-between text-text-muted">
                          <span>Subtotal</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-text-muted">
                          <span>Shipping</span>
                          <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-text-dark pt-2 border-t border-primary-medium/5">
                          <span>Total</span>
                          <span className="text-primary-dark font-serif">${total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left: Card details */}
                    <div className="space-y-4">
                      <h3 className="font-serif font-bold text-text-dark text-base flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-primary-medium" /> Payment Info
                      </h3>
                      
                      <div>
                        <label htmlFor="card-name-input" className="block text-xs font-bold text-text-muted mb-1">Name on Card</label>
                        <input
                          id="card-name-input"
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                          className={`w-full p-2.5 sm:p-3 rounded-xl border ${errors.cardName ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                          placeholder="Zayd Tahir"
                        />
                        {errors.cardName && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.cardName}</p>}
                      </div>

                      <div>
                        <label htmlFor="card-number-input" className="block text-xs font-bold text-text-muted mb-1">Card Number</label>
                        <input
                          id="card-number-input"
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          className={`w-full p-2.5 sm:p-3 rounded-xl border ${errors.cardNumber ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                          placeholder="4111 2222 3333 4444"
                        />
                        {errors.cardNumber && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.cardNumber}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="card-expiry-input" className="block text-xs font-bold text-text-muted mb-1">Expiry Date</label>
                          <input
                            id="card-expiry-input"
                            type="text"
                            name="cardExpiry"
                            value={formData.cardExpiry}
                            onChange={handleInputChange}
                            className={`w-full p-2.5 sm:p-3 rounded-xl border ${errors.cardExpiry ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                            placeholder="MM/YY"
                          />
                          {errors.cardExpiry && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.cardExpiry}</p>}
                        </div>
                        <div>
                          <label htmlFor="card-cvc-input" className="block text-xs font-bold text-text-muted mb-1">CVC / CVV</label>
                          <input
                            id="card-cvc-input"
                            type="text"
                            name="cardCvc"
                            value={formData.cardCvc}
                            onChange={handleInputChange}
                            className={`w-full p-2.5 sm:p-3 rounded-xl border ${errors.cardCvc ? 'border-accent-red' : 'border-primary-medium/20'} bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-medium`}
                            placeholder="123"
                          />
                          {errors.cardCvc && <p className="text-accent-red text-xs mt-1 font-semibold">{errors.cardCvc}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Right: Card preview graphic */}
                    <div className="flex flex-col justify-center items-center">
                      <div className="w-full max-w-xs h-40 sm:h-44 rounded-2xl bg-gradient-to-br from-primary-medium to-primary-dark text-white p-5 sm:p-6 flex flex-col justify-between shadow-lg relative overflow-hidden">
                        <div className="absolute right-[-40px] top-[-40px] w-36 h-36 rounded-full bg-white/5 pointer-events-none" />
                        <div className="flex justify-between items-start">
                          <span className="font-serif font-bold text-sm tracking-wide">Woodland Bank</span>
                          <span className="text-xs text-white/60 uppercase font-bold">Visa</span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-white/50">Card Number</p>
                          <p className="font-mono text-sm sm:text-base tracking-widest">
                            {formData.cardNumber
                              ? formData.cardNumber.replace(/\d{4}(?=.)/g, '$& ')
                              : '•••• •••• •••• ••••'}
                          </p>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <div>
                            <p className="text-white/40 text-[9px] uppercase">Card Holder</p>
                            <p className="font-semibold truncate max-w-[120px]">{formData.cardName || 'YOUR NAME'}</p>
                          </div>
                          <div>
                            <p className="text-white/40 text-[9px] uppercase">Expires</p>
                            <p className="font-semibold">{formData.cardExpiry || 'MM/YY'}</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-[10px] sm:text-xs text-text-muted mt-3 sm:mt-4 text-center">Your transactions are secured with military-grade 256-bit encryption.</p>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-6 sm:py-10 space-y-4 sm:space-y-6 flex flex-col items-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.2, 1] }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                    >
                      <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 text-primary-medium stroke-2" />
                    </motion.div>
                    <div className="space-y-2">
                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-text-dark">Thank you for snacking with us!</h3>
                      <p className="text-text-muted max-w-md mx-auto text-xs sm:text-sm">
                        Your order has been successfully placed. We have sent a confirmation email to <span className="font-semibold text-primary-dark">{formData.email}</span>.
                      </p>
                    </div>
                    <div className="bg-bg-cream/40 p-4 rounded-2xl border border-primary-medium/10 text-xs text-left max-w-sm w-full space-y-2">
                      <div className="flex justify-between">
                        <span className="font-bold text-text-muted">Order ID:</span>
                        <span className="font-mono text-primary-dark font-semibold">#WC-{Math.floor(100000 + Math.random() * 900000)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold text-text-muted">Delivery to:</span>
                        <span className="text-text-dark font-semibold">{formData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold text-text-muted">Est. Arrival:</span>
                        <span className="text-text-dark font-semibold">2-3 Business Days</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 sm:p-6 border-t border-primary-medium/10 bg-bg-card flex justify-between gap-4">
                {step !== 3 ? (
                  <>
                    <button
                      id="order-prev-btn"
                      onClick={step === 2 ? () => setStep(1) : handleClose}
                      className="px-4 sm:px-6 py-2 sm:py-2.5 border border-primary-medium text-primary-dark text-xs sm:text-sm font-bold rounded-full hover:bg-primary-medium/10 transition-colors focus:outline-none"
                    >
                      {step === 2 ? 'Back' : 'Cancel'}
                    </button>
                    <button
                      id="order-next-btn"
                      onClick={handleNextStep}
                      className="px-5 sm:px-8 py-2 sm:py-2.5 bg-primary-medium text-white text-xs sm:text-sm font-bold rounded-full hover:bg-primary-dark transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-md shadow-primary-medium/20 focus:outline-none"
                    >
                      {step === 2 ? 'Place Order' : 'Continue to Payment'}
                    </button>
                  </>
                ) : (
                  <button
                    id="order-done-btn"
                    onClick={handleClose}
                    className="w-full py-2.5 sm:py-3 bg-primary-medium text-white text-xs sm:text-sm font-bold rounded-full hover:bg-primary-dark transition-all text-center focus:outline-none"
                  >
                    Keep Snacking
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
