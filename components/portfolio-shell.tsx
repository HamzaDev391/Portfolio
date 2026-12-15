"use client";

import { useState } from "react";
import Link from "next/link";
import { navigation, profile } from "@/data/portfolio";

const sidebarIcons = ["⌂", "◉", "⌘", "▣", "◷", "▤", "♙", "✳", "⇩", "↗"];

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return <>
    <header className="topbar">
      <Link className="brand" href="/#home" aria-label="mh. Muhammad Hamza, home"><span className="brand-mark" aria-hidden="true">mh<span>.</span></span><span>Muhammad Hamza</span></Link>
      <div className="top-links"><a href={`mailto:${profile.email}`}>Email</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><Link className="resume-top" href="/#resume">Resume <span aria-hidden="true">↗</span></Link></div>
      <button className="mobile-menu-toggle" type="button" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((open) => !open)}>{mobileOpen ? "Close" : "Menu"}</button>
    </header>
    {mobileOpen && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{navigation.map(({ label, href }) => <Link key={href} href={`/${href}`} onClick={() => setMobileOpen(false)}>{label}</Link>)}</nav>}
    <div className="workspace">
      <aside className="sidebar" aria-label="Portfolio navigation">
        <div className="sidebar-heading">WORKSPACE <span>●</span></div><div className="nav-group-label">PORTFOLIO</div>
        <nav>{navigation.map(({ label, href }, index) => <Link className="side-link" href={`/${href}`} key={href}><span className="side-icon">{sidebarIcons[index]}</span>{label}</Link>)}</nav>
        <div className="sidebar-bottom"><span className="status-dot" /> Available for opportunities</div>
      </aside>
      <main id="main-content" className="main-content">{children}</main>
    </div>
    <div className="statusbar"><span><i className="status-dot" /> All systems normal</span><span>UTF-8</span><span>Ln 1, Col 1</span><span>Portfolio v1.0</span></div>
  </>;
}
