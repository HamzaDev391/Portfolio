import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const canonical = `${siteUrl}/projects/${project.slug}/`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical },
    openGraph: {
      title: `${project.name} | Muhammad Hamza`,
      description: project.summary,
      type: "article",
      url: canonical,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Muhammad Hamza — Software Developer" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Muhammad Hamza`,
      description: project.summary,
      images: ["/og-image.png"],
    },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <main className="project-detail-page"><Link className="back-link" href="/#projects"><ArrowLeft size={16} aria-hidden="true" /> Back to all projects</Link><p className="section-kicker">PROJECT CASE STUDY · {project.period}</p><div className="project-detail-title"><div><h1>{project.name}</h1><p>{project.description}</p></div><span className="project-status"><i />{project.status}</span></div><p className="project-detail-summary">{project.summary}</p><div className="detail-card"><h2>Project scope</h2><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="detail-card"><h2>Technology</h2><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>{project.repository ? <a className="button button-secondary detail-repo" href={project.repository} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> View source repository <ArrowUpRight size={15} aria-hidden="true" /></a> : <p className="private-note">{project.slug === "haazir" ? "This project’s repository is private." : "There is no public repository for this project."}</p>}<Link className="detail-home" href="/#home">Return to portfolio ↗</Link></main>;
}
