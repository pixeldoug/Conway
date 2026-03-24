import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.CONWAY_API_KEY || '',
  baseURL: process.env.CONWAY_BASE_URL || 'https://api.conway.tech/v1',
});

export type Intent =
  | { type: 'add_task'; title: string; due_at: string | null }
  | { type: 'list_tasks'; filter: 'today' | 'all' | 'pending' }
  | { type: 'complete_task'; ref: string }
  | { type: 'delete_task'; ref: string }
  | { type: 'add_expense'; amount: number; category: string; description: string }
  | { type: 'add_income'; amount: number; category: string; description: string }
  | { type: 'summary'; period: 'day' | 'week' | 'month' }
  | { type: 'list_transactions'; period: 'month' | 'week' }
  | { type: 'help' }
  | { type: 'upgrade' }
  | { type: 'unknown'; original: string };

const SYSTEM_PROMPT = `Você é um parser de intenções para o TaskZap, um app de tarefas e finanças via WhatsApp.
Analise a mensagem do usuário e retorne APENAS um JSON com a intenção detectada.

Formatos possíveis:
- {"type":"add_task","title":"<texto>","due_at":"<ISO8601 ou null>"}
- {"type":"list_tasks","filter":"today|all|pending"}
- {"type":"complete_task","ref":"<número ou título parcial>"}
- {"type":"delete_task","ref":"<número ou título parcial>"}
- {"type":"add_expense","amount":<número>,"category":"<categoria>","description":"<descrição>"}
- {"type":"add_income","amount":<número>,"category":"<categoria>","description":"<descrição>"}
- {"type":"summary","period":"day|week|month"}
- {"type":"list_transactions","period":"month|week"}
- {"type":"help"}
- {"type":"upgrade"}
- {"type":"unknown","original":"<mensagem original>"}

Regras:
- Valores monetários: extraia apenas o número (ex: "R$ 45,50" → 45.50)
- Datas relativas: converta para ISO8601 considerando hoje como referência
- Se não tiver certeza, retorne "unknown"
- Retorne APENAS o JSON, sem markdown, sem explicações`;

export async function parseMessage(message: string, now: Date = new Date()): Promise<Intent> {
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT + `\nData/hora atual: ${now.toISOString()}` },
        { role: 'user', content: message },
      ],
      temperature: 0,
      max_tokens: 200,
    });

    const content = response.choices[0]?.message?.content?.trim() ?? '';
    return JSON.parse(content) as Intent;
  } catch {
    return { type: 'unknown', original: message };
  }
}
