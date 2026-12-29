import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const host = Host_Grotesk({ subsets: ["latin"], variable: "--font-host", display: "swap" });

export const metadata: Metadata = {
  title: "Eleven-Cube — IT, AI Automation & Digital Marketing",
  description:
    "Eleven-Cube is your full-stack IT and digital marketing partner. AI automations, custom software, web and app development, and performance marketing.",
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#010302" };

// Runs before first paint so the scroll-story layers start hidden (or stacked, for reduced motion).
const motionClass = `document.documentElement.classList.add(matchMedia('(prefers-reduced-motion: reduce)').matches?'still':'js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionClass }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
