import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';
import { CheckCircle, Download, Mail, AlertTriangle, ArrowRight, Printer, Check, Clock, XCircle } from 'lucide-react';
import type { ThirdPartyUpdate } from '../types';

function generateThirdPartyUpdates(items: { sourceSystem?: string }[]): ThirdPartyUpdate[] {
  const systemMap = new Map<string, ThirdPartyUpdate>();

  items.forEach((item) => {
    const sys = item.sourceSystem || 'Municipal System';
    if (!systemMap.has(sys)) {
      // Most systems sync, random chance of pending
      const rand = Math.random();
      const status: ThirdPartyUpdate['status'] = rand > 0.2 ? 'success' : 'pending';
      systemMap.set(sys, {
        system: sys,
        status,
        timestamp: status === 'success' ? new Date().toISOString() : undefined,
        retryCount: status === 'pending' ? 0 : undefined,
      });
    }
  });

  return Array.from(systemMap.values());
}

export default function ConfirmationPage() {
  const { completedTransaction } = useCart();
  const { user } = useAuth();

  if (!completedTransaction) return <Navigate to="/dashboard" />;

  const txn = completedTransaction;
  const hasPendingSync = txn.municipalSyncStatus === 'pending';
  const thirdPartyUpdates = txn.thirdPartyUpdates ?? generateThirdPartyUpdates(txn.items);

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

      {/* Third-Party System Updates */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 animate-fade-in">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Third-Party System Updates</h3>
        <div className="space-y-2.5">
          {thirdPartyUpdates.map((update) => (
            <div key={update.system} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2.5">
                {update.status === 'success' && (
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                )}
                {update.status === 'pending' && (
                  <div className="w-5 h-5 bg-amber-100 rounded-full flex items-center justify-center">
                    <Clock className="w-3 h-3 text-amber-600" />
                  </div>
                )}
                {update.status === 'failed' && (
                  <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center">
                    <XCircle className="w-3 h-3 text-red-600" />
                  </div>
                )}
                <span className="text-sm text-gray-700">{update.system}</span>
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                update.status === 'success' ? 'bg-green-50 text-green-700' :
                update.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                'bg-red-50 text-red-700'
              }`}>
                {update.status === 'success' ? 'Synced' :
                 update.status === 'pending' ? 'Pending' :
                 'Failed'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Receipt Actions */}
      <div className="grid grid-cols-3 gap-3 mb-6">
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

      {/* Demo: Failure Scenario */}
      <div className="mb-8">
        <Link
          to="/failure-demo"
          className="inline-flex items-center justify-center gap-2 w-full border-2 border-amber-300 text-amber-700 bg-amber-50 px-4 py-2.5 rounded-lg font-medium text-sm hover:bg-amber-100 transition-colors no-underline"
        >
          <AlertTriangle className="w-4 h-4" />
          Demo: Simulate Failure Scenario
        </Link>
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
