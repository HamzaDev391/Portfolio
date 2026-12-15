import type { Metadata } from "next";
import { PortfolioShell } from "@/components/portfolio-shell";
import { PortfolioContent } from "@/components/portfolio-content";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    email: profile.email,
    image: `${siteUrl}/og-image.png`,
    address: { "@type": "PostalAddress", addressLocality: "Peshawar", addressCountry: "PK" },
    url: siteUrl,
    sameAs: [profile.github, profile.linkedin],
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} /><PortfolioShell><PortfolioContent /></PortfolioShell></>;
}
