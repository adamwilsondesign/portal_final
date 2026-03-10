import { useState } from 'react';
import {
  settlementBatches,
  reconciliationEntries,
} from '../../data/reconciliationData';
import StatusBadge from '../../components/StatusBadge';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function fmt(n: number): string {
  return n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

type Tab = 'processor-vs-internal' | 'internal-vs-d365' | 'bank-reconciliation';

/* ------------------------------------------------------------------ */
/* Tab 1 data: Processor vs POS/Online                                 */
/* ------------------------------------------------------------------ */
function buildProcessorVsInternal() {
  const processorEntries = reconciliationEntries.filter((e) => e.source === 'processor');
  const internalEntries = reconciliationEntries.filter(
    (e) => e.source === 'pos' || e.source === 'online',
  );

  const rows = processorEntries.map((proc) => {
    const internal = internalEntries.find((i) => i.matchedWith === proc.reference || proc.matchedWith === i.reference);
    const match = proc.matched && !!internal;
    return {
      date: proc.date,
      processorRef: proc.reference,
      processorAmt: proc.amount,
      internalRef: internal?.reference ?? '-',
      internalAmt: internal?.amount ?? 0,
      matched: match,
      discrepancy: internal ? proc.amount - internal.amount : proc.amount,
    };
  });

  const matchedRows = rows.filter((r) => r.matched);
  const unmatchedRows = rows.filter((r) => !r.matched);
  const totalDiscrepancy = unmatchedRows.reduce((s, r) => s + Math.abs(r.discrepancy), 0);

  return { rows, matchedCount: matchedRows.length, unmatchedCount: unmatchedRows.length, totalDiscrepancy };
}

/* ------------------------------------------------------------------ */
/* Tab 2 data: POS/Online vs D365                                      */
/* ------------------------------------------------------------------ */
function buildInternalVsD365() {
  const internalEntries = reconciliationEntries.filter(
    (e) => e.source === 'pos' || e.source === 'online',
  );
  const d365Entries = reconciliationEntries.filter((e) => e.source === 'd365');

  const rows = internalEntries.map((rec) => {
    const d365 = d365Entries.find(
      (d) =>
        d.matchedWith === rec.reference ||
        rec.matchedWith === d.reference ||
        d.date === rec.date,
    );
    const match = rec.matched && d365?.matched === true;
    return {
      date: rec.date,
      internalRef: rec.reference,
      internalAmt: rec.amount,
      d365Ref: d365?.reference ?? '-',
      d365Amt: d365?.amount ?? 0,
      matched: match,
      discrepancy: d365 ? rec.amount - d365.amount : rec.amount,
    };
  });

  const matchedRows = rows.filter((r) => r.matched);
  const unmatchedRows = rows.filter((r) => !r.matched);
  const totalDiscrepancy = unmatchedRows.reduce((s, r) => s + Math.abs(r.discrepancy), 0);

  return { rows, matchedCount: matchedRows.length, unmatchedCount: unmatchedRows.length, totalDiscrepancy };
}

/* ------------------------------------------------------------------ */
/* Tab 3 data: Bank Reconciliation                                     */
/* ------------------------------------------------------------------ */
function buildBankReconciliation() {
  const bankEntries = reconciliationEntries.filter((e) => e.source === 'bank');

  const rows = settlementBatches
    .filter((b) => b.bankDepositRef)
    .map((batch) => {
      const bankEntry = bankEntries.find((be) => be.reference === batch.bankDepositRef || be.matchedWith === batch.processorBatchId);
      const matched = !!bankEntry && bankEntry.matched;
      return {
        date: batch.date,
        batchId: batch.processorBatchId,
        batchNet: batch.netAmount,
        bankRef: batch.bankDepositRef ?? '-',
        bankAmt: bankEntry?.amount ?? batch.netAmount,
        matched,
        discrepancy: bankEntry ? batch.netAmount - bankEntry.amount : 0,
      };
    });

  /* Add unmatched bank entries */
  const unmatchedBankRows = bankEntries
    .filter((be) => !be.matched)
    .filter(
      (be) =>
        !rows.some((r) => r.bankRef === be.reference),
    )
    .map((be) => ({
      date: be.date,
      batchId: '-',
      batchNet: 0,
      bankRef: be.reference,
      bankAmt: be.amount,
      matched: false,
      discrepancy: -be.amount,
    }));

  const allRows = [...rows, ...unmatchedBankRows];
  const matchedCount = allRows.filter((r) => r.matched).length;
  const unmatchedCount = allRows.filter((r) => !r.matched).length;
  const totalDiscrepancy = allRows
    .filter((r) => !r.matched)
    .reduce((s, r) => s + Math.abs(r.discrepancy), 0);

  return { rows: allRows, matchedCount, unmatchedCount, totalDiscrepancy };
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function SettlementReports() {
  const [activeTab, setActiveTab] = useState<Tab>('processor-vs-internal');

  const tabs: { key: Tab; label: string }[] = [
    { key: 'processor-vs-internal', label: 'Processor vs POS/Online' },
    { key: 'internal-vs-d365', label: 'POS/Online vs D365' },
    { key: 'bank-reconciliation', label: 'Bank Reconciliation' },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Settlement Reports</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Three-way reconciliation: processor, internal systems, and bank deposits
        </p>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg mb-6 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all border-none cursor-pointer ${
              activeTab === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700 bg-transparent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'processor-vs-internal' && <ProcessorVsInternal />}
      {activeTab === 'internal-vs-d365' && <InternalVsD365 />}
      {activeTab === 'bank-reconciliation' && <BankReconciliation />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab 1: Processor vs POS/Online                                      */
/* ------------------------------------------------------------------ */
function ProcessorVsInternal() {
  const { rows, matchedCount, unmatchedCount, totalDiscrepancy } = buildProcessorVsInternal();

  return (
    <div className="animate-fade-in">
      {/* Summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-xl border border-green-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Matched</p>
          <p className="text-xl font-bold text-green-700">{matchedCount}</p>
        </div>
        <div className="bg-red-50 rounded-xl border border-red-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Unmatched</p>
          <p className="text-xl font-bold text-red-700">{unmatchedCount}</p>
        </div>
        <div className="bg-amber-50 rounded-xl border border-amber-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Discrepancy</p>
          <p className="text-xl font-bold text-amber-700">${fmt(totalDiscrepancy)}</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Processor Ref</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Processor Amt</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Internal Ref</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Internal Amt</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className={`${idx > 0 ? 'border-t border-gray-100' : ''} ${
                    row.matched ? '' : 'bg-red-50/30'
                  } hover:bg-gray-50/50 transition-colors`}
                >
                  <td className="px-5 py-3 text-sm text-gray-600">{row.date}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{row.processorRef}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">${fmt(row.processorAmt)}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{row.internalRef}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">
                    {row.internalAmt > 0 ? `$${fmt(row.internalAmt)}` : '-'}
                  </td>
                  <td className="px-5 py-3 text-center">
                    <StatusBadge
                      status={row.matched ? 'Matched' : 'Mismatch'}
                      variant={row.matched ? 'success' : 'danger'}
                      size="sm"
                    />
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

/* ------------------------------------------------------------------ */
/* Tab 2: Internal vs D365                                             */
/* ------------------------------------------------------------------ */
function InternalVsD365() {
  const { rows, matchedCount, unmatchedCount, totalDiscrepancy } = buildInternalVsD365();

  return (
    <div className="animate-fade-in">
      {/* Summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-xl border border-green-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Matched</p>
          <p className="text-xl font-bold text-green-700">{matchedCount}</p>
        </div>
        <div className="bg-red-50 rounded-xl border border-red-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Unmatched</p>
          <p className="text-xl font-bold text-red-700">{unmatchedCount}</p>
        </div>
        <div className="bg-amber-50 rounded-xl border border-amber-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Discrepancy</p>
          <p className="text-xl font-bold text-amber-700">${fmt(totalDiscrepancy)}</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Internal Ref</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Internal Amt</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">D365 Ref</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">D365 Amt</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className={`${idx > 0 ? 'border-t border-gray-100' : ''} ${
                    row.matched ? '' : 'bg-red-50/30'
                  } hover:bg-gray-50/50 transition-colors`}
                >
                  <td className="px-5 py-3 text-sm text-gray-600">{row.date}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{row.internalRef}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">${fmt(row.internalAmt)}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{row.d365Ref}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">
                    {row.d365Amt > 0 ? `$${fmt(row.d365Amt)}` : '-'}
                  </td>
                  <td className="px-5 py-3 text-center">
                    <StatusBadge
                      status={row.matched ? 'Matched' : 'Mismatch'}
                      variant={row.matched ? 'success' : 'danger'}
                      size="sm"
                    />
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

/* ------------------------------------------------------------------ */
/* Tab 3: Bank Reconciliation                                          */
/* ------------------------------------------------------------------ */
function BankReconciliation() {
  const { rows, matchedCount, unmatchedCount, totalDiscrepancy } = buildBankReconciliation();

  return (
    <div className="animate-fade-in">
      {/* Summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-xl border border-green-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Matched</p>
          <p className="text-xl font-bold text-green-700">{matchedCount}</p>
        </div>
        <div className="bg-red-50 rounded-xl border border-red-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Unmatched</p>
          <p className="text-xl font-bold text-red-700">{unmatchedCount}</p>
        </div>
        <div className="bg-amber-50 rounded-xl border border-amber-100 p-4 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Discrepancy</p>
          <p className="text-xl font-bold text-amber-700">${fmt(totalDiscrepancy)}</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Batch ID</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Batch Net</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Bank Ref</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Bank Amt</th>
                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className={`${idx > 0 ? 'border-t border-gray-100' : ''} ${
                    row.matched ? '' : 'bg-red-50/30'
                  } hover:bg-gray-50/50 transition-colors`}
                >
                  <td className="px-5 py-3 text-sm text-gray-600">{row.date}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{row.batchId}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">
                    {row.batchNet > 0 ? `$${fmt(row.batchNet)}` : '-'}
                  </td>
                  <td className="px-5 py-3 text-xs text-gray-500 font-mono">{row.bankRef}</td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">${fmt(row.bankAmt)}</td>
                  <td className="px-5 py-3 text-center">
                    <StatusBadge
                      status={row.matched ? 'Matched' : 'Mismatch'}
                      variant={row.matched ? 'success' : 'danger'}
                      size="sm"
                    />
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
