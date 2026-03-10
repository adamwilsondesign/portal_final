import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Shield, Building2 } from 'lucide-react';

export default function SettingsPage() {
  const { user, isAuthenticated } = useAuth();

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
