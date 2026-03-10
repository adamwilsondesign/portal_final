import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useEntity } from '../context/EntityContext';
import { Building2, Lock, Mail, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('david.chen@email.com');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [ssoRedirecting, setSsoRedirecting] = useState<string | null>(null);
  const { login, loginAsGuest } = useAuth();
  const { branding } = useEntity();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    const success = login(email);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Try david.chen@email.com');
    }
    setLoading(false);
  };

  const handleSSOLogin = async (providerName: string) => {
    setSsoRedirecting(providerName);
    await new Promise((r) => setTimeout(r, 1500));
    const success = login('david.chen@email.com');
    if (success) {
      navigate('/dashboard');
    }
    setSsoRedirecting(null);
  };

  const handleGuestContinue = () => {
    loginAsGuest();
    navigate('/services');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Auth0-style login card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="px-8 py-8 text-center" style={{ background: branding.headerBg }}>
            <Building2 className="w-10 h-10 text-white/80 mx-auto mb-3" />
            <h1 className="text-xl font-bold text-white">{branding.name}</h1>
            <p className="text-white/70 text-sm mt-1">Sign in to your citizen account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 py-8 space-y-5">
            {error && (
              <div className="flex items-center gap-2 bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-kingston-accent focus:border-transparent bg-white text-gray-900"
                  placeholder="you@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-kingston-accent focus:border-transparent bg-white text-gray-900"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-kingston-accent text-white py-3 rounded-lg font-semibold text-sm hover:bg-kingston-light transition-colors disabled:opacity-50 cursor-pointer border-none"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="text-center">
              <a href="#" className="text-sm text-kingston-accent hover:underline">
                Forgot your password?
              </a>
            </div>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-gray-500">OR</span>
              </div>
            </div>

            {/* SSO Providers */}
            <div className="space-y-2.5">
              {branding.ssoProviders.map((provider) => (
                <button
                  key={provider.id}
                  type="button"
                  onClick={() => handleSSOLogin(provider.name)}
                  disabled={!!ssoRedirecting}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all border-none cursor-pointer disabled:opacity-60"
                  style={{
                    backgroundColor: provider.bgColor,
                    color: provider.textColor,
                  }}
                >
                  <span>
                    {ssoRedirecting === provider.name
                      ? `Redirecting to ${provider.name}...`
                      : `Sign in with ${provider.name}`}
                  </span>
                  <span
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      color: provider.textColor,
                    }}
                  >
                    {provider.protocol}
                  </span>
                </button>
              ))}
            </div>

            <div className="text-center text-sm text-gray-500 pt-2">
              <p>Don't have an account?</p>
              <a href="#" className="text-kingston-accent font-medium hover:underline">
                Register for {branding.name}
              </a>
            </div>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={handleGuestContinue}
                className="text-sm text-gray-400 hover:text-gray-600 hover:underline bg-transparent border-none cursor-pointer p-0"
              >
                Continue as Guest
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Secured by Auth0 &bull; City of Kingston
        </p>
      </div>
    </div>
  );
}
