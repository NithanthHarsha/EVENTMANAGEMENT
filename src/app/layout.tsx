import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "HERITAGE | Premium Luxury Event Management Agency Kerala",
  description:
    "Heritage is an ultra-premium event management agency specializing in bespoke royal weddings, corporate galas, and luxury private gatherings in Cochin, Kovalam, and across Kerala.",
  keywords: [
    "Luxury Event Management",
    "Kerala Royal Weddings",
    "Premium Catering",
    "Stage Decoration Cochin",
    "Corporate Events Kerala",
    "Bespoke Catering Kerala",
    "Heritage Weddings",
  ],
  authors: [{ name: "HERITAGE Concierge" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased light"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-[#FCFAF6] text-[#1C1917] font-sans selection:bg-gold/30 selection:text-[#1C1917]">
        {/* Ambient Top Shadow Glow */}
        <div className="absolute top-0 left-1/4 w-1/2 h-[400px] bg-navy-glow/20 blur-[150px] pointer-events-none"></div>

        {/* Global Transparent Navbar */}
        <Navbar />

        {/* Dynamic page content */}
        <main className="flex-grow pt-24">{children}</main>

        {/* Persistent Floating Quick Actions (WhatsApp, Dial) */}
        <FloatingActions />

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
