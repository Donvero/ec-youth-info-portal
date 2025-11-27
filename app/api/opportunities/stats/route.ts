
import { NextResponse } from 'next/server';
import { statsByType } from '@/lib/opportunityStore';

export async function GET() {
  const stats = await statsByType();
  return NextResponse.json(stats);
}
