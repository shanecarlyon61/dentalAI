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
    // Mock webhook handling
    // In real implementation, verify Stripe signature and process events
    const event = req.body;

    switch (event.type) {
      case 'checkout.session.completed':
        // Handle successful payment
        console.log('Payment successful:', event.data.object);
        break;
      case 'invoice.payment_succeeded':
        // Handle subscription payment
        console.log('Subscription payment:', event.data.object);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).json({ error: 'Webhook error' });
  }
}