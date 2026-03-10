import type { EntityBranding, EntityId } from '../types';

// === MyKingston (City Services Portal) ===
// Icon reference: Building2 (lucide-react)
const mykingston: EntityBranding = {
  id: 'mykingston',
  name: 'MyKingston',
  tagline: 'Your City Services Portal',
  description:
    'Pay property taxes, parking tickets, transit passes, and recreation invoices through the City of Kingston unified payment portal.',
  primaryColor: '#1e40af',
  headerBg: 'linear-gradient(135deg, #1e3a5f 0%, #1e40af 100%)',
  accentColor: '#3b82f6',
  ssoProviders: [
    {
      id: 'kingston-ad',
      name: 'City of Kingston Staff',
      protocol: 'SAML',
      bgColor: '#1e40af',
      textColor: '#ffffff',
    },
    {
      id: 'ontario-oneid',
      name: 'Ontario OneID',
      protocol: 'OIDC',
      bgColor: '#b91c1c',
      textColor: '#ffffff',
    },
    {
      id: 'verified-me',
      name: 'Verified.Me',
      protocol: 'OIDC',
      bgColor: '#047857',
      textColor: '#ffffff',
    },
  ],
  feeRules: [
    {
      category: 'Property Tax',
      feeType: 'percentage',
      feeValue: 2.0,
      label: '2.0% convenience fee',
    },
    {
      category: 'Parking',
      feeType: 'flat',
      feeValue: 0,
      label: 'No fee',
    },
    {
      category: 'Transit',
      feeType: 'flat',
      feeValue: 0,
      label: 'No fee',
    },
    {
      category: 'Parks & Recreation',
      feeType: 'flat',
      feeValue: 0,
      label: 'No fee',
    },
  ],
};

// === Utilities Kingston ===
// Icon reference: Zap (lucide-react)
const utilities: EntityBranding = {
  id: 'utilities',
  name: 'Utilities Kingston',
  tagline: 'Water, Sewer & Electricity Services',
  description:
    'Manage and pay your water, sewer, and electricity bills through the Utilities Kingston customer portal.',
  primaryColor: '#065f46',
  headerBg: 'linear-gradient(135deg, #064e3b 0%, #065f46 100%)',
  accentColor: '#10b981',
  ssoProviders: [
    {
      id: 'utilities-portal',
      name: 'Utilities Kingston Account',
      protocol: 'OIDC',
      bgColor: '#065f46',
      textColor: '#ffffff',
    },
    {
      id: 'kingston-ad',
      name: 'City of Kingston Staff',
      protocol: 'SAML',
      bgColor: '#1e40af',
      textColor: '#ffffff',
    },
  ],
  feeRules: [
    {
      category: 'Water',
      feeType: 'percentage',
      feeValue: 1.5,
      label: '1.5% convenience fee',
    },
    {
      category: 'Sewer',
      feeType: 'percentage',
      feeValue: 1.5,
      label: '1.5% convenience fee',
    },
    {
      category: 'Electricity',
      feeType: 'percentage',
      feeValue: 2.5,
      label: '2.5% convenience fee',
    },
  ],
};

// === Provincial Offences ===
// Icon reference: Scale (lucide-react)
const provincialOffences: EntityBranding = {
  id: 'provincial-offences',
  name: 'Provincial Offences',
  tagline: 'Court Fines & Bylaw Infractions',
  description:
    'Pay traffic fines, bylaw infractions, and other provincial offence penalties administered by the City of Kingston Provincial Offences Court.',
  primaryColor: '#334155',
  headerBg: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
  accentColor: '#64748b',
  ssoProviders: [
    {
      id: 'icon-portal',
      name: 'ICON Court Portal',
      protocol: 'SAML',
      bgColor: '#334155',
      textColor: '#ffffff',
    },
    {
      id: 'ontario-oneid',
      name: 'Ontario OneID',
      protocol: 'OIDC',
      bgColor: '#b91c1c',
      textColor: '#ffffff',
    },
    {
      id: 'kingston-ad',
      name: 'City of Kingston Staff',
      protocol: 'SAML',
      bgColor: '#1e40af',
      textColor: '#ffffff',
    },
  ],
  feeRules: [
    {
      category: 'Traffic Offence',
      feeType: 'flat',
      feeValue: 0,
      label: 'No convenience fee',
    },
    {
      category: 'Bylaw Infraction',
      feeType: 'flat',
      feeValue: 0,
      label: 'No convenience fee',
    },
    {
      category: 'Other Offence',
      feeType: 'flat',
      feeValue: 0,
      label: 'No convenience fee',
    },
  ],
};

// === Exported collections and helpers ===

export const entities: EntityBranding[] = [mykingston, utilities, provincialOffences];

export function getEntityBranding(id: EntityId): EntityBranding {
  const entity = entities.find((e) => e.id === id);
  if (!entity) {
    throw new Error(`Unknown entity ID: ${id}`);
  }
  return entity;
}

export { mykingston, utilities, provincialOffences };
