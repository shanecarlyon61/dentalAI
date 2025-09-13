import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_51234567890abcdef'
);

export interface PaymentPlan {
  id: string;
  name: string;
  price: number;
  credits: number;
  features: string[];
  stripePriceId: string;
}

export const plans: PaymentPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 99,
    credits: 100,
    features: ['Basic analysis', 'Email support', 'PDF reports'],
    stripePriceId: 'price_basic'
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 299,
    credits: 500,
    features: ['Advanced analysis', 'Priority support', 'API access', 'Custom reports'],
    stripePriceId: 'price_professional'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 999,
    credits: -1, // unlimited
    features: ['Everything included', 'Custom integration', '24/7 support', 'Training'],
    stripePriceId: 'price_enterprise'
  }
];

export async function createCheckoutSession(planId: string) {
  const stripe = await stripePromise;
  if (!stripe) throw new Error('Stripe failed to load');

  const plan = plans.find(p => p.id === planId);
  if (!plan) throw new Error('Plan not found');

  // Mock implementation - replace with actual Stripe API call
  const response = await fetch('/api/create-checkout-session', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ planId }),
  });

  const session = await response.json();
  
  const result = await stripe.redirectToCheckout({
    sessionId: session.id,
  });

  if (result.error) {
    throw new Error(result.error.message);
  }
}