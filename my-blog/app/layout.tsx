import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Earl's Dev Blog",
  description: "Learning Next.js properly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* 🔥 Navigation */}
        <nav style={{ padding: "20px", borderBottom: "1px solid #ccc" }}>
          <Link href="/">Home</Link> |{" "}
          <Link href="/blog">Blog</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}
