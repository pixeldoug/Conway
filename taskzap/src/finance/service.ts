import { getDb, type Transaction, type User } from '../db/database';

export function requirePro(user: User): string | null {
  if (user.plan === 'free') {
    return '💳 O módulo financeiro é exclusivo do plano *Pro* (R$4,70/mês) e *Team* (R$19,90/mês).\n\nDigite *upgrade* para assinar agora!';
  }
  return null;
}

export function addTransaction(
  userId: number,
  type: 'income' | 'expense',
  amount: number,
  category: string,
  description: string,
): Transaction {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO transactions (user_id, type, amount, category, description)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(userId, type, amount, category, description);
  return db
    .prepare('SELECT * FROM transactions WHERE id = ?')
    .get(result.lastInsertRowid) as Transaction;
}

export function getMonthlySummary(
  userId: number,
  period: 'day' | 'week' | 'month' = 'month',
): string {
  const db = getDb();

  let dateFilter: string;
  if (period === 'day') {
    dateFilter = `date('now')`;
  } else if (period === 'week') {
    dateFilter = `date('now', '-7 days')`;
  } else {
    dateFilter = `date('now', 'start of month')`;
  }

  const rows = db
    .prepare(
      `SELECT type, category, SUM(amount) as total
       FROM transactions
       WHERE user_id = ? AND date >= ${dateFilter}
       GROUP BY type, category
       ORDER BY total DESC`,
    )
    .all(userId) as Array<{ type: string; category: string; total: number }>;

  const income = rows.filter((r) => r.type === 'income').reduce((s, r) => s + r.total, 0);
  const expense = rows.filter((r) => r.type === 'expense').reduce((s, r) => s + r.total, 0);
  const balance = income - expense;

  const periodLabel = period === 'day' ? 'hoje' : period === 'week' ? 'últimos 7 dias' : 'este mês';

  let msg = `📊 *Resumo financeiro — ${periodLabel}*\n\n`;
  msg += `💰 Receitas: R$${income.toFixed(2)}\n`;
  msg += `💸 Despesas: R$${expense.toFixed(2)}\n`;
  msg += `${balance >= 0 ? '✅' : '⚠️'} Saldo: R$${balance.toFixed(2)}\n`;

  const topExpenses = rows
    .filter((r) => r.type === 'expense')
    .slice(0, 3);

  if (topExpenses.length > 0) {
    msg += `\n*Top categorias de gasto:*\n`;
    topExpenses.forEach((r) => {
      msg += `  • ${r.category}: R$${r.total.toFixed(2)}\n`;
    });
  }

  return msg;
}

export function listTransactions(userId: number, period: 'month' | 'week'): string {
  const db = getDb();
  const since =
    period === 'week' ? `date('now', '-7 days')` : `date('now', 'start of month')`;

  const rows = db
    .prepare(
      `SELECT * FROM transactions WHERE user_id = ? AND date >= ${since}
       ORDER BY created_at DESC LIMIT 20`,
    )
    .all(userId) as Transaction[];

  if (rows.length === 0) return '📭 Nenhuma transação registrada no período.';

  return rows
    .map((t) => {
      const emoji = t.type === 'income' ? '💰' : '💸';
      return `${emoji} R$${t.amount.toFixed(2)} — ${t.description} (${t.category}) — ${t.date}`;
    })
    .join('\n');
}
