import { useId, useState } from "react"
import { Compass } from "lucide-react"

const principles = [
  {
    title: "Pragmatic Architecture",
    description: <>I favour focused stacks with <strong>React, TypeScript, Django or PHP</strong>, clear responsibilities and maintainable code. I introduce complexity when the problem calls for it, keeping solutions practical and easy to extend.</>,
    detail: "Focused · Maintainable",
  },
  {
    title: "Data-First Backend",
    description: <>I start with <strong>clear relational data models and predictable APIs</strong>, validating inputs and protecting access before polishing the interface. Agora Marketplace applies this through repositories, services and role-based workflows.</>,
    detail: "Relational Data · APIs",
  },
  {
    title: "Design-to-Code Ownership",
    description: <>I translate <strong>Figma wireframes into responsive React and Tailwind CSS interfaces</strong>, considering accessibility, mobile layouts and consistent styles. I refine the result through feedback and review.</>,
    detail: "Figma → React & Tailwind",
  },
]

const EngineeringPhilosophy = () => {
  const id = useId()
  const [active, setActive] = useState(0)

  return (
    <div className="mt-6 rounded-2xl border border-(--color-border) bg-(--color-surface)/50 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase leading-relaxed tracking-[0.1em] sm:text-sm">
          <Compass aria-hidden="true" size={17} className="shrink-0 text-(--section-label)" />
          How I Build <span className="text-muted">// Engineering Philosophy</span>
        </h3>

        <div role="tablist" aria-label="Engineering philosophy" className="flex flex-wrap gap-2">
          {principles.map((principle, index) => (
            <button
              key={principle.title}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel`}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={event => {
                let next: number
                if (event.key === "ArrowRight") next = (index + 1) % principles.length
                else if (event.key === "ArrowLeft") next = (index + principles.length - 1) % principles.length
                else if (event.key === "Home") next = 0
                else if (event.key === "End") next = principles.length - 1
                else return
                event.preventDefault()
                setActive(next)
                document.getElementById(`${id}-tab-${next}`)?.focus()
              }}
              className={`min-h-11 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-sm ${active === index ? "border-[#59b788] bg-[#59b788] text-[#0f172a]" : "border-(--color-border) bg-(--color-surface) text-muted hover:border-(--section-label) hover:text-(--color-text)"}`}
            >
              {principle.title}
            </button>
          ))}
        </div>
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
        className="flex flex-col justify-between gap-3 rounded-xl border border-(--color-border) bg-(--color-surface) px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:min-h-20 lg:flex-row lg:items-center lg:gap-6"
      >
        <p className="max-w-4xl text-sm leading-relaxed text-muted sm:text-base [&_strong]:font-semibold [&_strong]:text-(--color-text)">
          {principles[active].description}
        </p>
        <span className="w-fit shrink-0 rounded-lg border border-(--availability-border) bg-(--availability-bg) px-3 py-2 font-mono text-[11px] text-(--availability-text) sm:text-xs">
          {principles[active].detail}
        </span>
      </div>
    </div>
  )
}

export default EngineeringPhilosophy
