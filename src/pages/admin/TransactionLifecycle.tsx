import { useState, useEffect, useCallback } from 'react';
import type { AuditTrailStep } from '../../types';
import { auditTrailData } from '../../data/reconciliationData';
import StepTimeline from '../../components/StepTimeline';
import StatusBadge from '../../components/StatusBadge';

/* ------------------------------------------------------------------ */
/* Step detail content                                                 */
/* ------------------------------------------------------------------ */
interface StepDetail {
  title: string;
  description: string;
  systems: string[];
  timeElapsed: string;
  risks: string;
}

const lifecycleSteps: StepDetail[] = [
  {
    title: 'Payment Initiated',
    description:
      'Citizen clicks "Pay Now" on MyKingston portal or presents card at POS terminal. A cart total is calculated including convenience fees.',
    systems: ['MyKingston Portal', 'POS Terminal (Moneris T04)'],
    timeElapsed: '0 s',
    risks: 'Session timeout, duplicate submission, fee calculation mismatch.',
  },
  {
    title: 'Authorization',
    description:
      'Card processor (Moneris) sends authorization request to the card network. An auth code is returned and funds are held on the cardholder account.',
    systems: ['Moneris Gateway', 'Visa / Mastercard / Interac'],
    timeElapsed: '~2 s',
    risks: 'Declined card, network timeout, partial authorization on debit.',
  },
  {
    title: 'Settlement',
    description:
      'At end of business day, Moneris batches all authorized transactions. The batch file is sent to the acquiring bank for clearing.',
    systems: ['Moneris Batch Engine', 'Acquiring Bank'],
    timeElapsed: '~8 h (end of day)',
    risks: 'Batch file corruption, duplicate batch, late cutoff.',
  },
  {
    title: 'Third-Party Update',
    description:
      'The source system (SAP, CIS, ICON, Parking) is notified of the successful payment so the citizen balance is decremented.',
    systems: ['SAP Financial', 'Utilities Kingston CIS', 'ICON Court System', 'Parking Enforcement'],
    timeElapsed: '~2-10 s after auth',
    risks: 'API timeout (HTTP 503), account not found, amount rounding mismatch.',
  },
  {
    title: 'Funds Deposited',
    description:
      'Acquiring bank transfers net settlement (gross minus fees) to the City of Kingston TD Commercial account. Bank deposit reference is generated.',
    systems: ['TD Commercial Banking', 'Moneris Settlement'],
    timeElapsed: 'T+2 business days',
    risks: 'Deposit delay, amount discrepancy with batch, missing deposit reference.',
  },
  {
    title: 'D365 Journal Posted',
    description:
      'Finance team (or automated process) creates a journal entry in Dynamics 365 debiting the bank account and crediting the appropriate GL revenue accounts.',
    systems: ['Microsoft Dynamics 365 Finance'],
    timeElapsed: 'T+2 to T+3 days',
    risks: 'GL period not opened, incorrect GL mapping, journal validation failure.',
  },
  {
    title: 'Reconciled',
    description:
      'All four data points match: processor batch total = bank deposit (net of fees) = D365 journal = source system update. Transaction is fully closed.',
    systems: ['MyKingston Reconciliation Engine'],
    timeElapsed: 'T+3 days (typical)',
    risks: 'Persistent mismatch escalated to exception queue, chargeback received after reconciliation.',
  },
];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */
export default function TransactionLifecycle() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [demoRunning, setDemoRunning] = useState(false);

  /* Pick the first audit trail entry as the sample */
  const sampleTxnId = Object.keys(auditTrailData)[1]; // second entry (happy path)
  const sampleTrail: AuditTrailStep[] = auditTrailData[sampleTxnId];

  /* Demo runner */
  const runDemo = useCallback(() => {
    if (demoRunning) return;
    setDemoRunning(true);
    setActiveStep(0);
  }, [demoRunning]);

  useEffect(() => {
    if (!demoRunning || activeStep === null) return;
    if (activeStep >= lifecycleSteps.length - 1) {
      // finished
      const t = setTimeout(() => setDemoRunning(false), 600);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setActiveStep((s) => (s !== null ? s + 1 : 0)), 200);
    return () => clearTimeout(t);
  }, [demoRunning, activeStep]);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">Transaction Lifecycle</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Interactive walkthrough of a payment from initiation to reconciliation
        </p>
      </div>

      {/* Demo button */}
      <div className="mb-6">
        <button
          onClick={runDemo}
          disabled={demoRunning}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border-none cursor-pointer transition-all ${
            demoRunning
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-kingston-accent text-white hover:bg-kingston-light'
          }`}
        >
          {demoRunning ? 'Running...' : '\u25B6 Run Demo'}
        </button>
      </div>

      {/* Horizontal timeline */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 card-hover overflow-x-auto">
        <div className="min-w-[700px]">
          <div className="flex items-start w-full">
            {lifecycleSteps.map((step, index) => {
              const isActive = activeStep !== null && index === activeStep;
              const isCompleted = activeStep !== null && index < activeStep;
              return (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center relative cursor-pointer group"
                  onClick={() => {
                    if (!demoRunning) setActiveStep(index);
                  }}
                >
                  {/* Connector */}
                  {index > 0 && (
                    <div
                      className={`absolute top-3 h-0.5 w-full ${
                        isCompleted || isActive ? 'bg-green-300' : 'bg-gray-200'
                      }`}
                      style={{ right: '50%', width: '100%' }}
                    />
                  )}
                  {/* Dot */}
                  <div className="relative z-10">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold transition-all ${
                        isActive
                          ? 'bg-blue-500 ring-4 ring-blue-100'
                          : isCompleted
                            ? 'bg-green-500'
                            : 'bg-gray-300 group-hover:bg-gray-400'
                      }`}
                    >
                      {isCompleted ? (
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        index + 1
                      )}
                    </div>
                    {isActive && (
                      <span className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-30" />
                    )}
                  </div>
                  {/* Label */}
                  <p
                    className={`mt-2 text-[10px] font-semibold text-center px-1 leading-tight ${
                      isActive
                        ? 'text-blue-700'
                        : isCompleted
                          ? 'text-green-700'
                          : 'text-gray-400 group-hover:text-gray-600'
                    }`}
                  >
                    {step.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detail card for active step */}
      {activeStep !== null && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">
              Step {activeStep + 1}: {lifecycleSteps[activeStep].title}
            </h2>
            <StatusBadge
              status={activeStep === lifecycleSteps.length - 1 ? 'Final' : `Step ${activeStep + 1} of 7`}
              variant="info"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* What happens */}
            <div>
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                What Happens
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {lifecycleSteps[activeStep].description}
              </p>
            </div>

            {/* Systems involved */}
            <div>
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                Systems Involved
              </h3>
              <div className="flex flex-wrap gap-2">
                {lifecycleSteps[activeStep].systems.map((sys) => (
                  <span
                    key={sys}
                    className="inline-flex items-center text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-medium"
                  >
                    {sys}
                  </span>
                ))}
              </div>
            </div>

            {/* Time elapsed */}
            <div>
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                Time Elapsed
              </h3>
              <p className="text-sm text-gray-700 font-medium">
                {lifecycleSteps[activeStep].timeElapsed}
              </p>
            </div>

            {/* What can go wrong */}
            <div>
              <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                What Can Go Wrong
              </h3>
              <p className="text-sm text-red-600 leading-relaxed">
                {lifecycleSteps[activeStep].risks}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Sample transaction card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 card-hover">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900">Sample Transaction</h2>
          <span className="text-xs text-gray-400 font-mono">{sampleTxnId}</span>
        </div>

        <StepTimeline
          steps={sampleTrail.map((s) => ({
            label: s.label,
            description: `${s.system} \u2014 ${s.reference}`,
            status: s.status === 'completed' ? 'completed' : s.status === 'failed' ? 'failed' : 'pending',
            timestamp: new Date(s.timestamp).toLocaleString('en-CA', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            }),
            detail: `$${s.amount.toFixed(2)}`,
          }))}
          direction="vertical"
          animated
        />
      </div>
    </div>
  );
}
