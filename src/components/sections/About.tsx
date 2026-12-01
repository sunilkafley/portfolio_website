import { motion } from "framer-motion"

import Container from "../layout/Container"
import SectionLabel from "../ui/SectionLabel"
import ProfileCodePanel from "../ui/ProfileCodePanel"
import EngineeringPhilosophy from "../ui/EngineeringPhilosophy"
import DevelopmentPractices from "../ui/DevelopmentPractices"
import { fadeUp } from "../../utils/motion"

const About = () => (
  <section id="about" className="relative overflow-hidden pt-3 pb-12 sm:pt-4 sm:pb-16 lg:pb-16">
    <div className="pointer-events-none absolute top-10 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full glow-primary blur-[140px]" />

    <Container>
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
        <motion.div {...fadeUp} className="min-w-0">
          <SectionLabel compact>About Me</SectionLabel>
          <h2 className="mb-4 max-w-xl text-4xl font-bold leading-tight sm:text-5xl lg:text-[2.5rem] xl:text-5xl">
            Thoughtful engineering.{" "}
            <span className="heading-gradient block">Practical software.</span>
          </h2>

          <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg max-md:text-[0.95rem]">
            <p>
              I’m a software engineering student and aspiring full-stack developer
              who enjoys building practical web and mobile applications. I use
              design thinking to understand user needs and an Agile approach to
              improve solutions through feedback. I focus on readable,
              maintainable code and applying software engineering practices
              throughout my projects.
            </p>
            <p>
              AI-assisted development is becoming part of how I work. I use it to
              explore approaches, investigate issues and refine implementations,
              while reviewing the changes and checking the resulting behaviour.
              I’m interested in developing workflows that improve both delivery
              and software quality.
            </p>
          </div>

        </motion.div>

        <motion.div {...fadeUp} className="min-w-0 lg:mt-8">
          <ProfileCodePanel />
        </motion.div>
      </div>
      <EngineeringPhilosophy />
      <DevelopmentPractices />
    </Container>
  </section>
)

export default About
