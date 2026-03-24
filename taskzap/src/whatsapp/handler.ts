import { parseMessage } from '../nlp/parser';
import { getOrCreateUser } from '../db/database';
import {
  canCreateTask,
  addTask,
  listTasks,
  completeTask,
  formatTaskList,
} from '../tasks/service';
import {
  requirePro,
  addTransaction,
  getMonthlySummary,
  listTransactions,
} from '../finance/service';
import { createCheckoutSession } from '../stripe/webhook';

const HELP_TEXT = `🤖 *TaskZap* — Comandos disponíveis:

*Tarefas:*
• "adicionar tarefa reunião amanhã 14h"
• "listar tarefas de hoje"
• "concluir tarefa 1"
• "ver todas as tarefas"

*Finanças (Pro/Team):*
• "gastei 45 reais no almoço"
• "recebi 1200 de freelance"
• "resumo do mês"
• "extrato da semana"

*Conta:*
• "upgrade" — ver planos
• "ajuda" — este menu`;

const UPGRADE_TEXT = `⚡ *Planos TaskZap*

🆓 *Free* — Grátis
  • 10 tarefas por mês
  • Lembretes automáticos

⭐ *Pro* — R$4,70/mês
  • Tarefas ilimitadas
  • Controle financeiro completo
  • Relatórios mensais

👥 *Team* — R$19,90/mês
  • Tudo do Pro
  • Até 5 usuários

Digite "assinar pro" ou "assinar team" para começar!`;

export async function handleMessage(phone: string, text: string): Promise<string> {
  const user = getOrCreateUser(phone);
  const intent = await parseMessage(text);

  switch (intent.type) {
    case 'help':
      return HELP_TEXT;

    case 'upgrade':
      return UPGRADE_TEXT;

    case 'add_task': {
      const check = canCreateTask(user);
      if (!check.ok) return check.reason!;
      const task = addTask(user.id, intent.title, intent.due_at);
      const due = task.due_at
        ? ` para ${new Date(task.due_at).toLocaleString('pt-BR')}`
        : '';
      return `✅ Tarefa adicionada${due}:\n📌 *${task.title}*`;
    }

    case 'list_tasks': {
      const tasks = listTasks(user.id, intent.filter);
      const header =
        intent.filter === 'today' ? '📋 *Tarefas de hoje:*' : '📋 *Suas tarefas:*';
      return `${header}\n\n${formatTaskList(tasks)}`;
    }

    case 'complete_task': {
      const done = completeTask(user.id, intent.ref);
      if (!done) return `❌ Tarefa "${intent.ref}" não encontrada.`;
      return `✅ Tarefa concluída: ~~${done.title}~~`;
    }

    case 'add_expense': {
      const err = requirePro(user);
      if (err) return err;
      addTransaction(user.id, 'expense', intent.amount, intent.category, intent.description);
      return `💸 Despesa registrada:\n*R$${intent.amount.toFixed(2)}* em *${intent.category}*\n📝 ${intent.description}`;
    }

    case 'add_income': {
      const err = requirePro(user);
      if (err) return err;
      addTransaction(user.id, 'income', intent.amount, intent.category, intent.description);
      return `💰 Receita registrada:\n*R$${intent.amount.toFixed(2)}* de *${intent.category}*\n📝 ${intent.description}`;
    }

    case 'summary': {
      const err = requirePro(user);
      if (err) return err;
      return getMonthlySummary(user.id, intent.period);
    }

    case 'list_transactions': {
      const err = requirePro(user);
      if (err) return err;
      return listTransactions(user.id, intent.period);
    }

    case 'unknown': {
      const lower = text.toLowerCase();
      if (lower.includes('assinar pro') || lower.includes('upgrade pro')) {
        const url = await createCheckoutSession('pro', phone);
        return `🔗 Link para assinar o *Pro* (R$4,70/mês):\n${url}`;
      }
      if (lower.includes('assinar team') || lower.includes('upgrade team')) {
        const url = await createCheckoutSession('team', phone);
        return `🔗 Link para assinar o *Team* (R$19,90/mês):\n${url}`;
      }
      return `Não entendi 🤔 Digite *ajuda* para ver os comandos disponíveis.`;
    }

    default:
      return `Não entendi 🤔 Digite *ajuda* para ver os comandos disponíveis.`;
  }
}
