import 'server-only';
import { connectToDatabase } from '@/lib/mongodb';
import Track from '@/models/Track';
import ScheduleItem from '@/models/ScheduleItem';
import TelemetryStat from '@/models/TelemetryStat';
import Inquiry from '@/models/Inquiry';
import {
  eventInfo,
  announcements,
  tracks as fallbackTracks,
  schedule as fallbackSchedule,
  DEFAULT_RACE_DATE,
  DEFAULT_UNSTOP_URL,
} from '@/data/fallbackData';

export const CLICK_KEY = 'unstop_clicks';

// In-memory counter used when MongoDB is unavailable, so the beacon still works.
const memory = globalThis.__codehuntMemory || (globalThis.__codehuntMemory = {
  clicks: eventInfo.unstopClicks,
  inquiries: 0,
});

const toPlain = (doc) => {
  const { _id, __v, createdAt, updatedAt, ...rest } = doc;
  return {
    ...rest,
    ...(rest.startsAt ? { startsAt: new Date(rest.startsAt).toISOString() } : {}),
    ...(rest.endsAt ? { endsAt: new Date(rest.endsAt).toISOString() } : {}),
  };
};

export function getUnstopUrl() {
  return process.env.NEXT_PUBLIC_UNSTOP_URL || DEFAULT_UNSTOP_URL;
}

export function getRaceDate() {
  return process.env.NEXT_PUBLIC_RACE_DATE || DEFAULT_RACE_DATE;
}

/** @returns {Promise<{ data: object[], source: 'database' | 'fallback' }>} */
export async function getTracks() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const docs = await Track.find({}).sort({ order: 1 }).lean();
      if (docs.length) return { data: docs.map(toPlain), source: 'database' };
    }
  } catch (error) {
    console.warn('[codehunt] getTracks fallback:', error?.message);
  }
  return { data: fallbackTracks, source: 'fallback' };
}

export async function getSchedule() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const docs = await ScheduleItem.find({}).sort({ order: 1 }).lean();
      if (docs.length) return { data: docs.map(toPlain), source: 'database' };
    }
  } catch (error) {
    console.warn('[codehunt] getSchedule fallback:', error?.message);
  }
  return { data: fallbackSchedule, source: 'fallback' };
}

export async function getClickCount() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const stat = await TelemetryStat.findOne({ key: CLICK_KEY }).lean();
      return { count: stat?.count ?? 0, source: 'database' };
    }
  } catch (error) {
    console.warn('[codehunt] getClickCount fallback:', error?.message);
  }
  return { count: memory.clicks, source: 'fallback' };
}

export async function incrementClickCount() {
  try {
    const db = await connectToDatabase();
    if (db) {
      const stat = await TelemetryStat.findOneAndUpdate(
        { key: CLICK_KEY },
        { $inc: { count: 1 } },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      ).lean();
      return { count: stat.count, source: 'database' };
    }
  } catch (error) {
    console.warn('[codehunt] incrementClickCount fallback:', error?.message);
  }
  memory.clicks += 1;
  return { count: memory.clicks, source: 'fallback' };
}

export async function getEvent() {
  const [{ count, source }, sched] = await Promise.all([getClickCount(), getSchedule()]);
  const raceDate = getRaceDate();
  const open = Date.now() < new Date(raceDate).getTime();
  return {
    data: {
      name: eventInfo.name,
      tagline: eventInfo.tagline,
      subtitle: eventInfo.subtitle,
      season: eventInfo.season,
      venue: eventInfo.venue,
      city: eventInfo.city,
      raceDate,
      registrationStatus: open ? 'open' : 'closed',
      unstopUrl: getUnstopUrl(),
      totalUnstopRedirects: count,
      trackTemp: eventInfo.trackTemp,
      sector: eventInfo.sector,
      sessions: sched.data.length,
      announcements,
    },
    source,
  };
}

function makeReceipt() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `PIT-2027-${n}`;
}

/**
 * Stores a validated inquiry. Returns the receipt code and where it was stored.
 * In fallback mode the inquiry is logged to the server console.
 */
export async function saveInquiry(payload) {
  const receipt = makeReceipt();
  try {
    const db = await connectToDatabase();
    if (db) {
      await Inquiry.create({ ...payload, receipt });
      return { receipt, source: 'database' };
    }
  } catch (error) {
    console.warn('[codehunt] saveInquiry fallback:', error?.message);
  }
  memory.inquiries += 1;
  console.log(`[codehunt] Pit-wall inquiry ${receipt} (fallback mode, not persisted):`, {
    topic: payload.topic,
    college: payload.college,
  });
  return { receipt, source: 'fallback' };
}
