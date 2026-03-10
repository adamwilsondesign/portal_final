import { X, Building2 } from 'lucide-react';
import type { Transaction } from '../types';

interface InvoiceModalProps {
  transaction: Transaction;
  onClose: () => void;
}

export default function InvoiceModal({ transaction, onClose }: InvoiceModalProps) {
  const subtotal = transaction.items.reduce((sum, item) => sum + item.amount, 0);
  const totalFees = transaction.items.reduce((sum, item) => sum + item.convenienceFee, 0);

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto p-8 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 transition-colors bg-transparent border-none cursor-pointer text-gray-400 hover:text-gray-600"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">City of Kingston</h2>
              <p className="text-sm text-gray-500">216 Ontario St, Kingston, ON K7L 2Z3</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">INVOICE</p>
            <p className="text-sm text-gray-400 mt-1">#{transaction.transactionId}</p>
          </div>
        </div>

        {/* Invoice info row */}
        <div className="grid grid-cols-2 gap-6 mb-8 pb-6 border-b border-gray-100">
          <div>
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Bill To
            </p>
            <p className="text-sm font-medium text-gray-900">David Chen</p>
            <p className="text-sm text-gray-500">125 Princess St</p>
            <p className="text-sm text-gray-500">Kingston, ON K7L 1A1</p>
            <p className="text-sm text-gray-500 mt-1">david.chen@email.com</p>
          </div>
          <div className="text-right">
            <div className="mb-3">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Invoice Date
              </p>
              <p className="text-sm text-gray-700">
                {new Date(transaction.date).toLocaleDateString('en-CA', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
                Account ID
              </p>
              <p className="text-sm text-gray-700">KNG-2024-08291</p>
            </div>
          </div>
        </div>

        {/* Line items table */}
        <div className="mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                  Service
                </th>
                <th className="text-right py-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="text-right py-2 text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                  Fee
                </th>
              </tr>
            </thead>
            <tbody>
              {transaction.items.map((item) => (
                <tr key={item.id} className="border-b border-gray-50">
                  <td className="py-3">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
                  </td>
                  <td className="text-right py-3 text-gray-700 font-medium">
                    ${item.amount.toFixed(2)}
                  </td>
                  <td className="text-right py-3 text-gray-500">
                    {item.convenienceFee > 0 ? `$${item.convenienceFee.toFixed(2)}` : '--'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end mb-8">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-gray-700 font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Processing Fees</span>
              <span className="text-gray-700 font-medium">
                {totalFees > 0 ? `$${totalFees.toFixed(2)}` : '$0.00'}
              </span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="font-bold text-gray-900 text-lg">
                ${transaction.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Payment status badge */}
        <div className="flex items-center justify-center mb-6">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
              transaction.status === 'completed'
                ? 'bg-green-50 text-green-700 border border-green-200'
                : transaction.status === 'pending'
                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                transaction.status === 'completed'
                  ? 'bg-green-500'
                  : transaction.status === 'pending'
                    ? 'bg-amber-500'
                    : 'bg-red-500'
              }`}
            />
            {transaction.status === 'completed'
              ? 'Paid'
              : transaction.status === 'pending'
                ? 'Pending'
                : 'Failed'}
          </span>
        </div>

        {/* Footer */}
        <div className="text-center border-t border-gray-100 pt-6">
          <p className="text-sm text-gray-500">Thank you for your payment</p>
          <p className="text-xs text-gray-400 mt-1">
            Powered by Shopify Payments &middot; Processed by Lazer Technologies
          </p>
        </div>

        {/* Close button at bottom */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors border-none cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
