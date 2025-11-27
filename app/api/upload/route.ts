
import { NextResponse } from 'next/server';

const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED = ['application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/msword'];

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file' }, { status: 400 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
  if (file.size > MAX_SIZE) return NextResponse.json({ error: 'File too large' }, { status: 400 });
  // For demo: do not persist; acknowledge receipt
  return NextResponse.json({ ok: true, name: file.name, size: file.size, type: file.type });
}
