import React, { useState, useEffect } from 'react';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesGrid from './components/FeaturesGrid';
import TealGrid from './components/TealGrid';
import Showcase from './components/Showcase';
import CoconutBalls from './components/CoconutBalls';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import OrderModal from './components/OrderModal';
import NotificationToast from './components/NotificationToast';

// Assets
import heroSnacks from './assets/hero_snacks.png';
import snackBurger from './assets/snack_burger.png';
import snackStrawberry from './assets/snack_strawberry.png';
import snackOrange from './assets/snack_orange.png';
import snackBalls from './assets/snack_balls.png';

export default function App() {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('woodland-theme');
    return saved || 'light';
  });

  // Cart State
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('woodland-cart');
    return saved ? JSON.parse(saved) : [];
  });

  // UI Drawer/Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Crisps');
  const [toast, setToast] = useState(null);

  // Sync theme to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('woodland-theme', theme);
  }, [theme]);

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem('woodland-cart', JSON.stringify(cart));
  }, [cart]);

  // Hero Item switcher data map
  const HERO_ITEMS = {
    Crisps: {
      title: 'Crispy Potato Crisps',
      price: 4.99,
      image: heroSnacks,
      description: 'Slow-cooked kettle chips seasoned with sea salt and organic garden herbs. Rich, savory, and incredibly crunchy.',
      calories: '120 kcal/serving',
      weight: '150g'
    },
    Burger: {
      title: 'Organic Mini Slider',
      price: 6.99,
      image: snackBurger,
      description: 'A freshly toasted sesame slider bun filled with a house-made veggie patty, melted cheddar, lettuce, and herb sauce.',
      calories: '280 kcal/serving',
      weight: '180g'
    },
    Berries: {
      title: 'Fresh Strawberry Delight',
      price: 5.49,
      image: snackStrawberry,
      description: 'Hand-picked organic strawberries, dehydrated at low temperature to preserve intense sweet flavor and essential nutrients.',
      calories: '60 kcal/serving',
      weight: '100g'
    },
    FruitChips: {
      title: 'Dried Orange Chips',
      price: 4.89,
      image: snackOrange,
      description: 'Crispy dried orange slices bursting with citrus flavor. Rich in Vitamin C and fiber, perfect for healthy guilt-free munching.',
      calories: '80 kcal/serving',
      weight: '120g'
    }
  };

  // Cart Handlers
  const handleAddToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);
      if (existing) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });

    setToast({
      type: 'success',
      title: 'Added to Bag',
      message: `Yum! ${item.title} has been added to your snack bag.`
    });
  };

  const handleUpdateQuantity = (itemId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(itemId);
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === itemId ? { ...item, quantity: newQty } : item
        )
      );
    }
  };

  const handleRemoveFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
    setToast({
      type: 'info',
      title: 'Removed Item',
      message: 'Item has been removed from your bag.'
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Theme Toggler
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    setToast({
      type: 'success',
      title: 'Theme Switched',
      message: `Interface toggled to ${theme === 'light' ? 'dark' : 'light'} mode.`
    });
  };

  // Checkout triggers
  const handleCheckoutTrigger = () => {
    setIsCartOpen(false);
    setIsOrderOpen(true);
  };

  const handleDirectOrderTrigger = () => {
    // If cart is empty, add the active hero item automatically as a convenient shortcut!
    if (cart.length === 0) {
      const activeItem = HERO_ITEMS[activeCategory];
      handleAddToCart({
        id: activeCategory,
        title: activeItem.title,
        price: activeItem.price,
        image: activeItem.image,
        weight: activeItem.weight
      });
    }
    setIsOrderOpen(true);
  };

  // Sample Request Handler
  const handleSampleRequest = () => {
    handleAddToCart({
      id: 'coconut-sample',
      title: 'Crunchy Coconut Ball (Free Sample)',
      price: 0.0,
      image: snackBalls,
      weight: '16g'
    });
    setIsOrderOpen(true);
  };

  // Newsletter Success Handler
  const handleSubscribeSuccess = (email) => {
    setToast({
      type: 'promo',
      title: 'Subscription Confirmed!',
      message: `Welcome to Woodland Cloves! A 20% discount code has been sent to ${email}.`
    });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-bg-cream transition-colors duration-300">
      
      {/* Navigation */}
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
        onOrderClick={handleDirectOrderTrigger}
      />

      {/* Main Content Layout */}
      <main className="focus:outline-none">
        {/* Hero Banner Section */}
        <Hero
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          items={HERO_ITEMS}
          onAddToCart={handleAddToCart}
          onOrderClick={handleDirectOrderTrigger}
        />

        {/* 4 Cards Features Grid */}
        <FeaturesGrid onAddToCart={handleAddToCart} />

        {/* 3 Teal Cards Signature Grid */}
        <TealGrid onAddToCart={handleAddToCart} />

        {/* Showcase Medley Rows */}
        <Showcase onAddToCart={handleAddToCart} />

        {/* Energy Balls Signature Section */}
        <CoconutBalls
          onAddToCart={handleAddToCart}
          onSampleClick={handleSampleRequest}
        />

        {/* Crimson Newsletter CTA */}
        <CtaBanner onSubscribeSuccess={handleSubscribeSuccess} />
      </main>

      {/* Footer Details */}
      <Footer />

      {/* Cart Sliding Panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={handleUpdateQuantity}
        removeFromCart={handleRemoveFromCart}
        onCheckout={handleCheckoutTrigger}
      />

      {/* Order Checkout Modal */}
      <OrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        cart={cart}
        clearCart={handleClearCart}
      />

      {/* Floating Micro-interaction Toast Alerts */}
      <NotificationToast toast={toast} clearToast={() => setToast(null)} />

    </div>
  );
}
