"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

const style =
  "flex h-11 w-11 items-center justify-center border border-white/15 text-gray-300 transition-colors hover:border-white/30 hover:text-white";

const SITES = [
  {
    name: "LinkedIn",
    href: (url: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z",
  },
  {
    name: "X",
    href: (url: string, title: string) =>
      `https://x.com/intent/post?url=${url}&text=${title}`,
    icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "Facebook",
    href: (url: string) => `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    icon: "M14 13.5h2.5l1-4H14v-2c0-1.030 0-2 2-2h1.500V2.140C17.174 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.700v2.800H7v4h3V22h4z",
  },
];

function Lines({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export default function ShareLinks({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState<"idle" | "done" | "error">("idle");
  const [canShare, setCanShare] = useState(false);

  // The phone's own share menu. Desktop browsers have one too, but it adds little there.
  useEffect(() => {
    setCanShare("share" in navigator && window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (copied === "idle") return;
    const timer = window.setTimeout(() => setCopied("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied("done");
      trackEvent("share", { method: "copy_link" });
    } catch {
      setCopied("error");
    }
  }

  async function share() {
    try {
      await navigator.share({ title, url });
      trackEvent("share", { method: "share_menu" });
    } catch {
      // Closing the share menu lands here too, so there is nothing to report.
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 font-mono text-xs text-gray-400" role="status">
        {copied === "done" ? "Link copied" : copied === "error" ? "Couldn’t copy" : "Share"}
      </span>
      {SITES.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href(encodeURIComponent(url), encodeURIComponent(title))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${name}`}
          title={`Share on ${name}`}
          onClick={() => trackEvent("share", { method: name.toLowerCase() })}
          className={style}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[1.125rem] w-[1.125rem]" fill="currentColor">
            <path d={icon} />
          </svg>
        </a>
      ))}
      <button type="button" onClick={copy} aria-label="Copy link" title="Copy link" className={style}>
        <Lines>
          {copied === "done" ? (
            <path d="m5 13 4 4L19 7" />
          ) : (
            <>
              <path d="M10 13a5 5 0 0 0 7.540.540l3-3a5 5 0 0 0-7.070-7.070l-1.720 1.710" />
              <path d="M14 11a5 5 0 0 0-7.540-.540l-3 3a5 5 0 0 0 7.070 7.070l1.710-1.710" />
            </>
          )}
        </Lines>
      </button>
      {canShare && (
        <button type="button" onClick={share} aria-label="More ways to share" className={style}>
          <Lines>
            <path d="M12 15V3m0 0L8 7m4-4 4 4M5 12v8h14v-8" />
          </Lines>
        </button>
      )}
    </div>
  );
}
