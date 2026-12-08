import { NextResponse } from 'next/server';
import { getTracks } from '@/lib/dataSource';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { data, source } = await getTracks();
  return NextResponse.json(
    { tracks: data },
    { status: 200, headers: { 'X-Data-Source': source, 'Cache-Control': 'no-store' } }
  );
}
