import type { TimelineItem } from "../types/timeline"

export const timeline: TimelineItem[] = [
  {
    id: 4,
    year: "Today",
    title: "Building practical software",
    description:
      "Applying software engineering through Project Blue Spark, Agora Marketplace and Fruit Finder Christchurch, with a focus on useful interfaces and maintainable systems.",
    current: true,
    link: { href: "/projects", label: "Explore my projects" },
  },
  {
    id: 3,
    year: "2025–Present",
    title: "Software Development at Ara",
    description:
      "Studying a Bachelor of Information and Communication Technology, specialising in Software Development, at Ara Institute of Canterbury.",
    detail: "Graduating 2027",
  },
  {
    id: 2,
    year: "2020–2021",
    title: "Systems Administration at Aspire2",
    description:
      "Completed a New Zealand Diploma in Systems Administration (Level 6) at Aspire2 International Business & Technology, strengthening my technical foundations.",
  },
  {
    id: 1,
    year: "2013–2019",
    title: "IT Administrator",
    description:
      "Supported Windows systems, managed user accounts and helped people resolve technical issues at S V Associates Pvt Ltd.",
  },
]
