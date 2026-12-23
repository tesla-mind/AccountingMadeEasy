import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import SiteShell from "@/components/site-shell";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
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
    <html lang="en" className={poppins.variable}>
      <body className="flex min-h-screen flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
