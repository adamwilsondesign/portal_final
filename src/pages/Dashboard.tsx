import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { outstandingBalances, paymentHistory } from '../data';
import { Link, Navigate } from 'react-router-dom';
import {
  CreditCard,
  Plus,
  Check,
  AlertTriangle,
  TrendingDown,
  Calendar,
  ArrowRight,
  AlertCircle,
  Link2,
} from 'lucide-react';

function formatDueDate(dateStr?: string) {
  if (!dateStr) return null;
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
}

function dueDaysLeft(dateStr?: string) {
  if (!dateStr) return null;
  const date = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  return Math.ceil((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export default function Dashboard() {
  const { user, isAuthenticated } = useAuth();
  const { addItem, isInCart } = useCart();

  if (!isAuthenticated) return <Navigate to="/login" />;

  const totalOwing = outstandingBalances.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl">
      {/* Welcome */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-gray-900">
          Welcome back, {user?.name}
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {user?.address}, {user?.city} {user?.province} &bull; Account {user?.accountId}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Owing</span>
            <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-4 h-4 text-danger" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">${totalOwing.toFixed(2)}</p>
          <p className="text-xs text-gray-400 mt-1">{outstandingBalances.length} outstanding items</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Paid This Year</span>
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
              <Check className="w-4 h-4 text-success" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            ${paymentHistory.reduce((s, t) => s + t.total, 0).toFixed(2)}
          </p>
          <p className="text-xs text-gray-400 mt-1">{paymentHistory.length} payments completed</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Next Due</span>
            <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4 text-warning" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {formatDueDate(outstandingBalances[2]?.dueDate)}
          </p>
          <p className="text-xs text-gray-400 mt-1">Transit Pass — $45.00</p>
        </div>

        {/* Linked Accounts Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 card-hover">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Linked Accounts</span>
            <div className="w-8 h-8 bg-kingston-sky rounded-lg flex items-center justify-center">
              <Link2 className="w-4 h-4 text-kingston-accent" />
            </div>
          </div>
          {user?.posId && (
            <p className="text-xs font-mono text-gray-600 bg-gray-50 px-2 py-1 rounded mb-2 truncate">
              {user.posId}
            </p>
          )}
          <p className="text-sm font-semibold text-gray-900">
            {user?.linkedAccounts?.length ?? 0} systems linked
          </p>
          <Link to="/settings" className="text-xs text-kingston-accent hover:underline no-underline mt-1 inline-flex items-center gap-1">
            <CreditCard className="w-3 h-3" /> Manage
          </Link>
        </div>
      </div>

      {/* Outstanding Balances */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900">Outstanding Balances</h2>
          <Link to="/balances" className="text-sm text-kingston-accent hover:underline no-underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {outstandingBalances.map((item) => {
            const inCart = isInCart(item.id);
            const daysLeft = dueDaysLeft(item.dueDate);
            const isUrgent = daysLeft !== null && daysLeft <= 14;
            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-200 p-4 flex justify-between items-start card-hover"
              >
                <div className="flex-1 mr-3 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-sm font-semibold text-gray-900">{item.name}</h3>
                    {item.sourceSystem && (
                      <span className="text-[10px] font-mono bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                        {item.sourceSystem === 'SAP Financial' ? 'SAP' :
                         item.sourceSystem === 'Parking Enforcement System' ? 'PES' :
                         item.sourceSystem === 'Kingston Transit' ? 'KT' :
                         item.sourceSystem === 'ActiveNet (Parks)' ? 'ActiveNet' :
                         item.sourceSystem}
                      </span>
                    )}
                    {item.category === 'Property Tax' && (
                      <span className="text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded-full font-medium">
                        +2% fee
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mb-1.5 truncate">{item.description}</p>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="text-gray-400">Ref: {item.referenceId}</span>
                    {item.dueDate && (
                      <span className={`flex items-center gap-1 ${isUrgent ? 'text-red-500 font-medium' : 'text-gray-400'}`}>
                        {isUrgent ? <AlertCircle className="w-3 h-3" /> : <Calendar className="w-3 h-3" />}
                        Due {formatDueDate(item.dueDate)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-gray-900 mb-2">
                    ${item.amount.toFixed(2)}
                  </p>
                  <button
                    onClick={() => addItem(item)}
                    disabled={inCart}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border-none cursor-pointer ${
                      inCart
                        ? 'bg-green-50 text-green-700'
                        : 'bg-kingston-accent text-white hover:bg-kingston-light'
                    }`}
                  >
                    {inCart ? (
                      <><Check className="w-3.5 h-3.5" /> In Cart</>
                    ) : (
                      <><Plus className="w-3.5 h-3.5" /> Add to Cart</>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900">Recent Payments</h2>
          <Link to="/history" className="text-sm text-kingston-accent hover:underline no-underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Description</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Amount</th>
                <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.slice(0, 3).map((txn, idx) => (
                <tr key={txn.id} className={`${idx > 0 ? 'border-t border-gray-100' : ''} hover:bg-gray-50/50 transition-colors`}>
                  <td className="px-5 py-3 text-sm text-gray-600 whitespace-nowrap">
                    {new Date(txn.date).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-900">
                    {txn.items.map((i) => i.name).join(', ')}
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-900 text-right font-medium">
                    ${txn.total.toFixed(2)}
                  </td>
                  <td className="px-5 py-3 text-right">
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
