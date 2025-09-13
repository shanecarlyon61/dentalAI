import { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).end('Method Not Allowed');
    return;
  }

  try {
    const { planId } = req.body;

    // Mock Stripe session creation
    // In real implementation, use Stripe SDK here
    const mockSession = {
      id: `cs_test_${Math.random().toString(36).substr(2, 9)}`,
      url: `https://checkout.stripe.com/pay/cs_test_${planId}`,
      customer_email: null,
      success_url: `${req.headers.origin}/dashboard?success=true`,
      cancel_url: `${req.headers.origin}/plans?canceled=true`,
    };

    res.status(200).json(mockSession);
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}