import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';
import { CheckCircle, Download, Mail, AlertTriangle, ArrowRight, Printer } from 'lucide-react';

export default function ConfirmationPage() {
  const { completedTransaction } = useCart();
  const { user } = useAuth();

  if (!completedTransaction) return <Navigate to="/dashboard" />;

  const txn = completedTransaction;
  const hasPendingSync = txn.municipalSyncStatus === 'pending';

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-10 max-w-2xl mx-auto">
      <div className="text-center mb-8 animate-fade-in">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-full mb-4">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful</h1>
        <p className="text-gray-500">Your payment has been successfully processed.</p>
        <p className="text-sm text-gray-400 mt-1">
          A confirmation email has been sent to <span className="font-medium text-gray-600">{user?.email}</span>
        </p>
      </div>

      {/* Transaction Details */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 animate-fade-in">
        <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-100">
          <div>
            <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Transaction ID</p>
            <p className="font-mono text-sm font-medium text-gray-900 mt-0.5">{txn.transactionId}</p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-gray-400 uppercase tracking-wider font-medium">Date</p>
            <p className="text-sm text-gray-900 mt-0.5">
              {new Date(txn.date).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {txn.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span className="text-gray-600">{item.name}</span>
              <span className="text-gray-900 font-medium">${item.amount.toFixed(2)}</span>
            </div>
          ))}
          {txn.items.some((i) => i.convenienceFee > 0) && (
            <div className="flex justify-between text-sm text-amber-600">
              <span>Municipal Processing Fee</span>
              <span>${txn.items.reduce((s, i) => s + i.convenienceFee, 0).toFixed(2)}</span>
            </div>
          )}
          <div className="border-t border-gray-100 pt-2.5 flex justify-between font-semibold text-gray-900">
            <span>Total Paid</span>
            <span>${txn.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Municipal Sync Status */}
      {hasPendingSync && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3 animate-fade-in">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-amber-800">Municipal system update pending</p>
            <p className="text-xs text-amber-600 mt-1">
              Payment successful. Your payment is being synced with the municipal records system.
              This typically completes within 24 hours. No further action is required.
            </p>
          </div>
        </div>
      )}

      {/* Receipt Actions */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <button className="inline-flex items-center justify-center gap-1.5 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg font-medium text-xs hover:bg-gray-50 transition-colors cursor-pointer">
          <Download className="w-3.5 h-3.5" /> Download
        </button>
        <button className="inline-flex items-center justify-center gap-1.5 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg font-medium text-xs hover:bg-gray-50 transition-colors cursor-pointer">
          <Mail className="w-3.5 h-3.5" /> Email
        </button>
        <button className="inline-flex items-center justify-center gap-1.5 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg font-medium text-xs hover:bg-gray-50 transition-colors cursor-pointer">
          <Printer className="w-3.5 h-3.5" /> Print
        </button>
      </div>

      <div className="text-center">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-kingston-accent font-medium text-sm hover:underline no-underline"
        >
          Return to Dashboard <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
