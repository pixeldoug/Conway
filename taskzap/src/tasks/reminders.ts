import { CronJob } from 'cron';
import { getPendingReminders, markNotified } from './service';
import type { WASocket } from '@whiskeysockets/baileys';

let waSocket: WASocket | null = null;

export function setSocket(sock: WASocket) {
  waSocket = sock;
}

export function startReminderCron() {
  const job = new CronJob('* * * * *', async () => {
    if (!waSocket) return;
    const reminders = getPendingReminders() as Array<{
      id: number;
      title: string;
      due_at: string;
      phone: string;
    }>;

    for (const task of reminders) {
      try {
        const jid = `${task.phone}@s.whatsapp.net`;
        await waSocket.sendMessage(jid, {
          text: `⏰ *Lembrete TaskZap*\n\n📌 ${task.title}\n🕐 ${new Date(task.due_at).toLocaleString('pt-BR')}`,
        });
        markNotified(task.id);
      } catch {
        // ignora falhas de envio individuais
      }
    }
  });

  job.start();
  return job;
}
