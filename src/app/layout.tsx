import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { CursorGlow } from "@/components/CursorGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kavya Raval — Technical Project Management × Product × Data",
  description:
    "I turn chaos into systems that ship. Technical Project Management, Product, and Data — selected work spanning a full-stack PM CRM, e-commerce analytics, credit risk modeling, and product strategy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08090a] text-white">
        <BackgroundGrid />
        <CursorGlow />
        <Navigation />
        {children}
      </body>
    </html>
  );
}
