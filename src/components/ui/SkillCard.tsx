import type { Skill } from "../../types/skill"
import { ArrowUpRight } from "lucide-react"

type SkillCardProps = {
  skill: Skill
}

const SkillCard = ({ skill }: SkillCardProps) => {
  const Icon = skill.icon

  return (
    <li className="min-w-0">
      <a
        href={skill.href}
        target="_blank"
        rel="noopener noreferrer"
        className="card group flex h-full min-w-0 items-center gap-3 px-3 py-3 transition-[translate,background-color,border-color,box-shadow] duration-200 ease-out hover:border-primary/35 hover:bg-primary/5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none sm:px-4 sm:py-4"
      >
        <Icon aria-hidden="true" className="h-6 w-6 shrink-0" style={{ color: skill.iconColor }} />
        <span className="min-w-0 text-sm font-semibold sm:text-base">{skill.name}</span>
        <ArrowUpRight aria-hidden="true" size={14} className="ml-auto shrink-0 text-muted opacity-40 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
        <span className="sr-only"> (official resource, opens in a new tab)</span>
      </a>
    </li>
  )
}

export default SkillCard
