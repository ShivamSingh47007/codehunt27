import { NextResponse } from 'next/server';
import { getEvent } from '@/lib/dataSource';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, source } = await getEvent();
  return NextResponse.json(data, {
    status: 200,
    headers: { 'X-Data-Source': source, 'Cache-Control': 'no-store' },
  });
}
