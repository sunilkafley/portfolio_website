import type { SkillCategory } from "../types/skill"
import { FigmaBrandIcon, PythonBrandIcon } from "../components/ui/SkillBrandIcons"

import {
  FaReact,
  FaGitAlt,
  FaGithub,
  FaAws,
} from "react-icons/fa"
import { VscAzure } from "react-icons/vsc"

import {
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiDjango,
  SiPostgresql,
  SiSqlite,
  SiVercel,
} from "react-icons/si"

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Building responsive interfaces and interactive maps.",
    evidence: {
      label: "See Fruit Finder Christchurch",
      href: "https://sunilkafley.github.io/BCDE213-Interactive-Media-Development/",
    },
    skills: [
      { name: "React", icon: FaReact, iconColor: "#61DAFB", href: "https://react.dev/" },
      { name: "TypeScript", icon: SiTypescript, iconColor: "#3178C6", href: "https://www.typescriptlang.org/" },
      { name: "JavaScript", icon: SiJavascript, iconColor: "#F7DF1E", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
      { name: "Tailwind CSS", icon: SiTailwindcss, iconColor: "#06B6D4", href: "https://tailwindcss.com/" },
    ],
  },

  {
    title: "Backend & Databases",
    description: "Working with authentication, data models and application logic.",
    evidence: {
      label: "Explore the vehicle rental source",
      href: "https://github.com/sunilkafley/vehiclerentalmanagement",
    },
    skills: [
      { name: "Python", icon: PythonBrandIcon, iconColor: "#3776AB", href: "https://www.python.org/" },
      { name: "Django", icon: SiDjango, iconColor: "var(--skill-django)", href: "https://www.djangoproject.com/" },
      { name: "SQLite", icon: SiSqlite, iconColor: "var(--skill-sqlite)", href: "https://www.sqlite.org/" },
      { name: "PostgreSQL", icon: SiPostgresql, iconColor: "var(--skill-postgresql)", href: "https://www.postgresql.org/" },
    ],
  },

  {
    title: "Cloud Computing",
    description: "Exploring cloud services, hosting and application deployment.",
    skills: [
      { name: "AWS", icon: FaAws, iconColor: "#FF9900", href: "https://aws.amazon.com/" },
      { name: "Microsoft Azure", icon: VscAzure, iconColor: "#0078D4", href: "https://azure.microsoft.com/" },
    ],
  },
  {
    title: "Version Control",
    description: "Tracking changes and organising project code.",
    skills: [
      { name: "Git", icon: FaGitAlt, iconColor: "#F05032", href: "https://git-scm.com/" },
      { name: "GitHub", icon: FaGithub, iconColor: "var(--social-github)", href: "https://github.com/" },
    ],
  },
  {
    title: "Design & Deployment",
    description: "Tools for exploring interface designs and publishing web projects.",
    skills: [
      { name: "Vercel", icon: SiVercel, iconColor: "var(--social-github)", href: "https://vercel.com/" },
      { name: "Figma", icon: FigmaBrandIcon, iconColor: "#A259FF", href: "https://www.figma.com/" },
    ],
  },
]

export const developmentPractices = [
  {
    title: "Process",
    description: "Understanding needs and organising work in manageable steps.",
    practices: ["Design thinking", "Agile development", "Scrum", "Kanban", "User research", "Iterative delivery"],
  },
  {
    title: "Code Quality",
    description: "Keeping code readable, focused and easier to maintain.",
    practices: ["SOLID principles", "DRY", "Separation of concerns", "Readable code", "Coding standards", "Refactoring"],
  },
  {
    title: "Architecture",
    description: "Separating responsibilities to make applications easier to extend.",
    practices: ["MVC", "Layered architecture", "Repository pattern", "Dependency injection", "Interface contracts", "RESTful APIs"],
  },
  {
    title: "Testing & Delivery",
    description: "Checking behaviour and delivering changes with confidence.",
    practices: ["Unit testing", "TDD", "BDD", "Git", "Code reviews", "CI/CD"],
  },
  {
    title: "Agentic Engineering",
    description: "Exploring AI workflows grounded in relevant context, tool use and human review.",
    practices: ["RAG Systems", "Prompt Engineering", "Context Engineering", "Agent Workflows", "AI-assisted Development", "Human Review"],
  },
]
