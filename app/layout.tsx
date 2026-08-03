import type { Metadata } from "next";
import localFont from "next/font/local";
import { AuthProvider } from "../components/auth-provider";
import ToasterClient from "../components/toaster-client";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "WagerHub — Supercharge Your Gambling Stream",
  description: "Leaderboards, bonus hunts, tournaments, raffles, and viewer rewards — all in one platform built for gambling streamers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <AuthProvider>{children}</AuthProvider>
        <ToasterClient />
      </body>
    </html>
  );
}
