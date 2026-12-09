import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PERSONAL_INFO } from "@/data/portfolioData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://srinivasa-portfolio.vercel.app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kumbha Srinivasa Rao | Software Developer Portfolio",
    template: "%s | Kumbha Srinivasa Rao",
  },
  description:
    "Portfolio of Kumbha Srinivasa Rao — Computer Science Engineering student working across full-stack web development, Android applications, and machine learning.",
  keywords: [
    "Kumbha Srinivasa Rao",
    "Srinivasa Rao",
    "Software Developer Portfolio",
    "Full-Stack Web Developer",
    "Android Developer Kotlin",
    "Machine Learning Engineering",
    "Next.js Portfolio",
    "Computer Science Engineer India",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.github }],
  creator: PERSONAL_INFO.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Kumbha Srinivasa Rao | Software Developer",
    description: PERSONAL_INFO.description,
    siteName: "Kumbha Srinivasa Rao Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kumbha Srinivasa Rao | Software Developer",
    description: PERSONAL_INFO.description,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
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
    <html lang="en" className="dark scroll-smooth scroll-pt-24">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0b0f17] text-[#f3f1ec] min-h-screen flex flex-col selection:bg-sky-500/20 selection:text-sky-200`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-slate-100 focus:text-slate-900 focus:text-sm focus:font-medium focus:ring-2 focus:ring-sky-400"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
