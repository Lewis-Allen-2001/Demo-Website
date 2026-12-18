"use client";

import { useEffect, useState } from "react";
import { dayNames, openingHours, pretty, weekOrder } from "@/lib/hours";

export default function HoursTable() {
  // Today is only known in the browser; until then no row is highlighted.
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(new Date().getDay()), []);

  return (
    <table className="hours">
      <tbody>
        {weekOrder.map((d) => {
          const h = openingHours[d];
          return (
            <tr key={d} className={d === today ? "now" : undefined}>
              <td>
                {dayNames[d]}
                {d === today && " (today)"}
              </td>
              <td>{h ? `${pretty(h[0])} to ${pretty(h[1])}` : "Closed"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
