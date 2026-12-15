import { navigation, profile, projects, resumes, skills } from "@/data/portfolio";

export type TerminalAction = { label: string; href: string; download?: boolean; target?: "_blank" };
export type TerminalResult = { text: string; href?: string; suggestions?: string[]; actions?: TerminalAction[] };

export const commands = [
  "help", "whoami", "about", "skills", "projects", ...projects.map((project) => `projects ${project.slug}`),
  "experience", "education", "leadership", "achievements", "resume", "resume general", "resume mobile",
  "contact", "socials", "github", "linkedin", "ls", "pwd", "cd", "clear", "history", "date", "home",
];

const sectionLink = (label: string) => navigation.find((item) => item.command === label)?.href;

export function completeCommand(input: string): string[] {
  const query = input.trim().toLowerCase().replace(/\s+/g, " ");
  if (!query) return commands;
  return commands.filter((command) => command.startsWith(query));
}

export function parseCommand(input: string, history: string[] = []): TerminalResult {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, " ");
  if (!normalized) return { text: "" };
  const [command, ...args] = normalized.split(" ");
  const topic = args.join(" ");
  const project = projects.find((item) => item.slug === topic);

  if (normalized === "clear") return { text: "__clear__" };
  if (normalized === "home" || normalized === "cd" || normalized === "cd ~" || normalized === "cd /") return { text: "Opening portfolio overview.", href: "/#home" };
  if (normalized === "cd projects") return { text: "Opening projects.", href: "/#projects" };
  if (normalized === "pwd") return { text: "/home/hamza/portfolio" };
  if (normalized === "ls") return { text: "about/  skills/  projects/  experience/  education/  leadership/  achievements/  resume/  contact/" };
  if (normalized === "date") return { text: new Intl.DateTimeFormat("en", { dateStyle: "full" }).format(new Date()) };
  if (normalized === "history") return { text: history.length ? history.map((item, index) => `${index + 1}  ${item}`).join("\n") : "No commands in this session yet." };
  if (normalized === "help") return {
    text: "Available: help, whoami, about, skills, projects [slug], experience, education, leadership, achievements, resume [general|mobile], contact, socials, github, linkedin, ls, pwd, cd, clear, history, date, home.",
    suggestions: ["about", "skills", "projects", "experience", "contact", "resume", "socials"],
  };
  if (normalized === "whoami") return { text: `${profile.name}\n${profile.headline}\n${profile.location}` };
  if (normalized === "about") return { text: profile.intro, href: sectionLink("about") };
  if (normalized === "skills") return { text: skills.map((group) => `${group.title}: ${group.items.join(", ")}`).join("\n"), href: sectionLink("skills") };
  if (normalized === "projects") return { text: "Selected projects:", href: sectionLink("projects"), suggestions: projects.map((item) => `projects ${item.slug}`) };
  if (command === "projects" && project) return { text: `${project.name} — ${project.description}\nStatus: ${project.status}\n${project.stack.join(" · ")}`, href: `/projects/${project.slug}/` };
  if (normalized === "experience") return { text: "Professional experience and three paid teaching assistantships.", href: sectionLink("experience") };
  if (normalized === "education") return { text: "BSc Computer Science · FAST-NUCES Peshawar · 2024–2028", href: sectionLink("education") };
  if (normalized === "leadership") return { text: "Co-Lead, Team Get It Done · Chess Head, FAST Sports Society", href: sectionLink("leadership") };
  if (normalized === "achievements") return { text: "Chess tournament winner · Qwenathon participant · GDG Peshawar Buildathon participant · Three paid TA appointments", href: sectionLink("achievements") };
  if (normalized === "resume") return { text: "Choose a resume version:", href: sectionLink("resume"), suggestions: ["resume general", "resume mobile"] };
  if (command === "resume" && (topic === "general" || topic === "mobile")) {
    const resume = resumes.find((item) => item.command === topic);
    if (resume) return {
      text: `${resume.title}. Choose an action:`,
      actions: [
        { label: `Preview ${topic} resume`, href: resume.file, target: "_blank" },
        { label: `Download ${topic} resume`, href: resume.file, download: true },
      ],
    };
  }
  if (normalized === "contact") return { text: `Email ${profile.email} · ${profile.availability}`, href: sectionLink("contact") };
  if (normalized === "socials") return { text: "Open a professional profile:", suggestions: ["github", "linkedin"] };
  if (normalized === "github") return { text: "Open GitHub profile", href: profile.github };
  if (normalized === "linkedin") return { text: "Open LinkedIn profile", href: profile.linkedin };

  const partials = completeCommand(normalized);
  return {
    text: `Command not found: ${input.trim()}. Try help to see available commands.`,
    suggestions: partials.length && partials.length < 6 ? partials : ["help", "about", "projects", "contact"],
  };
}
