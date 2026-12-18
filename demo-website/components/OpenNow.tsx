"use client";

import { useEffect, useState } from "react";
import { openStatus } from "@/lib/hours";

/** "Open now until 4pm today". Worked out in the browser, after load, so it uses the visitor's clock, not the build's. */
export default function OpenNow() {
  const [status, setStatus] = useState<ReturnType<typeof openStatus> | null>(null);

  useEffect(() => {
    const update = () => setStatus(openStatus(new Date()));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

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
