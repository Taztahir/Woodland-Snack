import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, Bell } from 'lucide-react';

export default function NotificationToast({ toast, clearToast }) {
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      clearToast();
    }, 3500);

    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  return (
    <div id="toast-portal" className="fixed bottom-6 right-6 z-[100] max-w-sm pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="pointer-events-auto bg-primary-dark text-white border border-primary-medium/20 p-4 rounded-2xl shadow-2xl flex items-start gap-3.5"
            role="alert"
          >
            {/* Status Icon */}
            <div className="flex-shrink-0 mt-0.5">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-accent-yellow fill-accent-yellow/10" />
              ) : toast.type === 'promo' ? (
                <Sparkles className="w-5 h-5 text-accent-yellow fill-accent-yellow/10" />
              ) : (
                <Bell className="w-5 h-5 text-primary-light" />
              )}
            </div>

            {/* Message Body */}
            <div className="flex-1 text-left">
              {toast.title && <p className="font-serif font-extrabold text-sm leading-snug">{toast.title}</p>}
              <p className="text-xs text-white/80 mt-0.5 leading-relaxed font-medium">{toast.message}</p>
            </div>

            {/* Close Button */}
            <button
              onClick={clearToast}
              className="text-white/40 hover:text-white text-xs font-bold p-1 self-start transition-colors"
              aria-label="Dismiss alert"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
