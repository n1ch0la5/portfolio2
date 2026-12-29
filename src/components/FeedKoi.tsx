"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";

const ENDPOINT = "/api/koi";
const STORAGE_KEY = "koi-fed";
const MAX_FEEDS = 10;
// The total stays hidden until it reaches this, so a new article doesn't look unread.
const SHOW_TOTAL_FROM = 24;

function readFed(): number {
  try {
    return Math.min(MAX_FEEDS, Number(localStorage.getItem(STORAGE_KEY)) || 0);
  } catch {
    return 0;
  }
}

function saveFed(fed: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(fed));
  } catch {
    // Private browsing can block storage. The limit then lasts for this visit only.
  }
}

export default function FeedKoi() {
  const [total, setTotal] = useState<number | null>(null);
  const [fed, setFed] = useState(0);
  const [failed, setFailed] = useState(false);
  // Changes on every tap, which restarts the animation.
  const [tap, setTap] = useState(0);
  const fedRef = useRef(0);
  const unsent = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  // Taps are gathered up and sent together.
  const send = useCallback(async () => {
    window.clearTimeout(timer.current);
    const n = unsent.current;
    if (!n) return;
    unsent.current = 0;
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ n }),
        keepalive: true,
      });
      if (!res.ok) throw new Error(String(res.status));
      const { count } = await res.json();
      setTotal(count + unsent.current);
      trackEvent("feed_koi", { pellets: String(n) });
    } catch {
      fedRef.current -= n;
      saveFed(fedRef.current);
      setFed(fedRef.current);
      setTotal((t) => (t === null ? t : t - n));
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    fedRef.current = readFed();
    setFed(fedRef.current);
    fetch(ENDPOINT)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(({ count }) => setTotal((t) => t ?? count + unsent.current))
      .catch(() => {});
    window.addEventListener("pagehide", send);
    return () => {
      window.removeEventListener("pagehide", send);
      send();
    };
  }, [send]);

  function feed() {
    if (fedRef.current >= MAX_FEEDS) return;
    fedRef.current += 1;
    unsent.current += 1;
    saveFed(fedRef.current);
    setFed(fedRef.current);
    setFailed(false);
    setTotal((t) => (t === null ? t : t + 1));
    setTap((t) => t + 1);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(send, 800);
  }

  const full = fed >= MAX_FEEDS;
  const showTotal = total !== null && total >= SHOW_TOTAL_FROM;
  const totalText = showTotal ? `Fed ${total.toLocaleString("en-US")} times` : "";
  let note = totalText;
  if (failed) note = "That didn’t go through. Try again?";
  else if (full) note = `The koi are full. ${totalText || "Thanks."}`;
  else if (fed && !showTotal) note = "Thanks, they liked that";

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={feed}
        aria-disabled={full}
        className={`relative flex h-11 shrink-0 touch-manipulation select-none items-center gap-2.5 border px-4 text-base font-semibold transition-colors aria-disabled:cursor-default ${
          fed
            ? "border-blue-400/60 text-blue-400"
            : "border-white/15 text-gray-200 hover:border-white/30 hover:text-white"
        }`}
      >
        {tap > 0 && (
          <span key={tap} aria-hidden="true" className="koi-bubble font-mono text-xs">
            +{fed}
          </span>
        )}
        <svg
          key={`fish-${tap}`}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`h-6 w-6 ${tap > 0 ? "koi-gulp" : ""}`}
          fill={fed ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        >
          <path d="M2.5 12c2.2-3.7 5.3-5.5 8.7-5.5 3 0 5.3 1.9 6.8 4.2L22 7.5v9l-4-3.2c-1.5 2.3-3.8 4.2-6.8 4.2-3.4 0-6.5-1.8-8.7-5.5Z" />
          <circle cx="7.5" cy="11" r="1" fill={fed ? "#0b0c0f" : "currentColor"} stroke="none" />
        </svg>
        Feed the koi
      </button>
      <span role="status" className="font-mono text-xs text-gray-400">
        {note}
      </span>
    </div>
  );
}
