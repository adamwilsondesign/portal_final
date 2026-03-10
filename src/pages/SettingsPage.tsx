import { useAuth } from '../context/AuthContext';
import { useEntity } from '../context/EntityContext';
import { Navigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Shield, Building2, Link2, Check } from 'lucide-react';

export default function SettingsPage() {
  const { user, isAuthenticated } = useAuth();
  const { branding } = useEntity();

  if (!isAuthenticated) return <Navigate to="/login" />;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Account Settings</h1>

      {/* Profile Card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Personal Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Full Name</label>
            <div className="flex items-center gap-2 text-sm text-gray-900">
              <User className="w-4 h-4 text-gray-400" />
              {user?.name}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
            <div className="flex items-center gap-2 text-sm text-gray-900">
              <Mail className="w-4 h-4 text-gray-400" />
              {user?.email}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Phone</label>
            <div className="flex items-center gap-2 text-sm text-gray-900">
              <Phone className="w-4 h-4 text-gray-400" />
              {user?.phone}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Address</label>
            <div className="flex items-center gap-2 text-sm text-gray-900">
              <MapPin className="w-4 h-4 text-gray-400" />
              {user?.address}, {user?.city} {user?.province} {user?.postalCode}
            </div>
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Municipal Account</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Account ID</label>
            <div className="flex items-center gap-2 text-sm font-mono text-gray-900">
              <Building2 className="w-4 h-4 text-gray-400" />
              {user?.accountId}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Authentication</label>
            <div className="flex items-center gap-2 text-sm text-gray-900">
              <Shield className="w-4 h-4 text-gray-400" />
              Secured by Auth0
            </div>
          </div>
        </div>
      </div>

      {/* Linked Accounts & POS Identity */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Link2 className="w-4 h-4 text-kingston-accent" />
          <h2 className="text-base font-semibold text-gray-900">Linked Accounts & POS Identity</h2>
        </div>
        {user?.posId && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <label className="block text-xs font-medium text-gray-500 mb-1">POS Identity</label>
            <span className="text-sm font-mono text-gray-900">{user.posId}</span>
          </div>
        )}
        {user?.linkedAccounts && user.linkedAccounts.length > 0 ? (
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-2.5">System</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-2.5">Account ID</th>
                  <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-2.5 hidden sm:table-cell">Linked Date</th>
                  <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-4 py-2.5">Status</th>
                </tr>
              </thead>
              <tbody>
                {user.linkedAccounts.map((account, idx) => (
                  <tr key={account.accountId} className={`${idx > 0 ? 'border-t border-gray-100' : ''} hover:bg-gray-50/50`}>
                    <td className="px-4 py-3 text-sm text-gray-900">{account.system}</td>
                    <td className="px-4 py-3 text-sm font-mono text-gray-600">{account.accountId}</td>
                    <td className="px-4 py-3 text-sm text-gray-500 hidden sm:table-cell">
                      {new Date(account.linkedDate).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${
                        account.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {account.status === 'active' && <Check className="w-3 h-3" />}
                        {account.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-500">No linked accounts found.</p>
        )}
      </div>

      {/* SSO Connections */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-4 h-4 text-kingston-accent" />
          <h2 className="text-base font-semibold text-gray-900">SSO Connections</h2>
        </div>
        <p className="text-xs text-gray-500 mb-4">
          Single Sign-On providers configured for {branding.name}
        </p>
        <div className="space-y-2.5">
          {branding.ssoProviders.map((provider) => (
            <div
              key={provider.id}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold"
                  style={{ backgroundColor: provider.bgColor, color: provider.textColor }}
                >
                  {provider.protocol}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{provider.name}</p>
                  <p className="text-xs text-gray-400">{provider.protocol} provider</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                <Check className="w-3 h-3" /> Connected
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Notification Preferences</h2>
        <div className="space-y-3">
          {[
            { label: 'Payment confirmations', desc: 'Receive email when a payment is processed', checked: true },
            { label: 'Balance reminders', desc: 'Get notified when balances are approaching due dates', checked: true },
            { label: 'Municipal updates', desc: 'News and service updates from the City of Kingston', checked: false },
          ].map((pref) => (
            <label key={pref.label} className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked={pref.checked} className="mt-0.5 rounded" />
              <div>
                <p className="text-sm font-medium text-gray-900">{pref.label}</p>
                <p className="text-xs text-gray-500">{pref.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
