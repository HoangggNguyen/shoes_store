"use client";

import { useEffect, useState } from "react";

export interface Counters { newOrders: number; unviewed: number }

/** Polls the order counters every 30s (paused while the tab is hidden). */
export function useAdminCounters(intervalMs = 30_000): Counters {
  const [c, setC] = useState<Counters>({ newOrders: 0, unviewed: 0 });
  useEffect(() => {
    let alive = true;
    const load = () => {
      if (document.hidden) return;
      fetch("/api/admin/orders/counters").then((r) => (r.ok ? r.json() : null)).then((d) => { if (alive && d) setC(d); }).catch(() => {});
    };
    load();
    const t = setInterval(load, intervalMs);
    document.addEventListener("visibilitychange", load);
    return () => { alive = false; clearInterval(t); document.removeEventListener("visibilitychange", load); };
  }, [intervalMs]);
  return c;
}
