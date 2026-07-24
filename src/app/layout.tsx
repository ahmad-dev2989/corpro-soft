import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorGlow } from "@/components/ui/CursorGlow";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // never hide text while the font loads
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE = "https://corprosoft.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Corpro Soft — Custom Enterprise Software Development",
    // Child pages set only their own title; the brand is appended here.
    template: "%s — Corpro Soft",
  },
  description:
    "Corpro Soft builds custom enterprise software: healthcare systems, POS, restaurant management, HR platforms, and bespoke solutions engineered for regulated, high-stakes operations.",
  keywords: [
    "custom enterprise software",
    "healthcare software development",
    "POS system development",
    "restaurant management software",
    "HR management system",
    "bespoke software development",
  ],
  authors: [{ name: "Corpro Soft" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE,
    siteName: "Corpro Soft",
    title: "Corpro Soft — Custom Enterprise Software Development",
    description:
      "Healthcare systems, POS, restaurant management, HR platforms, and bespoke enterprise software — engineered to fit your workflow.",
    // TODO: add public/og.png at 1200x630 before launch.
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Corpro Soft" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Corpro Soft — Custom Enterprise Software Development",
    description:
      "Custom enterprise software for regulated, high-stakes operations.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#06060b",
  // No maximum-scale / user-scalable=no — blocking zoom is an a11y failure.
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning on <html>: next-themes stamps data-theme
    // before hydration, which the server render can't know about.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      {/* suppressHydrationWarning: browser extensions (password managers,
          ColorZilla, Grammarly…) inject attributes onto <body> before React
          hydrates, which React reports as a mismatch. This suppresses only
          attribute noise on this one element — it does not hide mismatches
          in our own components. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* First tab stop — lets keyboard users skip the nav. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        {/* Film-grain texture over the whole site (see globals.css). */}
        <div aria-hidden className="grain" />
        <ThemeProvider>
          <SmoothScroll>
            <ScrollProgress />
            <CursorGlow />
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
