import { NextResponse } from 'next/server';
import { getSchedule } from '@/lib/dataSource';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, source } = await getSchedule();
  return NextResponse.json(
    { schedule: data },
    { status: 200, headers: { 'X-Data-Source': source, 'Cache-Control': 'no-store' } }
  );
}
