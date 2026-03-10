import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useEntity } from '../context/EntityContext';
import { Lock, ChevronDown, Tag } from 'lucide-react';
import type { Transaction } from '../types';

export default function CheckoutPage() {
  const { items, subtotal, convenienceFeeTotal, tax, total, clearCart, setCompletedTransaction, addTransaction } = useCart();
  const { user } = useAuth();
  const { branding } = useEntity();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [processingPhase, setProcessingPhase] = useState<'authorizing' | 'authorized' | 'settling' | null>(null);
  const [authCode, setAuthCode] = useState('');
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [billingName, setBillingName] = useState(user?.name || '');
  const [billingAddress, setBillingAddress] = useState(user?.address || '');
  const [billingCity, setBillingCity] = useState(user?.city || '');
  const [billingProvince, setBillingProvince] = useState(user?.province || '');
  const [billingPostal, setBillingPostal] = useState('K7L 1A1');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [discountCode, setDiscountCode] = useState('');
  const [showDiscount, setShowDiscount] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (items.length === 0 && !processing && !submitted) return <Navigate to="/cart" />;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Phase 1: Authorizing payment
    setProcessingPhase('authorizing');
    await new Promise((r) => setTimeout(r, 1500));

    // Phase 2: Authorization approved
    const generatedAuthCode = `AUTH-${Math.floor(Math.random() * 900000 + 100000)}`;
    setAuthCode(generatedAuthCode);
    setProcessingPhase('authorized');
    await new Promise((r) => setTimeout(r, 500));

    // Phase 3: Processing settlement
    setProcessingPhase('settling');
    await new Promise((r) => setTimeout(r, 500));

    const txnId = `TXN-KNG-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 9000 + 1000)}`;
    const transaction: Transaction = {
      id: `txn-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      items: [...items],
      total,
      status: 'completed',
      transactionId: txnId,
      municipalSyncStatus: Math.random() > 0.3 ? 'synced' : 'pending',
      authorization: {
        authCode: generatedAuthCode,
        status: 'settled',
        timestamp: new Date().toISOString(),
        processorRef: `MONERIS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 900000 + 100000)}`,
        cardLast4: cardNumber.slice(-4) || '4829',
        cardBrand: 'Visa',
      },
    };

    setCompletedTransaction(transaction);
    addTransaction(transaction);
    setSubmitted(true);
    clearCart();
    navigate('/confirmation');
  };

  const renderProcessingState = () => {
    if (processingPhase === 'authorizing') {
      return (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Authorizing payment...
        </>
      );
    }
    if (processingPhase === 'authorized') {
      return (
        <>
          <svg className="w-5 h-5 text-green-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span>Authorization approved <span className="font-mono text-xs opacity-75">{authCode}</span></span>
        </>
      );
    }
    if (processingPhase === 'settling') {
      return (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Processing settlement...
        </>
      );
    }
    return null;
  };

  return (
    <div className="shopify-checkout min-h-screen bg-[#fafafa]">
      {/* Shopify-style top bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-xl font-semibold text-gray-900">{branding.name} — Checkout</h1>
        </div>
      </div>

      <form onSubmit={handlePay}>
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* LEFT COLUMN — Contact, Billing, Payment */}
            <div className="lg:col-span-3 space-y-6">
              {/* Express Checkout */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <p className="text-sm text-gray-500 text-center mb-4">Express checkout</p>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    className="bg-[#5a31f4] text-white py-3 rounded-md text-sm font-medium border-none cursor-pointer hover:opacity-90"
                  >
                    Shop Pay
                  </button>
                  <button
                    type="button"
                    className="bg-[#ffc439] text-[#003087] py-3 rounded-md text-sm font-bold border-none cursor-pointer hover:opacity-90"
                  >
                    PayPal
                  </button>
                  <button
                    type="button"
                    className="bg-black text-white py-3 rounded-md text-sm font-medium border-none cursor-pointer hover:opacity-90"
                  >
                    Google Pay
                  </button>
                </div>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="px-3 bg-white text-gray-500">OR</span>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">Contact</h2>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
                  placeholder="Email"
                  required
                />
                <label className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Email me with news and offers
                </label>
              </div>

              {/* Billing Address */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">Billing address</h2>
                <div className="space-y-3">
                  <div className="relative">
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Canada</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                  <input
                    type="text"
                    value={billingName}
                    onChange={(e) => setBillingName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Full name"
                    required
                  />
                  <input
                    type="text"
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Address"
                    required
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={billingCity}
                      onChange={(e) => setBillingCity(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="City"
                      required
                    />
                    <div className="relative">
                      <select
                        value={billingProvince}
                        onChange={(e) => setBillingProvince(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="ON">Ontario</option>
                        <option value="QC">Quebec</option>
                        <option value="BC">British Columbia</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                    <input
                      type="text"
                      value={billingPostal}
                      onChange={(e) => setBillingPostal(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Postal code"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">Payment</h2>
                <p className="text-xs text-gray-500 mb-3">All transactions are secure and encrypted.</p>
                <div className="border border-blue-500 rounded-md overflow-hidden">
                  <div className="bg-blue-50 px-4 py-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">Credit card</span>
                    <div className="flex gap-1">
                      <div className="w-8 h-5 bg-blue-700 rounded text-white text-[10px] flex items-center justify-center font-bold">VISA</div>
                      <div className="w-8 h-5 bg-red-500 rounded text-white text-[10px] flex items-center justify-center font-bold">MC</div>
                      <div className="w-8 h-5 bg-blue-400 rounded text-white text-[10px] flex items-center justify-center font-bold">AMEX</div>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Card number"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Expiration date (MM / YY)"
                      />
                      <input
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="px-4 py-3 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Security code"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="submit"
                disabled={processing}
                className="w-full bg-[#1773b0] text-white py-4 rounded-lg font-semibold text-base hover:bg-[#145f91] transition-colors border-none cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {processing ? (
                  renderProcessingState()
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Pay ${total.toFixed(2)}
                  </>
                )}
              </button>
            </div>

            {/* RIGHT COLUMN — Order Summary */}
            <div className="lg:col-span-2">
              <div className="bg-[#f5f5f5] rounded-lg border border-gray-200 p-6 sticky top-8">
                <h2 className="font-semibold text-gray-900 mb-4">Order summary</h2>

                {/* Line Items */}
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start gap-3">
                      <div className="w-14 h-14 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-400 shrink-0 relative">
                        <span className="text-lg">
                          {item.category === 'Property Tax'
                            ? '🏠'
                            : item.category === 'Parking'
                            ? '🅿️'
                            : item.category === 'Transit'
                            ? '🚌'
                            : '📋'}
                        </span>
                        <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                          1
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500">{item.category}</p>
                      </div>
                      <p className="text-sm text-gray-900 shrink-0">
                        ${item.amount.toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Discount Code */}
                {!showDiscount ? (
                  <button
                    type="button"
                    onClick={() => setShowDiscount(true)}
                    className="flex items-center gap-1.5 text-sm text-blue-600 hover:underline mb-4 bg-transparent border-none cursor-pointer p-0"
                  >
                    <Tag className="w-4 h-4" />
                    Add discount code
                  </button>
                ) : (
                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Discount code"
                    />
                    <button
                      type="button"
                      className="px-4 py-2 bg-gray-200 text-gray-600 rounded-md text-sm border-none cursor-pointer hover:bg-gray-300"
                    >
                      Apply
                    </button>
                  </div>
                )}

                <div className="border-t border-gray-300 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {convenienceFeeTotal > 0 && (
                    <div className="flex justify-between text-gray-600">
                      <span>Municipal Processing Fee</span>
                      <span>${convenienceFeeTotal.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-300 pt-3 flex justify-between font-semibold text-gray-900 text-lg">
                    <span>Total</span>
                    <span>
                      <span className="text-xs text-gray-500 mr-1">CAD</span>
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
