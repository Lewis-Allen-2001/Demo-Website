"use client";

import { dayNames, openingHours, pretty, weekOrder } from "@/lib/hours";
import { useNow } from "@/lib/client-stores";

export default function HoursTable() {
  // Today is only known in the browser; until then no row is highlighted.
  const today = useNow()?.getDay() ?? null;

  return (
    <table className="hours">
      <caption className="sr-only">Opening hours, Monday to Sunday</caption>
      <tbody>
        {weekOrder.map((d) => {
          const h = openingHours[d];
          return (
            <tr key={d} className={d === today ? "now" : undefined}>
              <th scope="row">
                {dayNames[d]}
                {d === today && " (today)"}
              </th>
              <td>{h ? `${pretty(h[0])} to ${pretty(h[1])}` : "Closed"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
