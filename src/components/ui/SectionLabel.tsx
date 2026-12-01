import type { ReactNode } from "react"

type SectionLabelProps = {
  children: ReactNode
  compact?: boolean
}

const SectionLabel = ({ children, compact = false }: SectionLabelProps) => (
  <p className={`${compact ? "mb-2" : "mb-6"} font-mono text-sm font-semibold uppercase leading-relaxed tracking-[0.14em] text-(--section-label) sm:text-base`}>
    <span aria-hidden="true">// </span>{children}
  </p>
)

export default SectionLabel
