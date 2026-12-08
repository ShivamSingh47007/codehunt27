// Seeds MongoDB with CodeHunt 2027 tracks, race-weekend schedule and the
// live-telemetry counter.  Usage:  npm run seed
// Requires MONGODB_URI (read from the environment or .env.local).
// Safe to re-run: every document is upserted by its unique key.

import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import Track from '../src/models/Track.js';
import ScheduleItem from '../src/models/ScheduleItem.js';
import TelemetryStat from '../src/models/TelemetryStat.js';
import { tracks, schedule, eventInfo } from '../src/data/fallbackData.js';

// Minimal .env.local loader (no extra dependency, works on every Node >= 20).
// Real environment variables always win over the file.
const envFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '.env.local');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || line.trim().startsWith('#')) continue;
    const value = match[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[match[1]] === undefined) process.env[match[1]] = value;
  }
}

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error(
    '\n[seed] MONGODB_URI is not set.\n' +
      '       Add it to .env.local (see .env.example) and run "npm run seed" again.\n' +
      '       The website still works without a database - it uses built-in fallback data.\n'
  );
  process.exit(1);
}

async function main() {
  console.log('[seed] Connecting to MongoDB...');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  console.log(`[seed] Connected to database "${mongoose.connection.name}".`);

  for (const t of tracks) {
    await Track.updateOne({ slug: t.slug }, { $set: t }, { upsert: true });
  }
  console.log(`[seed] Tracks upserted:   ${tracks.length}`);

  for (const s of schedule) {
    const { id, ...doc } = s; // "id" is a fallback-only helper; Mongo uses _id
    await ScheduleItem.updateOne(
      { code: doc.code },
      { $set: { ...doc, startsAt: new Date(doc.startsAt), endsAt: new Date(doc.endsAt) } },
      { upsert: true }
    );
  }
  console.log(`[seed] Sessions upserted: ${schedule.length}`);

  // Only set the starting count on first insert so re-seeding never resets live clicks.
  await TelemetryStat.updateOne(
    { key: 'unstop_clicks' },
    { $setOnInsert: { key: 'unstop_clicks', count: eventInfo.unstopClicks } },
    { upsert: true }
  );
  const stat = await TelemetryStat.findOne({ key: 'unstop_clicks' }).lean();
  console.log(`[seed] Telemetry counter "unstop_clicks" = ${stat.count}`);

  console.log('[seed] Done. Lights out!');
}

main()
  .catch((error) => {
    console.error('[seed] Failed:', error?.message || error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect().catch(() => {});
  });
