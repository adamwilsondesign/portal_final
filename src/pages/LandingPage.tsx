import { useNavigate } from 'react-router-dom';
import { Building2, Zap, Scale, CreditCard, Car, Bus, FileText, ArrowRight, Shield } from 'lucide-react';
import { useEntity } from '../context/EntityContext';
import { useAuth } from '../context/AuthContext';
import type { EntityId } from '../types';

const portalCards: {
  id: EntityId;
  icon: typeof Building2;
  color: string;
  bgColor: string;
  name: string;
  tagline: string;
  description: string;
}[] = [
  {
    id: 'mykingston',
    icon: Building2,
    color: '#1e40af',
    bgColor: '#dbeafe',
    name: 'MyKingston',
    tagline: 'Municipal Services',
    description: 'Property taxes, parking, transit, recreation',
  },
  {
    id: 'utilities',
    icon: Zap,
    color: '#065f46',
    bgColor: '#d1fae5',
    name: 'Utilities Kingston',
    tagline: 'Utility Services',
    description: 'Water, sewer, electricity billing',
  },
  {
    id: 'provincial-offences',
    icon: Scale,
    color: '#334155',
    bgColor: '#e2e8f0',
    name: 'Provincial Offences',
    tagline: 'Court Services',
    description: 'Traffic fines, bylaw infractions',
  },
];

const services = [
  { icon: CreditCard, title: 'Pay Property Taxes', desc: 'View and pay your property tax balance online' },
  { icon: Car, title: 'Pay Parking Tickets', desc: 'Look up and pay outstanding parking violations' },
  { icon: Bus, title: 'Renew Transit Passes', desc: 'Renew your Kingston Transit monthly pass' },
  { icon: FileText, title: 'Pay Municipal Invoices', desc: 'Pay Parks & Recreation and other invoices' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { setEntity } = useEntity();
  const { loginAsGuest } = useAuth();

  const handleEntitySelect = (id: EntityId) => {
    setEntity(id);
    navigate('/login');
  };

  const handleGuestContinue = () => {
    loginAsGuest();
    navigate('/services');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero / Portal Selector */}
      <section className="bg-kingston-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            MyKingston
          </h1>
          <p className="text-xl text-blue-200 mb-2">City of Kingston Citizen Portal</p>
          <p className="text-blue-300 max-w-2xl mx-auto mb-12">
            Select a service portal below to sign in and manage your accounts,
            view balances, and make payments online.
          </p>

          {/* Entity Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
            {portalCards.map((card) => (
              <button
                key={card.id}
                onClick={() => handleEntitySelect(card.id)}
                className="bg-white rounded-2xl p-6 text-left card-hover border border-gray-200 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 group"
                style={{ borderTopColor: card.color, borderTopWidth: 3 }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: card.bgColor }}
                >
                  <card.icon className="w-6 h-6" style={{ color: card.color }} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-0.5">{card.name}</h3>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                  {card.tagline}
                </p>
                <p className="text-sm text-gray-600 mb-4">{card.description}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold group-hover:gap-2 transition-all"
                  style={{ color: card.color }}
                >
                  Enter Portal <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>

          {/* Guest */}
          <button
            onClick={handleGuestContinue}
            className="inline-flex items-center justify-center gap-2 bg-white/10 text-white px-8 py-3 rounded-lg font-medium text-lg hover:bg-white/20 transition-colors border border-white/20 cursor-pointer"
          >
            Continue as Guest
          </button>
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
