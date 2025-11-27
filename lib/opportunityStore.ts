
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { OPPORTUNITIES } from '@/lib/data';

const STORE_PATH = path.join(process.cwd(), 'lib', 'store', 'opportunities.json');

export type Opportunity = {
  id: string | number;
  title: string;
  company: string;
  type: string; // Job | Internship | Learnership | Bursary | Grant | etc
  location?: string;
  salary?: string;
  matchScore?: number;
  skills?: string[];
  deadline?: string;
  status?: 'pending' | 'approved' | 'declined';
  createdAt?: string;
};

async function ensureStore() {
  try {
    await fs.access(STORE_PATH);
  } catch {
    await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify([], null, 2), 'utf-8');
  }
}

export async function listAll(): Promise<Opportunity[]> {
  await ensureStore();
  const raw = await fs.readFile(STORE_PATH, 'utf-8');
  const dynamic = JSON.parse(raw) as Opportunity[];
  // Map static ids to strings for consistency
  const staticOps: Opportunity[] = OPPORTUNITIES.map(o => ({ ...o, status: 'approved' }));
  return [...staticOps, ...dynamic];
}

export async function statsByType() {
  const ops = await listAll();
  const map = new Map<string, number>();
  for (const o of ops) {
    const k = o.type || 'Other';
    map.set(k, (map.get(k) || 0) + 1);
  }
  return Object.fromEntries(map);
}

export async function create(op: Omit<Opportunity, 'id' | 'status' | 'createdAt'>) {
  await ensureStore();
  const raw = await fs.readFile(STORE_PATH, 'utf-8');
  const arr = JSON.parse(raw) as Opportunity[];
  const rec: Opportunity = { ...op, id: randomUUID(), status: 'pending', createdAt: new Date().toISOString() };
  arr.push(rec);
  await fs.writeFile(STORE_PATH, JSON.stringify(arr, null, 2), 'utf-8');
  return rec;
}

export async function updateStatus(id: string, status: 'approved' | 'declined') {
  await ensureStore();
  const raw = await fs.readFile(STORE_PATH, 'utf-8');
  const arr = JSON.parse(raw) as Opportunity[];
  const idx = arr.findIndex(o => String(o.id) === String(id));
  if (idx === -1) throw new Error('Not found or static item');
  arr[idx].status = status;
  await fs.writeFile(STORE_PATH, JSON.stringify(arr, null, 2), 'utf-8');
  return arr[idx];
}
