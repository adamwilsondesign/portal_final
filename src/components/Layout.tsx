import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useEntity } from '../context/EntityContext';
import EntitySwitcher from './EntitySwitcher';
import {
  ShoppingCart,
  User,
  LogOut,
  Menu,
  X,
  Building2,
  Zap,
  Scale,
  LayoutDashboard,
  Receipt,
  Clock,
  Search,
  Bell,
  ChevronDown,
  AlertCircle,
  Settings,
  CreditCard,
  Activity,
  BarChart3,
  FileBarChart,
  ShieldCheck,
  AlertOctagon,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const citizenLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/balances', label: 'Outstanding Balances', icon: AlertCircle },
  { to: '/services', label: 'Service Lookup', icon: Search },
  { to: '/cart', label: 'Payment Cart', icon: CreditCard },
  { to: '/history', label: 'Payment History', icon: Clock },
  { to: '/receipts', label: 'Receipts', icon: Receipt },
  { to: '/settings', label: 'Account Settings', icon: Settings },
];

const adminLinks = [
  { to: '/admin/lifecycle', label: 'Transaction Lifecycle', icon: Activity },
  { to: '/admin/reconciliation', label: 'Reconciliation', icon: BarChart3 },
  { to: '/admin/settlements', label: 'Settlement Reports', icon: FileBarChart },
  { to: '/admin/audit', label: 'Audit Trail', icon: ShieldCheck },
  { to: '/admin/exceptions', label: 'Exception Queue', icon: AlertOctagon },
];

const entityIcons: Record<string, typeof Building2> = {
  mykingston: Building2,
  utilities: Zap,
  'provincial-offences': Scale,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, logout } = useAuth();
  const { items } = useCart();
  const { branding, currentEntity } = useEntity();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const EntityIcon = entityIcons[currentEntity] || Building2;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setAccountDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const renderSidebarNav = (onLinkClick?: () => void) => (
    <>
      <nav className="flex-1 py-4 px-3 space-y-0.5">
        {citizenLinks.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={onLinkClick}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors ${
                isActive
                  ? 'bg-kingston-sky text-kingston-accent'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <link.icon className={`w-[18px] h-[18px] ${isActive ? 'text-kingston-accent' : 'text-gray-400'}`} />
              {link.label}
              {link.to === '/cart' && items.length > 0 && (
                <span className="ml-auto bg-kingston-accent text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
              {link.to === '/balances' && (
                <span className="ml-auto bg-red-100 text-red-700 text-[10px] font-bold rounded-full px-1.5 py-0.5">
                  4
                </span>
              )}
            </Link>
          );
        })}

        {/* Admin Section Divider */}
        <div className="pt-4 pb-1 px-3">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">Administration</p>
        </div>

        {adminLinks.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              onClick={onLinkClick}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors ${
                isActive
                  ? 'bg-kingston-sky text-kingston-accent'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <link.icon className={`w-[18px] h-[18px] ${isActive ? 'text-kingston-accent' : 'text-gray-400'}`} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="text-white shadow-lg z-30 relative" style={{ background: branding.headerBg }}>
        <div className="px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Left: Logo + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-1.5 text-blue-200 hover:text-white bg-transparent border-none cursor-pointer"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <Link to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center gap-2 no-underline">
                <EntityIcon className="w-7 h-7 text-kingston-gold" />
                <div className="flex items-baseline gap-1.5">
                  <span className="text-lg font-bold text-white tracking-tight">{branding.name}</span>
                  <span className="hidden sm:inline text-[11px] text-blue-300 font-medium">{branding.tagline}</span>
                </div>
              </Link>
            </div>

            {/* Center: Search Bar (desktop) */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
                <input
                  type="text"
                  placeholder="Search services, accounts, tickets..."
                  className="w-full pl-9 pr-4 py-2 bg-white/10 border border-white/15 rounded-lg text-sm text-white placeholder-blue-300 focus:outline-none focus:bg-white/15 focus:border-white/30 transition-colors"
                />
              </div>
            </div>

            {/* Right: Entity Switcher, Notifications, Cart, Account */}
            <div className="flex items-center gap-2">
              {isAuthenticated && (
                <>
                  <EntitySwitcher />

                  <button className="relative p-2 text-blue-200 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-kingston-gold rounded-full" />
                  </button>

                  <Link to="/cart" className="relative p-2 text-blue-200 hover:text-white transition-colors no-underline">
                    <ShoppingCart className="w-5 h-5" />
                    {items.length > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-kingston-gold text-kingston-blue text-[10px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center cart-badge-pop">
                        {items.length}
                      </span>
                    )}
                  </Link>

                  <div className="relative ml-1" ref={dropdownRef}>
                    <button
                      onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                      className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/10 transition-colors bg-transparent border-none cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ backgroundColor: branding.primaryColor }}>
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                      <span className="hidden lg:block text-sm text-blue-100 max-w-[100px] truncate">{user?.name}</span>
                      <ChevronDown className={`hidden lg:block w-3.5 h-3.5 text-blue-300 transition-transform ${accountDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {accountDropdownOpen && (
                      <div className="absolute right-0 top-full mt-1 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 animate-fade-in">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{user?.email}</p>
                        </div>
                        <Link to="/settings" onClick={() => setAccountDropdownOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 no-underline">
                          <User className="w-4 h-4 text-gray-400" />
                          Profile
                        </Link>
                        <Link to="/settings" onClick={() => setAccountDropdownOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 no-underline">
                          <Settings className="w-4 h-4 text-gray-400" />
                          Settings
                        </Link>
                        <div className="border-t border-gray-100 mt-1 pt-1">
                          <button
                            onClick={() => { setAccountDropdownOpen(false); handleLogout(); }}
                            className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 bg-transparent border-none cursor-pointer text-left"
                          >
                            <LogOut className="w-4 h-4" />
                            Sign out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        {isAuthenticated && (
          <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-gray-200 shrink-0">
            {renderSidebarNav()}
            <div className="border-t border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-kingston-sky rounded-full flex items-center justify-center text-kingston-accent text-sm font-semibold">
                  {user?.name?.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                  <p className="text-[11px] text-gray-400 truncate">{user?.accountId}</p>
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && isAuthenticated && (
          <>
            <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
            <aside className="fixed left-0 top-14 bottom-0 w-64 bg-white border-r border-gray-200 z-50 lg:hidden overflow-y-auto animate-fade-in">
              {renderSidebarNav(() => setMobileMenuOpen(false))}
            </aside>
          </>
        )}

        <main className="flex-1 min-w-0 overflow-x-hidden">
          {children}
        </main>
      </div>

      <footer className="bg-white border-t border-gray-200 py-4">
        <div className="px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2">
          <p>&copy; 2025 City of Kingston. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-gray-600 no-underline text-gray-400">Privacy</a>
            <a href="#" className="hover:text-gray-600 no-underline text-gray-400">Terms</a>
            <a href="#" className="hover:text-gray-600 no-underline text-gray-400">Accessibility</a>
            <span className="text-gray-300">|</span>
            <span>Powered by Lazer Technologies</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
