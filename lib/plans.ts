import type { PlanId } from './entitlements'

export const PLAN_LABEL: Record<PlanId, string> = {
  free: 'Free',
  pro: 'Pro',
  proMax: 'Pro Max',
}

export const PLAN_PRICE: Record<PlanId, { month: string; annual: string; per: string }> = {
  free: { month: '$0', annual: '$0', per: 'forever' },
  pro: { month: '$20', annual: '$20', per: 'per month' },
  proMax: { month: '$20', annual: '$20', per: 'per month' },
}

export const planCards = [
  {
    id: 'free' as const,
    name: 'Free',
    price: '$0',
    annual: '$0',
    per: 'forever',
    badge: '',
    desc: 'Ask Relay for a partner. The ones we send stay yours.',
    features: [
      '3 open partner requests at a time',
      'Compare the providers Relay sends you',
      '3 intro requests a month',
      'Providers we send stay unlocked',
    ],
    foot: 'No card required.',
    variant: 'dark' as const,
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    price: '$20',
    annual: '$20',
    per: 'per month',
    badge: '',
    desc: 'The provider catalogue, and unlimited intros.',
    features: [
      'Every provider in the catalogue',
      'Unlimited compare',
      'Unlimited partner requests',
      'Unlimited intro requests',
    ],
    foot: 'Annual billing saves two months.',
    variant: 'light' as const,
  },
  {
    id: 'proMax' as const,
    name: 'Pro Max',
    price: '$1,290',
    annual: '$1,075',
    per: 'per month',
    badge: '5 SEATS',
    desc: 'For teams where product, finance and ops all sit on the same RFP.',
    features: [
      'Everything in Pro',
      '5 seats included',
      'Shared shortlists',
      'API access',
      'SSO and audit log',
    ],
    foot: 'Additional seats $190/month.',
    variant: 'dark' as const,
  },
]

export const planMatrix = [
  { feature: 'Providers visible', free: 'Ones Relay sends', pro: 'Catalogue', proMax: 'Catalogue' },
  { feature: 'Compare', free: 'Unlocked providers', pro: 'Unlimited', proMax: 'Unlimited' },
  { feature: 'Partner requests', free: '3 open', pro: 'Unlimited', proMax: 'Unlimited' },
  { feature: 'Intro requests', free: '3 / month', pro: 'Unlimited', proMax: 'Unlimited' },
  { feature: 'Custom weighting', free: 'Yes', pro: 'Yes', proMax: 'Yes' },
  { feature: 'Export (CSV, PDF)', free: '—', pro: 'Yes', proMax: 'Yes' },
  { feature: 'Seats', free: '1', pro: '1', proMax: '5 included' },
  { feature: 'API access', free: '—', pro: '—', proMax: 'Yes' },
  { feature: 'SSO', free: '—', pro: '—', proMax: 'Yes' },
]

export function planLabel(plan: PlanId) {
  return PLAN_LABEL[plan]
}

const PLAN_STORE = 'relay-plan'

export function readStoredPlan(): PlanId | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = sessionStorage.getItem(PLAN_STORE)
    if (raw === 'pro' || raw === 'proMax') return raw
    if (raw === 'team') return 'proMax'
  } catch {
    return null
  }
  return null
}

export function writeStoredPlan(plan: PlanId) {
  if (typeof window === 'undefined') return
  sessionStorage.setItem(PLAN_STORE, plan)
}
