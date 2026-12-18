/** Opening and closing time in minutes after midnight, or null when closed. Index 0 = Sunday. */
export type DayHours = readonly [open: number, close: number] | null;

export const openingHours: DayHours[] = [
  [540, 900], // Sunday 9am to 3pm
  null, // Monday closed
  [450, 960], // Tuesday 7:30am to 4pm
  [450, 960],
  [450, 960],
  [450, 960], // Friday
  [480, 960], // Saturday 8am to 4pm
];

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Monday first, the way the hours table is printed. */
export const weekOrder = [1, 2, 3, 4, 5, 6, 0];

/** 450 -> "7:30" (24-hour, for time buttons). */
export const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

/** 450 -> "7:30am", 960 -> "4pm". */
export function pretty(m: number) {
  const h = Math.floor(m / 60);
  const mm = m % 60;
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}${mm ? ":" + String(mm).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`;
}

export const minutesNow = (d: Date) => d.getHours() * 60 + d.getMinutes();

/** "Open now until 4pm today" / "Closed, opens tomorrow at 7:30am". */
export function openStatus(now: Date): { open: boolean; text: string } {
  const today = openingHours[now.getDay()];
  const mins = minutesNow(now);
  if (today && mins >= today[0] && mins < today[1]) return { open: true, text: `until ${pretty(today[1])} today` };
  if (today && mins < today[0]) return { open: false, text: `opens at ${pretty(today[0])} today` };
  for (let d = 1; d <= 7; d++) {
    const day = (now.getDay() + d) % 7;
    const h = openingHours[day];
    if (h) return { open: false, text: `opens ${d === 1 ? "tomorrow" : dayNames[day]} at ${pretty(h[0])}` };
  }
  return { open: false, text: "" };
}
