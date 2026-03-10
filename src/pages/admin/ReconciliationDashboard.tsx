import {
  settlementBatches,
  glAccountMappings,
  paymentMethodBreakdown,
  dailySummary,
  exceptionQueue,
} from '../../data/reconciliationData';
import StatusBadge from '../../components/StatusBadge';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function fmt(n: number): string {
  return n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function statusVariant(s: string): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  switch (s) {
    case 'reconciled':
      return 'success';
    case 'deposited':
      return 'info';
    case 'settled':
      return 'neutral';
    case 'pending':
      return 'warning';
    default:
      return 'neutral';
  }
}

const methodColors: Record<string, string> = {
  visa: 'bg-blue-500',
  mastercard: 'bg-orange-500',
  amex: 'bg-indigo-500',
  debit: 'bg-green-500',
  cash: 'bg-gray-500',
  cheque: 'bg-amber-500',
  online: 'bg-cyan-500',
};

const methodLabels: Record<string, string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  amex: 'Amex',
  debit: 'Debit',
  cash: 'Cash',
  cheque: 'Cheque',
  online: 'Online / eTransfer',
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function ReconciliationDashboard() {
  /* Compute today's summary (last entry) */
  const today = dailySummary[dailySummary.length - 1];

  /* Settled batches = reconciled + deposited */
  const settledBatches = settlementBatches.filter(
    (b) => b.status === 'reconciled' || b.status === 'deposited',
  );
  const settledTotal = settledBatches.reduce((s, b) => s + b.netAmount, 0);

  /* Pending */
  const pendingBatches = settlementBatches.filter((b) => b.status === 'pending');
  const pendingTotal = pendingBatches.reduce((s, b) => s + b.netAmount, 0);

  /* Exception count */
  const openExceptions = exceptionQueue.filter((e) => e.status !== 'resolved').length;

  /* Convenience fee separation */
  const totalFees = settlementBatches.reduce((s, b) => s + b.fees, 0);
  const totalGross = settlementBatches.reduce((s, b) => s + b.grossAmount, 0);
  const totalNet = settlementBatches.reduce((s, b) => s + b.netAmount, 0);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Reconciliation Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Settlement monitoring, GL mappings, and payment analytics
        </p>
      </div>

      {/* ---- Top summary cards ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Today's volume */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Today&apos;s Volume
            </span>
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h4l3 8 4-16 3 8h4" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{today.transactionCount}</p>
          <p className="text-xs text-gray-400 mt-1">${fmt(today.totalAmount)} total</p>
        </div>

        {/* Settled */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Settled
            </span>
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">${fmt(settledTotal)}</p>
          <p className="text-xs text-gray-400 mt-1">{settledBatches.length} batches</p>
        </div>

        {/* Pending */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Pending
            </span>
            <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">${fmt(pendingTotal)}</p>
          <p className="text-xs text-gray-400 mt-1">{pendingBatches.length} batches</p>
        </div>

        {/* Exceptions */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Exceptions
            </span>
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{openExceptions}</p>
          <p className="text-xs text-gray-400 mt-1">open items requiring review</p>
        </div>
      </div>

      {/* ---- Daily Settlement Report ---- */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Daily Settlement Report</h2>
          <p className="text-xs text-gray-400 mt-0.5">March 2025 settlement batches</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Batch ID</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Txns</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Gross</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Fees</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Net</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {settlementBatches.map((batch, idx) => (
                <tr
                  key={batch.id}
                  className={`${idx > 0 ? 'border-t border-gray-100' : ''} hover:bg-gray-50/50 transition-colors`}
                >
                  <td className="px-5 py-3 text-sm text-gray-600 whitespace-nowrap">{batch.date}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{batch.processorBatchId}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right">{batch.transactionCount}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">${fmt(batch.grossAmount)}</td>
                  <td className="px-5 py-3 text-sm text-red-600 text-right">-${fmt(batch.fees)}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-semibold">${fmt(batch.netAmount)}</td>
                  <td className="px-5 py-3 text-center">
                    <StatusBadge status={batch.status} variant={statusVariant(batch.status)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---- Batch vs Real-Time ---- */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 card-hover">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900">Batch vs Real-Time Processing</h2>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Real-Time</span>
            <div className="relative w-10 h-5 bg-gray-200 rounded-full">
              <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
            </div>
            <span className="text-xs text-gray-900 font-medium">Batch</span>
          </div>
        </div>
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
          <p className="text-sm text-blue-800 leading-relaxed">
            Kingston uses <strong>batch mode</strong> &mdash; transactions are posted to D365 at end
            of business day for cost efficiency. Each day&apos;s transactions are grouped into a
            settlement batch, reducing the number of API calls to Dynamics 365 and minimizing
            per-transaction ERP licensing costs.
          </p>
        </div>
      </div>

      {/* ---- GL Account Mapping ---- */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-8">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">GL Account Mapping</h2>
          <p className="text-xs text-gray-400 mt-0.5">Revenue types to Dynamics 365 General Ledger accounts</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Revenue Type</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">GL Account</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Description</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Department</th>
              </tr>
            </thead>
            <tbody>
              {glAccountMappings.map((mapping, idx) => (
                <tr
                  key={mapping.glAccount}
                  className={`${idx > 0 ? 'border-t border-gray-100' : ''} hover:bg-gray-50/50 transition-colors`}
                >
                  <td className="px-5 py-3 text-sm text-gray-900 font-medium">{mapping.revenueType}</td>
                  <td className="px-5 py-3 text-sm text-gray-600 font-mono">{mapping.glAccount}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{mapping.glDescription}</td>
                  <td className="px-5 py-3 text-sm text-gray-500">{mapping.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---- Convenience Fee Separation ---- */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8 card-hover">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Convenience Fee Separation</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Total Gross Revenue
            </p>
            <p className="text-xl font-bold text-gray-900">${fmt(totalGross)}</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Processing Fees
            </p>
            <p className="text-xl font-bold text-red-700">-${fmt(totalFees)}</p>
            <p className="text-[10px] text-gray-400 mt-1">
              {((totalFees / totalGross) * 100).toFixed(2)}% of gross
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
              Net to City
            </p>
            <p className="text-xl font-bold text-green-700">${fmt(totalNet)}</p>
          </div>
        </div>
      </div>

      {/* ---- Payment Method Breakdown ---- */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 card-hover">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Payment Method Breakdown</h2>
        <div className="space-y-3">
          {Object.entries(paymentMethodBreakdown)
            .sort(([, a], [, b]) => b - a)
            .map(([method, pct]) => (
              <div key={method} className="flex items-center gap-3">
                <span className="text-sm text-gray-700 font-medium w-32 shrink-0">
                  {methodLabels[method] ?? method}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${methodColors[method] ?? 'bg-gray-500'} transition-all`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-sm text-gray-600 font-semibold w-14 text-right">
                  {pct}%
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
