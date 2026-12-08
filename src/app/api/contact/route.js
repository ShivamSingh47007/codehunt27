import { NextResponse } from 'next/server';
import { saveInquiry } from '@/lib/dataSource';
import { contactTopics } from '@/data/fallbackData';

export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  const payload = {
    name: clean(body?.name, 80),
    email: clean(body?.email, 120).toLowerCase(),
    college: clean(body?.college, 120),
    topic: clean(body?.topic, 60),
    message: clean(body?.message, 2000),
  };

  const errors = {};
  if (payload.name.length < 2) errors.name = 'Enter your name (at least 2 characters).';
  if (!EMAIL_RE.test(payload.email)) errors.email = 'Enter a valid email address.';
  if (!contactTopics.includes(payload.topic)) errors.topic = 'Choose a topic.';
  if (payload.message.length < 10) errors.message = 'Message must be at least 10 characters.';

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const { receipt, source } = await saveInquiry(payload);
  return NextResponse.json(
    { ok: true, receipt, message: 'Transmission received by the pit wall.' },
    { status: 200, headers: { 'X-Data-Source': source, 'Cache-Control': 'no-store' } }
  );
}
