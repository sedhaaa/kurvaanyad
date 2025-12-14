import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "../components/GoogleAnalytics";
import CookieBanner from "../components/CookieBanner";
import { Suspense } from "react"; // <--- 1. FONTOS: Ez hiányzott!

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Access To Paris - Priority Tickets",
  description: "Skip the line tickets for Louvre, Eiffel Tower and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // HOZZÁADTAM: min-h-screen bg-white (hogy biztosan fehér legyen az alap)
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white`}
      >
        {/* 2. FONTOS: Suspense a GoogleAnalytics köré */}
        <Suspense fallback={null}>
          <GoogleAnalytics GA_MEASUREMENT_ID="G-XXXXXXXXXX" />
        </Suspense>

        {children}

        {/* 3. FONTOS: Suspense a CookieBanner köré (Valószínűleg ez okozta a hibát) */}
        <Suspense fallback={null}>
          <CookieBanner />
        </Suspense>
      </body>
    </html>
  );
}