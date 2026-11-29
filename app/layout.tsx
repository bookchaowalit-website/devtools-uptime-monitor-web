import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { socialCard } from "../lib/social-card";

// The font variable sits on <html>: the Dashboard shell tokens live on :root and read it from there.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const SOCIAL_CARD = socialCard("https://uptime-monitor.bookchaowalit.com");

export const metadata: Metadata = {
  title: "Uptime | Bookchaowalit",
  description: "Two sample endpoints with their last check and uptime over 24 hours, 7 days or 30 days. No live checks.",
  openGraph: { type: "website", url: "/", title: "Uptime | Bookchaowalit", description: "Two sample endpoints with their last check and uptime over 24 hours, 7 days or 30 days. No live checks.", ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
  metadataBase: new URL("https://uptime-monitor.bookchaowalit.com"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
