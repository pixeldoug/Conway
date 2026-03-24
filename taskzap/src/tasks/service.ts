import { getDb, type Task, type User } from '../db/database';

const FREE_TASK_LIMIT = 10;

export function canCreateTask(user: User): { ok: boolean; reason?: string } {
  if (user.plan !== 'free') return { ok: true };

  const db = getDb();
  const month = new Date().toISOString().slice(0, 7); // YYYY-MM
  const count = (
    db
      .prepare(`SELECT COUNT(*) as c FROM tasks WHERE user_id = ? AND created_at LIKE ?`)
      .get(user.id, `${month}%`) as { c: number }
  ).c;

  if (count >= FREE_TASK_LIMIT) {
    return {
      ok: false,
      reason: `Você atingiu o limite de ${FREE_TASK_LIMIT} tarefas no plano Free. Faça upgrade para Pro por apenas R$4,70/mês e tenha tarefas ilimitadas + controle financeiro!`,
    };
  }
  return { ok: true };
}

export function addTask(userId: number, title: string, dueAt: string | null): Task {
  const db = getDb();
  const result = db
    .prepare('INSERT INTO tasks (user_id, title, due_at) VALUES (?, ?, ?)')
    .run(userId, title, dueAt);
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid) as Task;
}

export function listTasks(userId: number, filter: 'today' | 'all' | 'pending'): Task[] {
  const db = getDb();
  if (filter === 'today') {
    const today = new Date().toISOString().slice(0, 10);
    return db
      .prepare(
        `SELECT * FROM tasks WHERE user_id = ? AND done = 0
         AND (date(due_at) = ? OR due_at IS NULL)
         ORDER BY due_at ASC, created_at ASC LIMIT 20`,
      )
      .all(userId, today) as Task[];
  }
  if (filter === 'pending') {
    return db
      .prepare(
        `SELECT * FROM tasks WHERE user_id = ? AND done = 0
         ORDER BY due_at ASC NULLS LAST, created_at ASC LIMIT 20`,
      )
      .all(userId) as Task[];
  }
  return db
    .prepare(
      `SELECT * FROM tasks WHERE user_id = ?
       ORDER BY done ASC, due_at ASC NULLS LAST, created_at ASC LIMIT 30`,
    )
    .all(userId) as Task[];
}

export function completeTask(userId: number, ref: string): Task | null {
  const db = getDb();
  const num = parseInt(ref, 10);
  let task: Task | undefined;

  if (!isNaN(num)) {
    const tasks = listTasks(userId, 'pending');
    task = tasks[num - 1];
  } else {
    task = db
      .prepare(
        `SELECT * FROM tasks WHERE user_id = ? AND done = 0 AND title LIKE ? LIMIT 1`,
      )
      .get(userId, `%${ref}%`) as Task | undefined;
  }

  if (!task) return null;
  db.prepare('UPDATE tasks SET done = 1 WHERE id = ?').run(task.id);
  return { ...task, done: 1 };
}

export function getPendingReminders(): Task[] {
  const db = getDb();
  const now = new Date().toISOString();
  const fiveMinLater = new Date(Date.now() + 5 * 60 * 1000).toISOString();
  return db
    .prepare(
      `SELECT t.*, u.phone FROM tasks t
       JOIN users u ON t.user_id = u.id
       WHERE t.done = 0 AND t.notified = 0
         AND t.due_at BETWEEN ? AND ?`,
    )
    .all(now, fiveMinLater) as Task[];
}

export function markNotified(taskId: number): void {
  getDb().prepare('UPDATE tasks SET notified = 1 WHERE id = ?').run(taskId);
}

export function formatTaskList(tasks: Task[]): string {
  if (tasks.length === 0) return '✅ Nenhuma tarefa pendente!';
  return tasks
    .map((t, i) => {
      const due = t.due_at ? ` 📅 ${formatDate(t.due_at)}` : '';
      const done = t.done ? '~~' : '';
      return `${done}${i + 1}. ${t.title}${due}${done}`;
    })
    .join('\n');
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
