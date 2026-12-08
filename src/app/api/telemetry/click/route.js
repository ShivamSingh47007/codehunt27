import { NextResponse } from 'next/server';
import { getClickCount, incrementClickCount } from '@/lib/dataSource';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { count, source } = await getClickCount();
  return NextResponse.json(
    { clicks: count },
    { status: 200, headers: { 'X-Data-Source': source, 'Cache-Control': 'no-store' } }
  );
}

// Anonymous, body-less counter. No identifiers are read or stored.
// `sendBeacon` posts arrive as text/plain, so the body is deliberately ignored.
export async function POST() {
  const { count, source } = await incrementClickCount();
  return NextResponse.json(
    { clicks: count },
    { status: 200, headers: { 'X-Data-Source': source, 'Cache-Control': 'no-store' } }
  );
}
