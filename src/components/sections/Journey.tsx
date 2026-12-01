import { motion } from "framer-motion"

import Container from "../layout/Container"
import SectionLabel from "../ui/SectionLabel"
import TimelineItem from "../ui/TimelineItem"
import { timeline } from "../../data/timeline"
import { fadeUp } from "../../utils/motion"

const Journey = () => (
  <section id="journey" className="relative overflow-hidden pt-3 pb-16 sm:pt-4 sm:pb-20 lg:pb-24">
    <div className="pointer-events-none absolute top-10 right-1/4 h-[450px] w-[450px] rounded-full glow-primary blur-[140px]" />

    <Container>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-12">
        <motion.div {...fadeUp} className="min-w-0 max-w-xl">
          <SectionLabel compact>My Journey</SectionLabel>
          <h2 className="mb-5 text-4xl font-bold leading-tight sm:text-5xl">
            From supporting systems{" "}
            <span className="heading-gradient block">to building software.</span>
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg max-md:text-[0.95rem]">
          <p>
            My path into development builds on a background in IT support and
            systems administration. Each stage has shaped how I investigate
            problems, understand users and approach new challenges.
          </p>
          <p>
            Supporting people and maintaining systems taught me to look beyond the immediate
            issue and consider reliability, usability and the wider context.
            I now bring that mindset to my software engineering studies and
            projects, turning what I learn into practical applications and
            improving them through feedback, testing and review.
          </p>
          </div>
        </motion.div>

        <ol aria-label="Career and education journey, newest first" className="min-w-0">
          {timeline.map(item => <TimelineItem key={item.id} item={item} />)}
        </ol>
      </div>
    </Container>
  </section>
)

export default Journey
