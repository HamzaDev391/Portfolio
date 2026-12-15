import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: "x1xy6bcD8_sM2CMaCPdrCtOM4ZEDZSirm3k6V-EW4kM",
  },
  title: { default: "Muhammad Hamza | Software Developer", template: "%s | Muhammad Hamza" },
  description: "Muhammad Hamza is a Computer Science undergraduate and software developer focused on cross-platform applications, backend integration and system design.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Muhammad Hamza | Software Developer",
    description: "Cross-platform applications, backend integration and system design.",
    siteName: "Muhammad Hamza Portfolio",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Muhammad Hamza — Software Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Hamza | Software Developer",
    description: "Cross-platform applications, backend integration and system design.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.variable} ${jetBrainsMono.variable}`}>{children}<Analytics /><SpeedInsights /></body></html>;
}
