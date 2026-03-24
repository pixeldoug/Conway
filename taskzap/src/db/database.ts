import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';

const DB_PATH = process.env.DB_PATH || path.join(process.cwd(), 'data', 'taskzap.db');

let db: Database.Database;

export function getDb(): Database.Database {
  if (!db) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    db = new Database(DB_PATH);
    const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    db.exec(schema);
  }
  return db;
}

export type User = {
  id: number;
  phone: string;
  name: string | null;
  plan: 'free' | 'pro' | 'team';
  team_id: number | null;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  subscription_status: string;
  created_at: string;
  updated_at: string;
};

export type Task = {
  id: number;
  user_id: number;
  title: string;
  due_at: string | null;
  done: number;
  notified: number;
  created_at: string;
};

export type Transaction = {
  id: number;
  user_id: number;
  type: 'income' | 'expense';
  amount: number;
  category: string | null;
  description: string | null;
  date: string;
  created_at: string;
};

export function getOrCreateUser(phone: string): User {
  const db = getDb();
  let user = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone) as User | undefined;
  if (!user) {
    db.prepare('INSERT INTO users (phone) VALUES (?)').run(phone);
    user = db.prepare('SELECT * FROM users WHERE phone = ?').get(phone) as User;
  }
  return user;
}
