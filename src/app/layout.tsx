import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ESEC Event Proposal Generator",
  description: "Form-driven generator for the Erode Sengunthar Engineering College Event Proposal document. Fill a clean form, preview the A4 pages, and download the finished PDF.",
  keywords: ["ESEC", "Event Proposal", "Document Generator", "A4 Preview", "Next.js"],
  authors: [{ name: "ESEC IQAC" }],
  icons: {
    icon: [{ url: "/college/logo-small.jpeg", type: "image/jpeg" }],
    shortcut: "/college/logo-small.jpeg",
    apple: "/college/logo-small.jpeg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
