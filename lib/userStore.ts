
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { hash } from 'bcryptjs';

const USERS_PATH = path.join(process.cwd(), 'lib', 'store', 'users.json');

type Role = 'youth' | 'stakeholder' | 'admin';
export type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: Role;
  passwordHash: string;
  createdAt: string;
};

async function ensureSeed() {
  try {
    await fs.access(USERS_PATH);
  } catch {
    const now = new Date().toISOString();
    // Pitch demo credentials: thando@demo.com / password123 (youth), admin@demo.local / demo123 (admin)
    const youthPassword = await hash('password123', 10);
    const adminPassword = await hash('demo123', 10);
    const seed: UserRecord[] = [
      { id: randomUUID(), name: 'Administrator', email: 'admin@demo.local', role: 'admin', passwordHash: adminPassword, createdAt: now },
      { id: randomUUID(), name: 'Thando Mkhize', email: 'thando@demo.com', role: 'youth', passwordHash: youthPassword, createdAt: now },
      { id: randomUUID(), name: 'EC Business Chamber', email: 'stakeholder@demo.local', role: 'stakeholder', passwordHash: adminPassword, createdAt: now },
    ];
    await fs.mkdir(path.dirname(USERS_PATH), { recursive: true });
    await fs.writeFile(USERS_PATH, JSON.stringify(seed, null, 2), 'utf-8');
  }
}

export async function getAllUsers(): Promise<UserRecord[]> {
  await ensureSeed();
  const raw = await fs.readFile(USERS_PATH, 'utf-8');
  return JSON.parse(raw);
}

export async function getUserByEmail(email: string) {
  const users = await getAllUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export async function createUser(input: { name: string; email: string; password: string; role: Role }) {
  const users = await getAllUsers();
  const exists = users.some(u => u.email.toLowerCase() === input.email.toLowerCase());
  if (exists) throw new Error('Email already registered');
  const user: UserRecord = {
    id: randomUUID(),
    name: input.name,
    email: input.email,
    role: input.role,
    passwordHash: await hash(input.password, 10),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await fs.writeFile(USERS_PATH, JSON.stringify(users, null, 2), 'utf-8');
  return user;
}
