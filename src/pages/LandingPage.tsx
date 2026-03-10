import { Link } from 'react-router-dom';
import { Building2, CreditCard, Car, Bus, FileText, ArrowRight, Shield } from 'lucide-react';

const services = [
  { icon: CreditCard, title: 'Pay Property Taxes', desc: 'View and pay your property tax balance online' },
  { icon: Car, title: 'Pay Parking Tickets', desc: 'Look up and pay outstanding parking violations' },
  { icon: Bus, title: 'Renew Transit Passes', desc: 'Renew your Kingston Transit monthly pass' },
  { icon: FileText, title: 'Pay Municipal Invoices', desc: 'Pay Parks & Recreation and other invoices' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-kingston-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="flex justify-center mb-6">
            <Building2 className="w-16 h-16 text-kingston-gold" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            MyKingston
          </h1>
          <p className="text-xl text-blue-200 mb-2">City of Kingston Citizen Portal</p>
          <p className="text-blue-300 max-w-2xl mx-auto mb-10">
            Your one-stop portal for municipal payments. View balances, pay property taxes,
            parking tickets, transit passes, and more — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 bg-kingston-gold text-kingston-blue px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-colors no-underline"
            >
              Sign In
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-3 rounded-lg font-medium text-lg hover:bg-white/20 transition-colors no-underline border border-white/20"
            >
              Continue as Guest
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
          Municipal Services Available Online
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => (
            <div
              key={svc.title}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-kingston-sky rounded-lg flex items-center justify-center mb-4">
                <svc.icon className="w-6 h-6 text-kingston-accent" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{svc.title}</h3>
              <p className="text-sm text-gray-600">{svc.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-600 mb-4">
            <Shield className="w-5 h-5 text-success" />
            <span className="font-medium">Secure payments powered by Shopify</span>
          </div>
          <p className="text-sm text-gray-500 max-w-xl mx-auto">
            All transactions are encrypted and processed securely through Shopify Payments.
            Your financial information is never stored on municipal servers.
          </p>
        </div>
      </section>
    </div>
  );
}
