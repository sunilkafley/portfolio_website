import { motion } from "framer-motion"
import { developmentPractices } from "../../data/skills"
import { fadeUp } from "../../utils/motion"

const DevelopmentPractices = () => (
        <div className="mt-6 border-t border-(--color-border) pt-5" aria-labelledby="engineering-practices-heading">
          <motion.div {...fadeUp} className="mb-4 max-w-3xl">
            <h3 id="engineering-practices-heading" className="mb-2 text-xl font-bold sm:text-2xl">
              Software Engineering Practices
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              Principles and workflows I’m learning and applying across academic and personal projects.
            </p>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {developmentPractices.map((group) => (
              <motion.div {...fadeUp} key={group.title} className="min-w-0 rounded-xl border border-(--color-border) bg-(--color-surface) p-4">
                <h4 className="mb-3 text-base font-semibold">{group.title}</h4>
                <p className="sr-only">
                  {group.description}
                </p>
                <ul aria-label={group.title + " practices"} className="space-y-2">
                  {group.practices.map((practice) => (
                    <li key={practice} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-(--section-label)" />
                      <span className="whitespace-nowrap">{practice}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
)

export default DevelopmentPractices
