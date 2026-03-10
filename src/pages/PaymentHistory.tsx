import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { paymentHistory as historicalPayments } from '../data';
import { Navigate } from 'react-router-dom';
import { Check, AlertTriangle, Download, Receipt, FileText, Search } from 'lucide-react';
import type { Transaction } from '../types';

export default function PaymentHistory() {
  const { isAuthenticated } = useAuth();
  const { transactions } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'processing'>('all');

  if (!isAuthenticated) return <Navigate to="/login" />;

  const allTransactions: Transaction[] = [...transactions, ...historicalPayments];

  const filteredTransactions = allTransactions.filter((txn) => {
    // Status filter
    if (statusFilter === 'completed' && txn.municipalSyncStatus !== 'synced') return false;
    if (statusFilter === 'processing' && txn.municipalSyncStatus === 'synced') return false;

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchesName = txn.items.some((i) => i.name.toLowerCase().includes(query));
      const matchesTxnId = txn.transactionId.toLowerCase().includes(query);
      const matchesDate = txn.date.includes(query);
      if (!matchesName && !matchesTxnId && !matchesDate) return false;
    }

    return true;
  });

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Payment History</h1>
          <p className="text-sm text-gray-500 mt-0.5">{allTransactions.length} transactions</p>
        </div>
        <button className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-3 py-2 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors cursor-pointer">
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>

      {/* Search / Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by service name, transaction ID, or date..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-kingston-accent focus:border-transparent bg-white text-gray-900"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'completed' | 'processing')}
          className="px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-kingston-accent"
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="processing">Processing</option>
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="text-center py-16">
          <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">
            {allTransactions.length === 0 ? 'No payment history yet' : 'No transactions match your filters'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Service</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3 hidden md:table-cell">Transaction ID</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Amount</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Status</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn, idx) => (
                <tr key={txn.id} className={`${idx > 0 ? 'border-t border-gray-100' : ''} hover:bg-gray-50/50 transition-colors`}>
                  <td className="px-5 py-3.5 text-sm text-gray-600 whitespace-nowrap">
                    {new Date(txn.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-gray-900">{txn.items.map((i) => i.name).join(', ')}</p>
                    {txn.items.some((i) => i.convenienceFee > 0) && (
                      <p className="text-[11px] text-amber-600 mt-0.5">
                        Includes ${txn.items.reduce((s, i) => s + i.convenienceFee, 0).toFixed(2)} processing fee
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-3.5 hidden md:table-cell">
                    <span className="text-xs font-mono text-gray-400">{txn.transactionId}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="text-sm font-semibold text-gray-900">${txn.total.toFixed(2)}</span>
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    {txn.municipalSyncStatus === 'synced' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                        <Check className="w-3 h-3" /> Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                        <AlertTriangle className="w-3 h-3" /> Processing
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="inline-flex items-center gap-1 text-xs text-kingston-accent hover:underline bg-transparent border-none cursor-pointer p-0 font-medium">
                      <FileText className="w-3.5 h-3.5" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
