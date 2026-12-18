import { clock, minutesNow, openingHours } from "./hours";

export interface Booking {
  ref: string;
  date: string; // YYYY-MM-DD, local
  time: number; // minutes after midnight
  party: number;
  seating: Seating;
  name: string;
  accessNeeds: AccessNeed[];
  made: string;
}

/** Access needs a guest can tell us about when booking, so the right table is ready. */
export const accessNeedOptions = [
  { id: "wheelchair", label: "Wheelchair space at the table" },
  { id: "step-free", label: "Table near the entrance, no steps" },
  { id: "arms", label: "Chair with arms" },
  { id: "quiet", label: "Quiet table, away from the coffee machine" },
  { id: "dog", label: "Bringing an assistance dog" },
] as const;
export type AccessNeed = (typeof accessNeedOptions)[number]["id"];

export const seatingOptions = ["Inside", "Outside", "Any"] as const;
export type Seating = (typeof seatingOptions)[number];

export const MAX_PARTY = 8;
export const DAYS_AHEAD = 28;
const STORAGE_KEY = "proof-bookings";

/** Local calendar date as YYYY-MM-DD (never toISOString, which is UTC). */
export const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const longDate = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

/** The next DAYS_AHEAD days, starting today. */
export function upcomingDays(from: Date): Date[] {
  return Array.from({ length: DAYS_AHEAD }, (_, i) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + i));
}

/** Booking slots every 30 minutes, from 8am (or opening) until an hour before closing. */
export function slotsFor(d: Date): number[] {
  const h = openingHours[d.getDay()];
  if (!h) return [];
  const out: number[] = [];
  for (let m = Math.max(h[0], 480); m <= h[1] - 60; m += 30) out.push(m);
  return out;
}

// ---- Demo storage: bookings live in this browser only ----
export function loadBookings(): Booking[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as Booking[];
  } catch {
    return [];
  }
}
export function saveBookings(list: Booking[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable: the booking still shows on screen */
  }
}

/** Pretend some tables are already taken. Deterministic, so the same slot is always full. */
function hash(s: string) {
  let x = 2166136261;
  for (const c of s) x = Math.imul(x ^ c.charCodeAt(0), 16777619);
  return (x >>> 0) % 100;
}
export function isFull(date: string, time: number, party: number, bookings: Booking[]) {
  return hash(date + clock(time)) < (party > 4 ? 40 : 22) || bookings.some((b) => b.date === date && b.time === time);
}

/** Times still bookable on a day: not full, and (today) at least 30 minutes away. */
export function freeSlots(d: Date, party: number, bookings: Booking[], now: Date): number[] {
  const date = ymd(d);
  const isToday = date === ymd(now);
  return slotsFor(d).filter((m) => !(isToday && m <= minutesNow(now) + 30) && !isFull(date, m, party, bookings));
}

export const newRef = () => "PRF-" + Math.random().toString(36).slice(2, 6).toUpperCase();
