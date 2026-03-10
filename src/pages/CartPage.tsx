import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingCart, ArrowRight, Info, Shield } from 'lucide-react';

export default function CartPage() {
  const { items, removeItem, subtotal, convenienceFeeTotal, tax, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 py-16 text-center max-w-lg mx-auto">
        <ShoppingCart className="w-14 h-14 text-gray-300 mx-auto mb-4" />
        <h1 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
        <p className="text-sm text-gray-500 mb-6">
          Add municipal services from your dashboard or balances page to get started.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 bg-kingston-accent text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-kingston-light transition-colors no-underline"
        >
          Go to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl">
      <h1 className="text-xl font-bold text-gray-900 mb-1">Payment Cart</h1>
      <p className="text-sm text-gray-500 mb-6">{items.length} item{items.length !== 1 ? 's' : ''} ready for payment</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-200 p-4 flex justify-between items-start card-hover">
              <div className="flex-1 mr-3 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900">{item.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5 truncate">{item.description}</p>
                {item.convenienceFee > 0 && (
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] text-amber-600">
                    <Info className="w-3.5 h-3.5" />
                    Municipal Processing Fee (2%): ${item.convenienceFee.toFixed(2)}
                  </div>
                )}
              </div>
              <div className="text-right shrink-0 flex items-start gap-2">
                <p className="text-base font-bold text-gray-900">${item.amount.toFixed(2)}</p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-1.5 text-gray-400 hover:text-danger hover:bg-red-50 rounded-lg transition-colors bg-transparent border-none cursor-pointer"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-20">
            <h2 className="text-sm font-semibold text-gray-900 mb-4">Order Summary</h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({items.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {convenienceFeeTotal > 0 && (
                <div className="flex justify-between text-amber-600">
                  <span>Municipal Processing Fee</span>
                  <span>${convenienceFeeTotal.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2.5 flex justify-between font-semibold text-gray-900 text-base">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <Link
              to="/checkout-redirect"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-kingston-accent text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-kingston-light transition-colors no-underline"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-gray-400">
              <Shield className="w-3 h-3" />
              Secured by Shopify Payments
            </div>

            <Link
              to="/dashboard"
              className="mt-3 w-full inline-flex items-center justify-center text-xs text-gray-500 hover:text-kingston-accent no-underline"
            >
              Continue browsing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
