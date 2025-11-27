
import { NextResponse } from 'next/server';
import { listAll } from '@/lib/opportunityStore';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

function toCSV(rows: any[]) {
  const header = ['id','title','company','type','location','deadline','status','createdAt'];
  const escape = (v: any) => '"' + String(v ?? '').replaceAll('"', '""') + '"';
  const lines = [header.join(',')];
  for (const r of rows) {
    lines.push(header.map(h => escape((r as any)[h])).join(','));
  }
  return lines.join('\n');
}

export async function GET() {
  const session = await getServerSession(authOptions);
  const role = (session as any)?.user?.role as string | undefined;
  if (role !== 'admin') return NextResponse.json({ error: 'Admin only' }, { status: 403 });
  const data = await listAll();
  const csv = toCSV(data);
  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="opportunities.csv"'
    }
  });
}
