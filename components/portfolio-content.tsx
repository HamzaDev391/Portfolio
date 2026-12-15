import Link from "next/link";
import { achievements, education, experience, leadership, profile, projects, resumes, skills } from "@/data/portfolio";
import { MotionCard } from "@/components/motion-card";
import { ResumeItem } from "@/components/resume-item";
import { Terminal } from "@/components/terminal";

export function PortfolioContent() {
  return <>
    <section id="home" className="hero section-anchor">
      <div className="eyebrow"><span className="status-dot" /><span>{profile.headline}</span><span className="eyebrow-separator">/</span> Peshawar, Pakistan</div>
      <h1>Building useful software,<br /><span>one thoughtful detail at a time.</span></h1>
      <p className="hero-copy">I’m Muhammad Hamza, a Computer Science undergraduate focused on cross-platform applications, backend integration and system design.</p>
      <div className="hero-actions"><Link className="button button-primary" href="#projects">Explore projects <span aria-hidden="true">↓</span></Link><a className="button button-secondary" href={`mailto:${profile.email}`}>Get in touch <span aria-hidden="true">↗</span></a></div>
      <div className="hero-meta"><span>FAST-NUCES · CS ’28</span><span>Based in Peshawar</span><span>Open to remote & relocation</span></div>
    </section>

    <Terminal />

    <section id="about" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">01</span><div><p className="section-kicker">A LITTLE CONTEXT</p><h2>About me</h2></div></div>
      <div className="about-grid"><div className="about-copy"><p>{profile.intro}</p><p>I’m especially interested in the decisions behind dependable applications: clear boundaries, thoughtful data models, useful interfaces and reliable integrations. I enjoy taking a product idea and working through the engineering choices that make it usable.</p></div><div className="fact-panel"><div><span>STUDYING</span><strong>Computer Science</strong></div><div><span>FOCUS</span><strong>Cross-platform apps</strong></div><div><span>LOCATION</span><strong>Peshawar, Pakistan</strong></div></div></div>
    </section>

    <section id="skills" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">02</span><div><p className="section-kicker">TOOLS & PRACTICE</p><h2>Technical skills</h2></div></div>
      <div className="skills-grid">{skills.map((group) => <article className="skill-card" key={group.title}><h3>{group.title}</h3><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
    </section>

    <section id="projects" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">03</span><div><p className="section-kicker">SELECTED WORK</p><h2>Projects</h2></div><span className="heading-note">{projects.length} projects</span></div>
      <div className="projects-grid">{projects.map((project, index) => <MotionCard className={`project-card ${project.featured ? "project-featured" : ""}`} key={project.slug}>
        <div className="project-card-top"><span className="project-number">0{index + 1} / PROJECT</span><span className={`project-status status-${project.status.toLowerCase().replaceAll(" ", "-")}`}><i />{project.status}</span></div>
        <h3><Link href={`/projects/${project.slug}/`}>{project.name}<span aria-hidden="true"> ↗</span></Link></h3><p className="project-description">{project.description}</p><p className="project-summary">{project.summary}</p>
        <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        <div className="project-card-footer"><Link href={`/projects/${project.slug}/`}>Read case study <span aria-hidden="true">→</span></Link>{project.repository ? <a href={project.repository} target="_blank" rel="noreferrer">Source code <span aria-hidden="true">↗</span></a> : <span className="private-label">{project.slug === "haazir" ? "Private repository" : "No public repository"}</span>}</div>
      </MotionCard>)}</div>
    </section>

    <section id="experience" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">04</span><div><p className="section-kicker">WORK & TEACHING</p><h2>Experience</h2></div></div>
      <div className="timeline">{experience.map((item) => <article className="timeline-item" key={item.role}><span className="timeline-marker" /><div className="timeline-main"><div className="timeline-title"><div><h3>{item.role}</h3><p>{item.organization} · {item.location}</p></div><span>{item.period}</span></div><p className="timeline-detail">{item.details}</p></div></article>)}</div>
      <p className="aggregate-note">Teaching assistantships supported more than 260 student enrollments in total.</p>
    </section>

    <section id="education" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">05</span><div><p className="section-kicker">ACADEMIC BACKGROUND</p><h2>Education</h2></div></div>
      <article className="education-card"><div className="education-top"><div><p className="section-kicker">{education.campus}</p><h3>{education.institution}</h3><p>{education.degree}</p></div><span className="cgpa">CGPA <strong>{education.cgpa}</strong></span></div><div className="education-bottom"><span>{education.period}</span><div><span className="course-label">COURSEWORK</span><p>{education.coursework.join(" · ")}</p></div></div></article>
    </section>

    <section id="leadership" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">06</span><div><p className="section-kicker">COMMUNITY & RESPONSIBILITY</p><h2>Leadership</h2></div></div>
      <div className="leadership-grid">{leadership.map((item) => <article className="leadership-card" key={item.role}><span className="section-kicker">{item.period}</span><h3>{item.role}</h3><p className="lead-org">{item.organization}</p><p>{item.details}</p></article>)}</div>
    </section>

    <section id="achievements" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">07</span><div><p className="section-kicker">MILESTONES</p><h2>Achievements</h2></div></div>
      <ul className="achievement-list">{achievements.map((achievement) => <li key={achievement}><span aria-hidden="true">✳</span>{achievement}</li>)}</ul>
    </section>

    <section id="resume" className="content-section section-anchor">
      <div className="section-heading"><span className="section-index">08</span><div><p className="section-kicker">TAKE A COPY</p><h2>Resume</h2></div></div>
      <div className="resume-list">{resumes.map((resume) => <ResumeItem key={resume.file} title={resume.title} file={resume.file} />)}</div>
    </section>

    <section id="contact" className="contact-panel section-anchor"><div><p className="section-kicker">NEXT STEP</p><h2>Let’s build something useful.</h2><p>I’m open to remote roles, relocation and conversations about software development opportunities.</p></div><a className="button button-primary" href={`mailto:${profile.email}`}>Email Muhammad <span aria-hidden="true">↗</span></a></section>
    <footer className="footer"><span>© {new Date().getFullYear()} Muhammad Hamza</span><span>Designed and built with care <b>·</b> Peshawar, Pakistan</span><Link href="#home">Back to top ↑</Link></footer>
  </>;
}
