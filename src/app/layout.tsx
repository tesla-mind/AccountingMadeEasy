import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import SiteShell from "@/components/site-shell";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Accounting Made Simple",
  description: "Learn accounting, auditing, and taxation in clear, practical language.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${inter.variable} flex min-h-screen flex-col`}>
        <Navbar />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
