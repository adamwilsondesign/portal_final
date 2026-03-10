import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { paymentHistory as historicalPayments } from '../data';
import { Navigate } from 'react-router-dom';
import { Download, FileText } from 'lucide-react';
import type { Transaction } from '../types';

export default function ReceiptsPage() {
  const { isAuthenticated } = useAuth();
  const { transactions } = useCart();

  if (!isAuthenticated) return <Navigate to="/login" />;

  const allTransactions: Transaction[] = [...transactions, ...historicalPayments];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Receipts</h1>
      <p className="text-gray-500 mb-6">Download receipts for your municipal payments</p>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Date</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Transaction ID</th>
              <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Description</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Amount</th>
              <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Receipt</th>
            </tr>
          </thead>
          <tbody>
            {allTransactions.map((txn, idx) => (
              <tr key={txn.id} className={`${idx > 0 ? 'border-t border-gray-100' : ''} hover:bg-gray-50/50 transition-colors`}>
                <td className="px-5 py-3 text-sm text-gray-600 whitespace-nowrap">
                  {new Date(txn.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-5 py-3">
                  <span className="text-sm font-mono text-gray-700">{txn.transactionId}</span>
                </td>
                <td className="px-5 py-3 hidden sm:table-cell">
                  <span className="text-sm text-gray-600">{txn.items.map((i) => i.name).join(', ')}</span>
                </td>
                <td className="px-5 py-3 text-right text-sm font-medium text-gray-900">
                  ${txn.total.toFixed(2)}
                </td>
                <td className="px-5 py-3 text-right">
                  <button className="inline-flex items-center gap-1.5 text-xs text-kingston-accent hover:underline bg-transparent border-none cursor-pointer p-0 font-medium">
                    <Download className="w-3.5 h-3.5" />
                    PDF
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
