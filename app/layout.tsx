import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "../components/GoogleAnalytics";
import CookieBanner from "../components/CookieBanner";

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
        <GoogleAnalytics GA_MEASUREMENT_ID="G-XXXXXXXXXX" />

        {children}

        <CookieBanner />
      </body>
    </html>
  );
}