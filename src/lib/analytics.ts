// Google Analytics 4. The measurement ID is public by design.
const GA_ID = "G-CGTSP2HHE8";
const HOSTS = ["nicksjohnson.com", "www.nicksjohnson.com"];

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/**
 * Analytics cookies need consent in the EU and UK. Rather than show a banner,
 * nothing loads for visitors whose clock is set to a European time zone.
 */
function inEurope(): boolean {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  return (
    zone.startsWith("Europe/") ||
    [
      "Atlantic/Azores",
      "Atlantic/Canary",
      "Atlantic/Faroe",
      "Atlantic/Madeira",
      "Atlantic/Reykjavik",
      "Asia/Nicosia",
      "Asia/Famagusta",
      "Africa/Ceuta",
      "Arctic/Longyearbyen",
    ].includes(zone)
  );
}

/** Loads GA once, on the live site only, so local and preview visits don't count. */
export function startAnalytics(): void {
  if (window.gtag || !HOSTS.includes(window.location.hostname) || inEurope()) return;

  const dataLayer = (window.dataLayer = window.dataLayer ?? []);
  // gtag.js only understands a real `arguments` object, not an array.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/** Never pass personal details, such as an email address, in params. */
export function trackEvent(name: string, params: Record<string, string> = {}): void {
  window.gtag?.("event", name, params);
}
