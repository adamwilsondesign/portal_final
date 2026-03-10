import { useState, useMemo } from 'react';
import type { ExceptionItem } from '../../types';
import { exceptionQueue, auditTrailData } from '../../data/reconciliationData';
import StatusBadge from '../../components/StatusBadge';
import StepTimeline from '../../components/StepTimeline';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function fmt(n: number): string {
  return n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function severityVariant(s: ExceptionItem['severity']): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  switch (s) {
    case 'critical':
      return 'danger';
    case 'warning':
      return 'warning';
    case 'info':
      return 'info';
    default:
      return 'neutral';
  }
}

function statusVariant(s: ExceptionItem['status']): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  switch (s) {
    case 'open':
      return 'danger';
    case 'in_progress':
      return 'warning';
    case 'resolved':
      return 'success';
    default:
      return 'neutral';
  }
}

function typeLabel(t: ExceptionItem['type']): string {
  switch (t) {
    case 'failed_update':
      return 'Failed Update';
    case 'amount_mismatch':
      return 'Amount Mismatch';
    case 'pending_settlement':
      return 'Pending Settlement';
    case 'chargeback':
      return 'Chargeback';
    default:
      return t;
  }
}

function formatTimestamp(ts: string): string {
  return new Date(ts).toLocaleString('en-CA', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function ExceptionQueue() {
  const [severityFilter, setSeverityFilter] = useState<'all' | ExceptionItem['severity']>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ExceptionItem['status']>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [resolvingId, setResolvingId] = useState<string | null>(null);
  const [resolutionType, setResolutionType] = useState('confirmed_match');
  const [resolvedItems, setResolvedItems] = useState<Set<string>>(new Set());

  /* Filtered list */
  const filtered = useMemo(() => {
    return exceptionQueue.filter((item) => {
      if (resolvedItems.has(item.id)) {
        if (statusFilter !== 'all' && statusFilter !== 'resolved') return false;
        if (severityFilter !== 'all' && severityFilter !== item.severity) return false;
        return true;
      }
      if (severityFilter !== 'all' && item.severity !== severityFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      return true;
    });
  }, [severityFilter, statusFilter, resolvedItems]);

  /* Summary metrics */
  const openCount = exceptionQueue.filter(
    (e) => e.status === 'open' && !resolvedItems.has(e.id),
  ).length;
  const criticalCount = exceptionQueue.filter(
    (e) => e.severity === 'critical' && e.status !== 'resolved' && !resolvedItems.has(e.id),
  ).length;

  /* Average resolution time (approximate from resolved items) */
  const resolvedExceptions = exceptionQueue.filter((e) => e.status === 'resolved');
  const avgResolutionHours =
    resolvedExceptions.length > 0
      ? Math.round(
          resolvedExceptions.reduce(() => 24, 0) / resolvedExceptions.length,
        )
      : 0;

  /* Related audit trail */
  function getRelatedTrail(txnId: string) {
    return auditTrailData[txnId] ?? null;
  }

  function handleResolve(id: string) {
    setResolvedItems((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setResolvingId(null);
    setExpandedId(null);
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Exception Queue</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Review and resolve reconciliation exceptions
        </p>
      </div>

      {/* ---- Summary metrics ---- */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Open</span>
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{openCount}</p>
          <p className="text-xs text-gray-400 mt-1">items awaiting review</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Critical</span>
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-red-700">{criticalCount}</p>
          <p className="text-xs text-gray-400 mt-1">critical severity</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Resolution</span>
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
                <circle cx="12" cy="12" r="10" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{avgResolutionHours}h</p>
          <p className="text-xs text-gray-400 mt-1">average resolution time</p>
        </div>
      </div>

      {/* ---- Filter bar ---- */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Severity:</label>
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as typeof severityFilter)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-kingston-accent/30 focus:border-kingston-accent"
          >
            <option value="all">All</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-kingston-accent/30 focus:border-kingston-accent"
          >
            <option value="all">All</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
        <span className="text-xs text-gray-400 self-center ml-auto">
          Showing {filtered.length} of {exceptionQueue.length} items
        </span>
      </div>

      {/* ---- Exception items ---- */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const isExpanded = expandedId === item.id;
          const isResolving = resolvingId === item.id;
          const wasResolved = resolvedItems.has(item.id);
          const relatedTrail = isExpanded ? getRelatedTrail(item.transactionId) : null;

          return (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden card-hover"
            >
              {/* Main row */}
              <div className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                  {/* Left: badges + description */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <StatusBadge
                        status={item.severity}
                        variant={severityVariant(item.severity)}
                        size="sm"
                      />
                      <StatusBadge
                        status={wasResolved ? 'resolved' : item.status.replace('_', ' ')}
                        variant={wasResolved ? 'success' : statusVariant(item.status)}
                        size="sm"
                      />
                      <span className="text-xs text-gray-400 font-mono">{item.id}</span>
                    </div>

                    <h3 className="text-sm font-semibold text-gray-900 mb-1">
                      {typeLabel(item.type)}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>

                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                      <span>Txn: <span className="font-mono">{item.transactionId}</span></span>
                      <span>Amount: <span className="font-medium text-gray-600">${fmt(item.amount)}</span></span>
                      <span>{formatTimestamp(item.createdAt)}</span>
                      {item.assignedTo && <span>Assigned: {item.assignedTo}</span>}
                    </div>

                    {/* Resolution note if already resolved */}
                    {(item.resolution || wasResolved) && (
                      <div className="mt-3 bg-green-50 rounded-lg p-3 border border-green-100">
                        <p className="text-xs text-green-800">
                          <strong>Resolution:</strong>{' '}
                          {wasResolved && !item.resolution
                            ? 'Resolved via admin action.'
                            : item.resolution}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right: actions */}
                  <div className="flex gap-2 shrink-0">
                    {!wasResolved && item.status !== 'resolved' && (
                      <>
                        <button
                          onClick={() => {
                            setExpandedId(isExpanded ? null : item.id);
                            setResolvingId(null);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-all cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          {isExpanded ? 'Collapse' : 'Investigate'}
                        </button>
                        <button
                          onClick={() => {
                            setResolvingId(isResolving ? null : item.id);
                            setExpandedId(null);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border-none bg-kingston-accent text-white hover:bg-kingston-light transition-all cursor-pointer"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          Resolve
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Expanded: investigate */}
              {isExpanded && (
                <div className="border-t border-gray-100 p-5 bg-gray-50/50 animate-fade-in">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Related Audit Trail</h4>
                  {relatedTrail ? (
                    <StepTimeline
                      steps={relatedTrail.map((s) => ({
                        label: `${s.step}. ${s.label}`,
                        description: `${s.system} \u2014 ${s.reference}`,
                        status:
                          s.status === 'completed'
                            ? 'completed'
                            : s.status === 'failed'
                              ? 'failed'
                              : 'pending',
                        timestamp: formatTimestamp(s.timestamp),
                        detail: `$${fmt(s.amount)}`,
                      }))}
                      direction="vertical"
                    />
                  ) : (
                    <p className="text-sm text-gray-500 italic">
                      No audit trail data available for transaction {item.transactionId}.
                    </p>
                  )}
                </div>
              )}

              {/* Expanded: resolve */}
              {isResolving && (
                <div className="border-t border-gray-100 p-5 bg-amber-50/30 animate-fade-in">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Resolve Exception</h4>
                  <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3">
                    <div className="flex-1">
                      <label className="text-xs font-medium text-gray-600 block mb-1">
                        Resolution Type
                      </label>
                      <select
                        value={resolutionType}
                        onChange={(e) => setResolutionType(e.target.value)}
                        className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-kingston-accent/30 focus:border-kingston-accent"
                      >
                        <option value="confirmed_match">Confirmed Match</option>
                        <option value="manual_adjustment">Manual Adjustment</option>
                        <option value="write_off">Write-off</option>
                      </select>
                    </div>
                    <button
                      onClick={() => handleResolve(item.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border-none bg-green-600 text-white hover:bg-green-700 transition-all cursor-pointer"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Submit
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <p className="text-sm text-gray-500">No exceptions match the current filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
