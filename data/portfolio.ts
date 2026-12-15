export type ProjectStatus = "Preparing for beta" | "Released" | "In testing" | "Completed";

export type Project = {
  slug: string;
  name: string;
  description: string;
  summary: string;
  status: ProjectStatus;
  period: string;
  stack: string[];
  highlights: string[];
  repository?: string;
  repositoryLabel?: string;
  featured?: boolean;
};

export const profile = {
  name: "Muhammad Hamza",
  headline: "Software Developer | Cross-Platform Applications | System Design",
  location: "Peshawar, Pakistan",
  email: "ihamzaa19@gmail.com",
  github: "https://github.com/HamzaDev391",
  linkedin: "https://www.linkedin.com/in/muhammad-hamza-3a4960390/",
  intro:
    "Computer Science undergraduate at FAST-NUCES with Flutter internship experience and a strong foundation in software engineering, object-oriented programming, data structures, algorithms and database systems. Interested in cross-platform application development, backend integration, system design, business logic and user-centered product development.",
  availability: "Open to relocation and remote work",
};

export const skills = [
  { title: "Programming", items: ["C++", "Python", "Dart", "SQL", "JavaScript", "TypeScript", "Java", "C", "HTML", "CSS"] },
  { title: "Mobile development", items: ["Flutter", "Riverpod", "Bloc", "Responsive UI", "Navigation", "Android and iOS testing"] },
  { title: "Backend and data", items: ["Supabase", "Firebase", "Flask", "REST APIs", "Authentication", "Real-time communication", "PostgreSQL", "MySQL", "SQLite", "Drift", "Relational schema design", "Normalization", "Transactions"] },
  { title: "Engineering and security", items: ["Modular architecture", "Repository pattern", "API design", "ER modeling", "Business logic", "Design patterns", "RBAC", "Row-level security", "Authorization"] },
  { title: "Integrations and tools", items: ["Maps and geolocation", "Media handling", "Firebase Analytics", "Push notifications", "Unit and widget testing", "Git", "Docker", "Linux", "Postman", "Android Studio", "VS Code", "Figma"] },
  { title: "Deployment", items: ["Supabase Cloud", "Firebase", "Vercel", "Netlify", "GitHub Pages", "GitHub Actions"] },
];

export const projects: Project[] = [
  {
    slug: "haazir", name: "Haazir", description: "Multi-role household services marketplace", status: "Preparing for beta", period: "Independent · Started October 2026",
    summary: "A single Flutter application bringing customer, worker and administrator workflows together for household services. I lead product requirements, technical decisions, architecture, business logic, service integration and the technical direction of AI-assisted implementation.",
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Docker", "Brevo", "GitHub Actions"], featured: true,
    highlights: ["Designed the multi-role application architecture and booking lifecycle.", "Scoped worker dispatch, location-based service discovery, pricing and commission workflows.", "Included complaint resolution, OTP authentication, booking-specific messaging and private booking images.", "Set up database access policies and automated Flutter and PostgreSQL testing."],
  },
  {
    slug: "fintrack", name: "FinTrack", description: "Local-first personal finance application", status: "Released", period: "Independent · August 2026",
    summary: "A cross-platform personal finance application with persistent local storage and a repository layer. Application testing was performed and a GitHub release is available.",
    stack: ["Flutter", "Dart", "Riverpod", "Drift", "SQLite"], repository: "https://github.com/HamzaDev391/FinTrack", featured: true,
    highlights: ["Built a local-first data flow backed by SQLite persistence.", "Separated data access through a repository layer.", "Tested the application and published a GitHub release."],
  },
  {
    slug: "campusflow", name: "CampusFlow", description: "University management graphical application", status: "Completed", period: "Independent · September 2026",
    summary: "A university management portfolio project built as a Flutter graphical application with MySQL configuration.",
    stack: ["Flutter", "Dart", "MySQL"], repository: "https://github.com/HamzaDev391/campus_flow",
    highlights: ["Built a graphical Flutter application for a university management context.", "Configured the project to work with MySQL."],
  },
  {
    slug: "zu-rehbar", name: "Zu Rehbar", description: "AI-powered transportation chatbot concept", status: "In testing", period: "Two-person group project",
    summary: "An AI-powered transportation chatbot intended for the Zu Peshawar transportation ecosystem. I contribute to Flutter development. The project is being tested and was presented at Qwenathon; collaboration with Zu Peshawar is proposed.",
    stack: ["Flutter", "Python", "Firebase"],
    highlights: ["Contribute to the Flutter client in a two-person team.", "Testing the chatbot concept for transportation related questions.", "Presented the project at Qwenathon; no official partnership has been established."],
  },
  {
    slug: "university-research-portal", name: "University Research Portal", description: "Full-stack portal for student research opportunities", status: "Completed", period: "Independent assignment · October 2026",
    summary: "A full-stack application intended to connect university students with research opportunities. Application testing was performed.",
    stack: ["Flutter Web", "Python", "Flask", "MySQL", "REST APIs"], repository: "https://github.com/HamzaDev391/university-research-portal",
    highlights: ["Implemented a Flutter Web client with a Flask REST API.", "Used MySQL for application data.", "Tested the application."],
  },
  {
    slug: "cpp-expense-tracker", name: "C++ Expense Tracker", description: "Console-based expense management application", status: "Completed", period: "Second-semester OOP project",
    summary: "A console application for managing expenses, built as an object-oriented programming project with file handling.",
    stack: ["C++", "Object-oriented programming", "File handling"], repository: "https://github.com/HamzaDev391/cpp-expense-tracker",
    highlights: ["Organized expense management features using object-oriented programming.", "Used file handling for persistence in a console-based application."],
  },
];

export const experience = [
  { role: "Flutter Development Intern", organization: "CEMS", location: "Peshawar", period: "May 2026 – August 2026", details: "Completed a professional internship focused on Flutter and mobile application development." },
  { role: "Teaching Assistant — Calculus", organization: "FAST-NUCES", location: "Peshawar", period: "Third semester", details: "Conducted tutorials, graded assignments and quizzes, and provided individual academic guidance for a class of more than 50 students." },
  { role: "Teaching Assistant — Discrete Mathematics", organization: "FAST-NUCES", location: "Peshawar", period: "Fourth semester", details: "Conducted tutorials, graded assignments and quizzes, and provided individual academic guidance for 138 students." },
  { role: "Teaching Assistant — Theory of Automata", organization: "FAST-NUCES", location: "Peshawar", period: "Fifth semester", details: "Conducted tutorials, graded assignments and quizzes, and provided individual academic guidance for 76 students." },
];

export const education = {
  institution: "FAST National University of Computer and Emerging Sciences",
  campus: "Peshawar",
  degree: "Bachelor of Science in Computer Science",
  period: "2024 – Expected August 2028",
  cgpa: "3.07 / 4.00",
  coursework: ["Object-Oriented Programming", "Data Structures", "Design and Analysis of Algorithms", "Database Systems", "Operating Systems", "Computer Networks", "Artificial Intelligence", "Human-Computer Interaction", "Discrete Mathematics", "Theory of Automata"],
};

export const leadership = [
  { role: "Co-Lead — Team Get It Done", organization: "GDG on Campus FAST Peshawar", period: "August 2026 – Present", details: "Co-manages an eight-member team alongside the team lead. Supports event operations, speaker coordination, buildathons and hackathon environments involving more than 100 participants." },
  { role: "Chess Head", organization: "FAST Sports Society", period: "September 2026 – May 2027 (expected term)", details: "Manages participants, competition rules and tournament organization. Organized the FAST Sports Week Chess Tournament 2026 with 17 participants." },
];

export const achievements = [
  "Winner, FAST Sports Week Chess Tournament 2026",
  "Qwenathon participant, organized by Qwen Community Pakistan and AKTI",
  "GDG Peshawar Buildathon participant",
  "Three paid university teaching assistantships",
];

export const resumes = [
  { command: "general", title: "General Software Engineering Resume", file: "/resumes/Muhammad_Hamza_Software_Engineering_Resume.pdf" },
  { command: "mobile", title: "Cross-Platform Mobile Development and System Design Resume", file: "/resumes/Muhammad_Hamza_Mobile_Developer_Resume.pdf" },
];

export const navigation = [
  { label: "Overview", href: "#home", command: "home" },
  { label: "About", href: "#about", command: "about" },
  { label: "Skills", href: "#skills", command: "skills" },
  { label: "Projects", href: "#projects", command: "projects" },
  { label: "Experience", href: "#experience", command: "experience" },
  { label: "Education", href: "#education", command: "education" },
  { label: "Leadership", href: "#leadership", command: "leadership" },
  { label: "Achievements", href: "#achievements", command: "achievements" },
  { label: "Resume", href: "#resume", command: "resume" },
  { label: "Contact", href: "#contact", command: "contact" },
];
