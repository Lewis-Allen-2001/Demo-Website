"use client";

import { openStatus } from "@/lib/hours";
import { useNow } from "@/lib/client-stores";

/** "Open now until 4pm today". Uses the visitor's clock (not the build's) and refreshes every minute. */
export default function OpenNow() {
  const now = useNow();
  const status = now ? openStatus(now) : null;

  return (
    <p className="today" aria-live="polite">
      {status && (
        <>
          <b>{status.open ? "Open now" : "Closed"}</b>
          {status.text}
        </>
      )}
    </p>
  );
}
