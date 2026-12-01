import { motion, useReducedMotion } from "framer-motion"
import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"
import type { TimelineItem as TimelineItemType } from "../../types/timeline"

const TimelineItem = ({ item }: { item: TimelineItemType }) => {
  const reducedMotion = useReducedMotion()

  return (
    <motion.li
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative pb-4 pl-7 last:pb-0 sm:pl-8"
    >
      <span aria-hidden="true" className="absolute top-6 left-[5px] h-full w-px bg-(--color-border) group-last:hidden" />
      <span aria-hidden="true" className={`absolute top-5 -left-0.5 flex size-4 items-center justify-center rounded-full border-2 bg-(--color-background) transition-[border-color,box-shadow] duration-200 motion-reduce:transition-none ${item.current ? "border-(--availability-dot) group-hover:ring-4 group-hover:ring-(--availability-dot)/15 group-focus-within:ring-4 group-focus-within:ring-(--availability-dot)/15" : "border-primary/50 group-hover:border-primary group-hover:ring-4 group-hover:ring-primary/10 group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10"}`}>
        <span className={`size-2 rounded-full transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none ${item.current ? "bg-(--availability-dot) opacity-100" : "bg-primary/60 opacity-0"}`} />
      </span>

      <div className="grid items-start gap-2 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-3">
        <p className={`whitespace-nowrap font-mono text-base font-semibold leading-relaxed sm:pt-4 ${item.current ? "text-(--section-label)" : "text-muted"}`}>
          {item.year}
        </p>

        <div className={`min-w-0 rounded-xl border p-4 transition-[background-color,border-color,box-shadow,translate] duration-200 ease-out motion-reduce:transition-none ${item.current ? "border-(--availability-border) bg-(--availability-bg) group-hover:border-(--availability-dot) group-hover:bg-(--availability-dot)/15 group-focus-within:border-(--availability-dot) group-focus-within:bg-(--availability-dot)/15" : "border-(--color-border) bg-(--color-surface) group-hover:-translate-y-0.5 group-hover:border-primary/50 group-hover:bg-primary/8 group-hover:shadow-[0_6px_18px_-12px_rgba(0,122,204,0.35)] group-focus-within:border-primary/50 group-focus-within:bg-primary/8 motion-reduce:group-hover:translate-y-0"}`}>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold leading-snug sm:text-lg">{item.title}</h3>
            {item.current && <span className="rounded-md border border-(--availability-border) px-2 py-1 text-[11px] font-semibold text-(--availability-text)">Current</span>}
          </div>
          <p className="text-sm leading-relaxed text-muted">{item.description}</p>
          {item.detail && <p className="mt-2 text-sm font-semibold text-primary">{item.detail}</p>}
          {item.link && (
            <Link to={item.link.href} className="mt-3 inline-flex min-h-8 items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              {item.link.label}
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          )}
        </div>
      </div>
    </motion.li>
  )
}

export default TimelineItem
