import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getPortfolioContent } from "@/data";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

const content = getPortfolioContent("es");

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    locale: "es_CO",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geist.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)] font-sans tabular-nums selection:bg-[var(--accent-soft)] selection:text-[var(--accent-strong)]">
        {children}
      </body>
    </html>
  );
}
