
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { create, listAll, updateStatus } from '@/lib/opportunityStore';
import { rateLimit } from '@/lib/rateLimiter';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

const createSchema = z.object({
  title: z.string().min(3),
  company: z.string().min(2),
  type: z.string().min(2),
  location: z.string().optional(),
  salary: z.string().optional(),
  skills: z.array(z.string()).optional(),
  deadline: z.string().optional(),
});

const statusSchema = z.object({ id: z.string(), status: z.enum(['approved', 'declined']) });

export async function GET() {
  const data = await listAll();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const role = (session as any).user.role as string | undefined;
  if (!role || (role !== 'stakeholder' && role !== 'admin')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const limited = rateLimit('op_create', 20, 60_000);
  if (!limited.ok) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  const rec = await create(parsed.data);
  return NextResponse.json(rec, { status: 201 });
}

export async function PATCH(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const role = (session as any).user.role as string | undefined;
  if (role !== 'admin') return NextResponse.json({ error: 'Admin only' }, { status: 403 });
  const limited = rateLimit('op_status', 60, 60_000);
  if (!limited.ok) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });
  const body = await req.json().catch(() => null);
  const parsed = statusSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  try {
    const rec = await updateStatus(parsed.data.id, parsed.data.status);
    return NextResponse.json(rec);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Update failed' }, { status: 400 });
  }
}
