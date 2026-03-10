import { useState } from 'react';
import type { AuditTrailStep } from '../../types';
import { auditTrailData } from '../../data/reconciliationData';
import StepTimeline from '../../components/StepTimeline';
import StatusBadge from '../../components/StatusBadge';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function fmt(n: number): string {
  return n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function statusVariant(s: string): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  switch (s) {
    case 'completed':
      return 'success';
    case 'pending':
      return 'warning';
    case 'failed':
      return 'danger';
    default:
      return 'neutral';
  }
}

function formatTimestamp(ts: string): string {
  return new Date(ts).toLocaleString('en-CA', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function AuditTrail() {
  const txnIds = Object.keys(auditTrailData);
  const [selectedTxn, setSelectedTxn] = useState(txnIds[0]);

  const trail: AuditTrailStep[] = auditTrailData[selectedTxn] ?? [];

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Audit Trail</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Trace a transaction through every system it touches
        </p>
      </div>

      {/* Transaction selector + print */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <label htmlFor="txn-select" className="text-sm font-medium text-gray-700">
            Transaction:
          </label>
          <select
            id="txn-select"
            value={selectedTxn}
            onChange={(e) => setSelectedTxn(e.target.value)}
            className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-kingston-accent/30 focus:border-kingston-accent"
          >
            {txnIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>

        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-all cursor-pointer">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print Audit Report
        </button>
      </div>

      {/* Timeline card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 card-hover">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-gray-900">Transaction Trace</h2>
          <span className="text-xs text-gray-400 font-mono">{selectedTxn}</span>
        </div>

        <StepTimeline
          steps={trail.map((s) => ({
            label: `${s.step}. ${s.label}`,
            description: s.system,
            status:
              s.status === 'completed'
                ? 'completed'
                : s.status === 'failed'
                  ? 'failed'
                  : 'pending',
            timestamp: formatTimestamp(s.timestamp),
            detail: `${s.reference} \u2014 $${fmt(s.amount)}`,
          }))}
          direction="vertical"
          animated
        />
      </div>

      {/* Detail table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Step Details</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Step</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">System</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Reference</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Amount</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Timestamp</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {trail.map((step, idx) => (
                <tr
                  key={step.step}
                  className={`${idx > 0 ? 'border-t border-gray-100' : ''} ${
                    step.status === 'failed' ? 'bg-red-50/30' : ''
                  } hover:bg-gray-50/50 transition-colors`}
                >
                  <td className="px-5 py-3 text-sm text-gray-600">{step.step}. {step.label}</td>
                  <td className="px-5 py-3 text-sm text-gray-900">{step.system}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{step.reference}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">${fmt(step.amount)}</td>
                  <td className="px-5 py-3 text-xs text-gray-500">{formatTimestamp(step.timestamp)}</td>
                  <td className="px-5 py-3 text-center">
                    <StatusBadge status={step.status} variant={statusVariant(step.status)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
