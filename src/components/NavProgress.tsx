"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const FAILSAFE_MS = 30_000; // never leave the screen locked if a navigation silently fails

/** Admin pages (except login) get a blocking overlay while the next page loads. */
const isAdminPath = (p: string) => p.startsWith("/admin") && p !== "/admin/login";

/**
 * Top progress bar shown while navigating between pages.
 * On admin pages it also shows a centered spinner over the whole screen and blocks
 * clicks and keyboard input until the next page has rendered.
 */
export default function NavProgress() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const [blocking, setBlocking] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failSafe = useRef<ReturnType<typeof setTimeout> | null>(null);
  const running = useRef(false);

  const stopTimers = () => {
    if (timer.current) clearInterval(timer.current);
    if (failSafe.current) clearTimeout(failSafe.current);
    timer.current = failSafe.current = null;
  };

  const done = useCallback(() => {
    if (!running.current) return;
    running.current = false;
    stopTimers();
    setBlocking(false);
    setProgress(100);
    hideTimer.current = setTimeout(() => { setVisible(false); setProgress(0); }, 250);
  }, []);

  const start = useCallback((block: boolean) => {
    if (running.current) return;
    running.current = true;
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setVisible(true);
    setBlocking(block);
    setProgress(8);
    // Slows down as it nears 90% so it never looks finished before the page is.
    timer.current = setInterval(() => setProgress((p) => p + (90 - p) * 0.08), 200);
    failSafe.current = setTimeout(done, FAILSAFE_MS);
  }, [done]);

  // The URL changed: the new page has rendered.
  useEffect(() => { done(); }, [pathname, search, done]);

  useEffect(() => {
    // Next's <Link> calls preventDefault() on every client-side navigation, so defaultPrevented
    // cannot be used to skip clicks. The listener runs in the capture phase, before React handlers.
    function onClick(e: MouseEvent) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      let url: URL;
      try { url = new URL(a.href, window.location.href); } catch { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return; // same page or hash only
      start(isAdminPath(window.location.pathname));
    }
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      stopTimers();
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [start]);

  // While blocked, keyboard activation (Enter, Space, Tab) must not trigger anything either.
  useEffect(() => {
    if (!blocking) return;
    (document.activeElement as HTMLElement | null)?.blur?.();
    const onKey = (e: KeyboardEvent) => { e.preventDefault(); e.stopPropagation(); };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [blocking]);

  return (
    <>
      <div className="nav-progress" role="progressbar" aria-hidden={!visible} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} data-visible={visible}>
        <div className="nav-progress-bar" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      {blocking && (
        <div className="nav-overlay" role="status" aria-live="polite">
          <div className="nav-overlay-box">
            <span className="nav-spinner" aria-hidden="true" />
            <span>Đang tải...</span>
          </div>
        </div>
      )}
    </>
  );
}
