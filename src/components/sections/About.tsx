import { motion } from "framer-motion"
import {
  Search,
  MessageSquare,
} from "lucide-react"

import Container from "../layout/Container"
import ProfileCodePanel from "../ui/ProfileCodePanel"

import { fadeUp } from "../../utils/motion"

const About = () => {
  return (
    <section
      id="about"
      className="
        relative
        overflow-hidden
        pt-3
        sm:pt-4
        lg:pt-4
        pb-16
        sm:pb-20
        lg:pb-24
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          top-10
          left-1/2
          -translate-x-1/2

          w-[450px]
          h-[450px]

          glow-primary

          blur-[140px]
          rounded-full

          pointer-events-none
        "
      />

      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-12">

        {/* Section Intro */}
        <motion.div
          {...fadeUp}
          className="min-w-0 max-w-2xl lg:col-start-1 lg:row-start-1"
        >

          {/* Badge */}
          <div
            className="
              inline-flex
              items-center
              gap-2

              px-4
              py-2

              rounded-full

              border border-primary/20
              bg-primary/10

              text-sm

              mb-6
            "
          >
            ✨ About Me
          </div>

          {/* Heading */}
          <h2
            className="
              font-bold
              leading-[0.95]

              text-4xl
              sm:text-5xl
              lg:text-6xl

              mb-6

              max-w-xl
            "
          >
            A thoughtful approach{" "}
            <span className="heading-gradient">
              to building software.
            </span>
          </h2>

          {/* Description */}
          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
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

          {/* Left */}
          <motion.div
            {...fadeUp}
            className="min-w-0 space-y-6 lg:col-start-1 lg:row-start-2"
          >

            <div
              className="
                grid
                sm:grid-cols-2

                gap-4
              "
            >

              <div className="card p-6">
                <Search className="w-6 h-6 mb-5 text-primary" />

                <h3 className="font-semibold text-lg mb-3">
                  Design Thinking
                </h3>

                <p className="text-muted leading-relaxed">
                  Understanding user needs, exploring ideas and testing prototypes
                  to shape useful solutions.
                </p>
              </div>

              <div className="card p-6">
                <MessageSquare className="w-6 h-6 mb-5 text-primary" />

                <h3 className="font-semibold text-lg mb-3">
                  Agile Development
                </h3>

                <p className="text-muted leading-relaxed">
                  Building in small iterations, reviewing progress and using
                  feedback to improve the next version.
                </p>
              </div>

            </div>

            <a
              href="#contact"
              className="button-primary inline-flex items-center gap-2"
            >
              Let&apos;s Connect
            </a>

          </motion.div>

          {/* Right */}
          <motion.div
            {...fadeUp}
            className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-16"
          >
            <ProfileCodePanel />
          </motion.div>

        </div>

      </Container>

    </section>
  )
}

export default About
