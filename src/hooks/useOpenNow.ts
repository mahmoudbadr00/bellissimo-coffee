"use client";

import { useEffect, useState } from "react";
import { hours } from "@/data/hours";
import { location } from "@/data/location";

function cairoMinutes(): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: location.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + m;
}

/** Whether the Benha branch is open right now (Africa/Cairo). Null until mounted. */
export function useOpenNow(): boolean | null {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => {
      const now = cairoMinutes();
      const start = hours.open.hour * 60 + hours.open.minute;
      const end = hours.close.hour * 60 + hours.close.minute;
      setOpen(now >= start && now < end);
    };
    check();
    const id = window.setInterval(check, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return open;
}
