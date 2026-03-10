import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Lock, Shield, ExternalLink } from 'lucide-react';

const DURATION_MS = 2000;

export default function CheckoutTransition() {
  const { items, total } = useCart();
  const navigate = useNavigate();
  const barRef = useRef<HTMLDivElement>(null);

  // Redirect to cart if empty
  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart', { replace: true });
    }
  }, [items.length, navigate]);

  // Animate progress bar and redirect to checkout
  useEffect(() => {
    if (items.length === 0) return;

    requestAnimationFrame(() => {
      if (barRef.current) barRef.current.style.width = '100%';
    });

    const timer = setTimeout(() => {
      navigate('/checkout');
    }, DURATION_MS);

    return () => clearTimeout(timer);
  }, [items.length, navigate]);

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-kingston-blue to-kingston-light flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Lock icon with pulse */}
        <div className="relative inline-flex mb-8">
          <div className="absolute inset-0 bg-white/10 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
          <div className="relative w-20 h-20 bg-white/15 rounded-full flex items-center justify-center">
            <Lock className="w-10 h-10 text-white" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-white mb-3">
          Redirecting to Secure Checkout
        </h1>
        <p className="text-blue-200 mb-2">
          You are being securely redirected to our payment processor.
        </p>
        <p className="text-blue-300 text-sm mb-8">
          Total: <span className="text-white font-semibold">${total.toFixed(2)} CAD</span>
        </p>

        {/* Progress bar */}
        <div className="w-full bg-white/20 rounded-full h-1.5 mb-8">
          <div
            ref={barRef}
            className="bg-kingston-gold h-1.5 rounded-full ease-linear"
            style={{ width: '0%', transition: `width ${DURATION_MS}ms linear` }}
          />
        </div>

        {/* Trust indicators */}
        <div className="flex items-center justify-center gap-6 text-blue-200 text-xs">
          <span className="flex items-center gap-1.5">
            <Shield className="w-4 h-4" />
            256-bit SSL
          </span>
          <span className="flex items-center gap-1.5">
            <ExternalLink className="w-4 h-4" />
            Shopify Payments
          </span>
        </div>
      </div>
    </div>
  );
}
