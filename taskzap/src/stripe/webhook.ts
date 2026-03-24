import Stripe from 'stripe';
import { getDb } from '../db/database';
import type { FastifyInstance } from 'fastify';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-06-20' });
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export function createCheckoutSession(plan: 'pro' | 'team', phone: string): Promise<string> {
  const priceId =
    plan === 'pro'
      ? process.env.STRIPE_PRO_PRICE_ID
      : process.env.STRIPE_TEAM_PRICE_ID;

  return stripe.checkout.sessions
    .create({
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.APP_URL || 'https://taskzap.app'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.APP_URL || 'https://taskzap.app'}`,
      metadata: { phone, plan },
      payment_method_types: ['card'],
      currency: 'brl',
    })
    .then((s) => s.url || '');
}

export async function registerStripeWebhook(app: FastifyInstance) {
  app.post(
    '/webhook/stripe',
    { config: { rawBody: true } },
    async (request, reply) => {
      const sig = request.headers['stripe-signature'] as string;
      let event: Stripe.Event;

      try {
        event = stripe.webhooks.constructEvent(
          (request as unknown as { rawBody: Buffer }).rawBody,
          sig,
          webhookSecret,
        );
      } catch {
        return reply.status(400).send('Webhook signature invalid');
      }

      const db = getDb();

      if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;
        const phone = session.metadata?.phone;
        const plan = session.metadata?.plan as 'pro' | 'team';
        if (phone && plan) {
          db.prepare(
            `UPDATE users SET plan = ?, stripe_customer_id = ?, stripe_subscription_id = ?,
             subscription_status = 'active', updated_at = datetime('now')
             WHERE phone = ?`,
          ).run(plan, session.customer as string, session.subscription as string, phone);
        }
      }

      if (event.type === 'customer.subscription.deleted') {
        const sub = event.data.object as Stripe.Subscription;
        db.prepare(
          `UPDATE users SET plan = 'free', subscription_status = 'canceled',
           updated_at = datetime('now')
           WHERE stripe_subscription_id = ?`,
        ).run(sub.id);
      }

      if (event.type === 'invoice.payment_failed') {
        const invoice = event.data.object as Stripe.Invoice;
        db.prepare(
          `UPDATE users SET subscription_status = 'past_due', updated_at = datetime('now')
           WHERE stripe_customer_id = ?`,
        ).run(invoice.customer as string);
      }

      reply.send({ received: true });
    },
  );
}
