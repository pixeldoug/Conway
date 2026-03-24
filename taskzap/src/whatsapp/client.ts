import makeWASocket, {
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeInMemoryStore,
  useMultiFileAuthState,
} from '@whiskeysockets/baileys';
import { Boom } from '@hapi/boom';
import path from 'path';
import pino from 'pino';
import { handleMessage } from './handler';
import { setSocket } from '../tasks/reminders';

const AUTH_DIR = process.env.WA_AUTH_DIR || path.join(process.cwd(), 'data', 'wa-auth');

const store = makeInMemoryStore({
  logger: pino({ level: 'silent' }) as ReturnType<typeof pino>,
});

export async function startWhatsApp() {
  const { state, saveCreds } = await useMultiFileAuthState(AUTH_DIR);
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }) as ReturnType<typeof pino>,
    printQRInTerminal: true,
    generateHighQualityLinkPreview: false,
  });

  store.bind(sock.ev);
  setSocket(sock);

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      console.log('\n📱 Escaneie o QR Code acima com o WhatsApp\n');
    }
    if (connection === 'close') {
      const shouldReconnect =
        (lastDisconnect?.error as Boom)?.output?.statusCode !== DisconnectReason.loggedOut;
      console.log('Conexão encerrada. Reconectar:', shouldReconnect);
      if (shouldReconnect) {
        setTimeout(() => startWhatsApp(), 5000);
      }
    } else if (connection === 'open') {
      console.log('✅ WhatsApp conectado!');
    }
  });

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return;

    for (const msg of messages) {
      if (msg.key.fromMe) continue;
      if (!msg.message) continue;

      const jid = msg.key.remoteJid;
      if (!jid || jid.endsWith('@g.us')) continue; // ignora grupos

      const phone = jid.replace('@s.whatsapp.net', '');
      const text =
        msg.message.conversation ||
        msg.message.extendedTextMessage?.text ||
        '';

      if (!text.trim()) continue;

      try {
        const reply = await handleMessage(phone, text);
        await sock.sendMessage(jid, { text: reply });
      } catch (err) {
        console.error('Erro ao processar mensagem:', err);
        await sock.sendMessage(jid, {
          text: '⚠️ Ocorreu um erro. Tente novamente.',
        });
      }
    }
  });

  return sock;
}
