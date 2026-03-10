import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { EntityProvider } from './context/EntityContext';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import OutstandingBalances from './pages/OutstandingBalances';
import ServiceLookup from './pages/ServiceLookup';
import CartPage from './pages/CartPage';
import CheckoutTransition from './pages/CheckoutTransition';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import PaymentHistory from './pages/PaymentHistory';
import ReceiptsPage from './pages/ReceiptsPage';
import SettingsPage from './pages/SettingsPage';
import FailureDemoPage from './pages/FailureDemoPage';
import TransactionLifecycle from './pages/admin/TransactionLifecycle';
import ReconciliationDashboard from './pages/admin/ReconciliationDashboard';
import SettlementReports from './pages/admin/SettlementReports';
import AuditTrail from './pages/admin/AuditTrail';
import ExceptionQueue from './pages/admin/ExceptionQueue';

function AppRoutes() {
  const location = useLocation();
  const noLayoutPaths = ['/', '/login', '/checkout', '/checkout-redirect'];
  const showLayout = !noLayoutPaths.includes(location.pathname);

  return showLayout ? (
    <Layout>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/balances" element={<OutstandingBalances />} />
        <Route path="/services" element={<ServiceLookup />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
        <Route path="/history" element={<PaymentHistory />} />
        <Route path="/receipts" element={<ReceiptsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/failure-demo" element={<FailureDemoPage />} />
        <Route path="/admin/lifecycle" element={<TransactionLifecycle />} />
        <Route path="/admin/reconciliation" element={<ReconciliationDashboard />} />
        <Route path="/admin/settlements" element={<SettlementReports />} />
        <Route path="/admin/audit" element={<AuditTrail />} />
        <Route path="/admin/exceptions" element={<ExceptionQueue />} />
      </Routes>
    </Layout>
  ) : (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/checkout-redirect" element={<CheckoutTransition />} />
      <Route path="/checkout" element={<CheckoutPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <EntityProvider>
        <AuthProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </AuthProvider>
      </EntityProvider>
    </BrowserRouter>
  );
}
