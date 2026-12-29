import type { Metadata } from "next";
import localFont from "next/font/local";
import Analytics from "@/components/Analytics";
import "./globals.css";

// The Latin subsets from Google Fonts, kept here so builds don't depend on Google.
const bricolage = localFont({
  src: "../fonts/BricolageGrotesque.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
});

const plexSans = localFont({
  src: "../fonts/IBMPlexSans.woff2",
  weight: "400 700",
  variable: "--font-plex-sans",
});

const plexMono = localFont({
  src: [
    { path: "../fonts/IBMPlexMono-400.woff2", weight: "400" },
    { path: "../fonts/IBMPlexMono-500.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nicksjohnson.com"),
  title: "Nick Johnson | Full-Stack Engineer",
  description:
    "Full-stack engineer with over 10 years building web applications in Laravel, Vue, React, and Next.js. Open to full-time and contract work.",
  keywords: [
    "Full-Stack Engineer",
    "Laravel",
    "Vue.js",
    "React",
    "TypeScript",
    "Next.js",
    "Web Developer",
    "Nick Johnson",
  ],
  openGraph: {
    title: "Nick Johnson | Full-Stack Engineer",
    description:
      "Full-stack engineer with over 10 years building web applications in Laravel, Vue, React, and Next.js.",
    url: "https://nicksjohnson.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
