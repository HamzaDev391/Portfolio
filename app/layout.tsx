import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Muhammad Hamza | Software Developer", template: "%s | Muhammad Hamza" },
  description: "Muhammad Hamza is a Computer Science undergraduate and software developer focused on cross-platform applications, backend integration and system design.",
  openGraph: { type: "website", url: siteUrl, title: "Muhammad Hamza | Software Developer", description: "Cross-platform applications, backend integration and system design.", siteName: "Muhammad Hamza Portfolio" },
  twitter: { card: "summary", title: "Muhammad Hamza | Software Developer", description: "Cross-platform applications, backend integration and system design." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${inter.variable} ${jetBrainsMono.variable}`}>{children}</body></html>;
}
