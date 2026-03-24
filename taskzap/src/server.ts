import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { startWhatsApp } from './whatsapp/client';
import { registerStripeWebhook } from './stripe/webhook';
import { startReminderCron } from './tasks/reminders';
import { getDb } from './db/database';

const app = Fastify({
  logger: { level: process.env.NODE_ENV === 'production' ? 'info' : 'debug' },
});

async function bootstrap() {
  await app.register(cors, { origin: true });

  // raw body para validação do webhook Stripe
  app.addContentTypeParser('application/json', { parseAs: 'buffer' }, (req, body, done) => {
    try {
      (req as unknown as { rawBody: Buffer }).rawBody = body as Buffer;
      done(null, JSON.parse((body as Buffer).toString()));
    } catch (err) {
      done(err as Error, undefined);
    }
  });

  await registerStripeWebhook(app);

  app.get('/health', async () => {
    const db = getDb();
    const users = (db.prepare('SELECT COUNT(*) as c FROM users').get() as { c: number }).c;
    return { status: 'ok', users };
  });

  app.post('/checkout', async (request, reply) => {
    const { plan, phone } = request.body as { plan: 'pro' | 'team'; phone: string };
    if (!plan || !phone) return reply.status(400).send({ error: 'plan e phone são obrigatórios' });
    const { createCheckoutSession } = await import('./stripe/webhook');
    const url = await createCheckoutSession(plan, phone);
    return { url };
  });

  const port = Number(process.env.PORT) || 3000;
  await app.listen({ port, host: '0.0.0.0' });
  console.log(`🚀 TaskZap API rodando na porta ${port}`);

  // inicia cron de lembretes
  startReminderCron();

  // inicia WhatsApp
  await startWhatsApp();
}

bootstrap().catch((err) => {
  console.error('Erro fatal:', err);
  process.exit(1);
});
