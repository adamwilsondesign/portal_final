import { AlertTriangle, RefreshCw, UserCheck, ArrowUpRight } from 'lucide-react';
import StepTimeline from '../components/StepTimeline';

const timelineSteps = [
  {
    label: 'Payment Authorized',
    description: 'Card charged $918.00 via Moneris',
    status: 'completed' as const,
    timestamp: '14:20:15',
    detail: 'AUTH-920481 / Visa ending 4829',
  },
  {
    label: 'Payment Settled',
    description: 'Funds captured by payment processor',
    status: 'completed' as const,
    timestamp: '14:20:18',
    detail: 'MONERIS-BATCH-20250308-001',
  },
  {
    label: 'Third-party update to SAP Financial',
    description: 'FAILED — Connection timeout',
    status: 'failed' as const,
    timestamp: '14:22:00',
    detail: 'Error: Connection timeout — SAP system unavailable',
  },
  {
    label: 'Added to retry queue',
    description: 'Automatic retry scheduled',
    status: 'active' as const,
    timestamp: '14:22:01',
    detail: 'Queue position: #1 / Retry in 5 min',
  },
  {
    label: 'Retry #1 — Failed',
    description: 'SAP system still unavailable',
    status: 'failed' as const,
    timestamp: '14:27:01',
    detail: 'Error: HTTP 503 Service Unavailable',
  },
  {
    label: 'Escalated to manual reconciliation',
    description: 'Assigned to finance team for resolution',
    status: 'active' as const,
    timestamp: '14:27:02',
    detail: 'Exception EXC-001 created, assigned to Sarah Mitchell',
  },
];

export default function FailureDemoPage() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Failure Scenario Demo</h1>
        </div>
        <p className="text-gray-500 max-w-3xl">
          This demonstrates what happens when a payment is successfully authorized and settled, but
          the post-payment update to a third-party source system (e.g., SAP Financial) fails. The
          citizen sees a clean receipt while the system handles reconciliation behind the scenes.
        </p>
      </div>

      {/* Split Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Left Panel — Citizen View */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="bg-gray-100 px-6 py-3 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
              What the Citizen Sees
            </h2>
          </div>
          <div className="p-6">
            {/* Mock Receipt */}
            <div className="border border-gray-200 rounded-lg p-5 mb-4">
              <div className="text-center mb-4 pb-4 border-b border-gray-100">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-green-50 rounded-full mb-2">
                  <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-gray-900">Payment Successful</h3>
                <p className="text-xs text-gray-500 mt-0.5">Thank you for your payment</p>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Transaction ID</span>
                  <span className="font-mono text-xs text-gray-900">TXN-KNG-20250308-7742</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Date</span>
                  <span className="text-gray-900">March 8, 2025</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Property Tax Balance</span>
                  <span className="text-gray-900">$900.00</span>
                </div>
                <div className="flex justify-between text-sm text-amber-600">
                  <span>Processing Fee (2%)</span>
                  <span>$18.00</span>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between font-semibold text-gray-900">
                  <span>Total Paid</span>
                  <span>$918.00</span>
                </div>
              </div>

              <div className="flex justify-between text-xs text-gray-400">
                <span>Visa ending 4829</span>
                <span>AUTH-920481</span>
              </div>
            </div>

            {/* Amber warning banner */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-800">Municipal system update pending</p>
                <p className="text-xs text-amber-600 mt-0.5">
                  Payment successful. Your balance update is being processed and will reflect
                  within 24 hours. No further action is required.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel — Behind the Scenes */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
          <div className="bg-gray-200/60 px-6 py-3 border-b border-gray-200">
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Behind the Scenes
            </h2>
          </div>
          <div className="p-6">
            <StepTimeline steps={timelineSteps} direction="vertical" animated />
          </div>
        </div>
      </div>

      {/* Retry Queue */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">Retry Queue</h2>
          <p className="text-xs text-gray-500 mt-0.5">Failed third-party updates awaiting resolution</p>
        </div>
        <div className="px-6 py-4">
          <div className="flex items-start justify-between gap-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-gray-900">SAP Financial Update</span>
                <span className="text-[10px] font-mono bg-red-100 text-red-700 px-1.5 py-0.5 rounded">FAILED</span>
              </div>
              <p className="text-xs text-gray-600 mb-1">
                TXN-KNG-20250308-7742 — Property Tax Payment — $900.00
              </p>
              <p className="text-xs text-red-600">
                Connection timeout — SAP system unavailable. Retried 1 time.
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                Account: PT-1012-4829 | Exception: EXC-001 | Assigned to: Sarah Mitchell
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              <button className="inline-flex items-center gap-1.5 px-3 py-2 bg-kingston-accent text-white rounded-lg text-xs font-medium border-none cursor-pointer hover:bg-kingston-light transition-colors">
                <RefreshCw className="w-3.5 h-3.5" />
                Retry Now
              </button>
              <button className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-xs font-medium cursor-pointer hover:bg-gray-50 transition-colors">
                <UserCheck className="w-3.5 h-3.5" />
                Manual Override
              </button>
              <button className="inline-flex items-center gap-1.5 px-3 py-2 bg-amber-50 border border-amber-300 text-amber-700 rounded-lg text-xs font-medium cursor-pointer hover:bg-amber-100 transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" />
                Escalate
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
