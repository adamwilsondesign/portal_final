import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { outstandingBalances } from '../data';
import { Navigate } from 'react-router-dom';
import { Plus, Check, Calendar, AlertCircle } from 'lucide-react';

function formatDueDate(dateStr?: string) {
  if (!dateStr) return null;
  const date = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

  const formatted = date.toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' });

  if (days < 0) return { text: `Overdue — was due ${formatted}`, urgent: true, formatted };
  if (days <= 14) return { text: `Due ${formatted} (${days} days)`, urgent: true, formatted };
  return { text: `Due ${formatted}`, urgent: false, formatted };
}

function sourceSystemBadge(sourceSystem?: string) {
  if (!sourceSystem) return null;
  const abbrev =
    sourceSystem === 'SAP Financial' ? 'SAP' :
    sourceSystem === 'Parking Enforcement System' ? 'PES' :
    sourceSystem === 'Kingston Transit' ? 'KT' :
    sourceSystem === 'ActiveNet (Parks)' ? 'ActiveNet' :
    sourceSystem === 'Utilities Kingston CIS' ? 'UTL-CIS' :
    sourceSystem === 'Provincial Offences Court (ICON)' ? 'ICON' :
    sourceSystem;
  return (
    <span className="text-[10px] font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
      {abbrev}
    </span>
  );
}

export default function OutstandingBalances() {
  const { isAuthenticated } = useAuth();
  const { addItem, isInCart } = useCart();

  if (!isAuthenticated) return <Navigate to="/login" />;

  const totalOwing = outstandingBalances.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Outstanding Balances</h1>
          <p className="text-gray-500 mt-1">
            {outstandingBalances.length} unpaid items totalling <span className="font-semibold text-gray-700">${totalOwing.toFixed(2)}</span>
          </p>
        </div>
        <button
          onClick={() => outstandingBalances.forEach((item) => addItem(item))}
          className="hidden sm:inline-flex items-center gap-2 bg-kingston-accent text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-kingston-light transition-colors border-none cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add All to Cart
        </button>
      </div>

      {/* Table view */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Service</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3 hidden md:table-cell">Account #</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Source System</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Due Date</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Amount</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {outstandingBalances.map((item, idx) => {
              const inCart = isInCart(item.id);
              const due = formatDueDate(item.dueDate);
              return (
                <tr key={item.id} className={`${idx > 0 ? 'border-t border-gray-100' : ''} hover:bg-gray-50/50 transition-colors`}>
                  <td className="px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span className="text-sm font-mono text-gray-600">{item.accountNumber}</span>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    {sourceSystemBadge(item.sourceSystem)}
                  </td>
                  <td className="px-5 py-4 hidden sm:table-cell">
                    {due && (
                      <span className={`inline-flex items-center gap-1 text-xs font-medium ${due.urgent ? 'text-red-600' : 'text-gray-500'}`}>
                        {due.urgent ? <AlertCircle className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
                        {due.text}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-base font-semibold text-gray-900">${item.amount.toFixed(2)}</span>
                    {item.category === 'Property Tax' && (
                      <p className="text-[10px] text-amber-600 mt-0.5">+2% processing fee</p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => addItem(item)}
                      disabled={inCart}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border-none cursor-pointer ${
                        inCart
                          ? 'bg-green-50 text-green-700'
                          : 'bg-kingston-accent text-white hover:bg-kingston-light'
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          In Cart
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Pay Now
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
