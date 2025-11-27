
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createUser } from '@/lib/userStore';
import { rateLimit } from '@/lib/rateLimiter';

const schema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  role: z.enum(['youth', 'stakeholder'])
});

export async function POST(req: Request) {
  const limited = rateLimit('register', 10, 60_000);
  if (!limited.ok) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  try {
    const user = await createUser(parsed.data);
    return NextResponse.json({ id: user.id, email: user.email, role: user.role });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Registration failed' }, { status: 400 });
  }
}
