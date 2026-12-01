import { useEffect, useState } from "react"
import type { FormEvent } from "react"
import { motion } from "framer-motion"
import { BriefcaseBusiness, Check, Clock3, Copy, MapPin, Send } from "lucide-react"

import Container from "../layout/Container"
import SectionLabel from "../ui/SectionLabel"
import { socialLinks } from "../../constants/socialLinks"
import { fadeUp } from "../../utils/motion"

const emailHref = socialLinks.find(link => link.name === "Email")!.href
const emailAddress = emailHref.replace("mailto:", "")
const topics = ["Internship / Graduate Role", "Junior Developer Role", "Project Collaboration", "General Enquiry"]
const fieldClass = "mt-2 w-full rounded-xl border border-(--editor-border) bg-(--editor-active-bg) px-4 py-3 text-base font-normal text-(--editor-text) placeholder:text-(--editor-muted)/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--editor-accent)"

const Contact = () => {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle")
  const [draftPrepared, setDraftPrepared] = useState(false)

  useEffect(() => {
    if (copyState === "idle") return
    const timeout = window.setTimeout(() => setCopyState("idle"), 3000)
    return () => window.clearTimeout(timeout)
  }, [copyState])

  const copyEmail = async () => {
    setCopyState("idle")
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopyState("copied")
    } catch {
      setCopyState("error")
    }
  }

  const prepareEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const topic = String(data.get("topic") ?? topics[0])
    const message = String(data.get("message") ?? "").trim()
    if (!name || !message) {
      const field = form.elements.namedItem(!name ? "name" : "message") as HTMLInputElement | HTMLTextAreaElement
      field.setCustomValidity(!name ? "Please enter your name." : "Please enter a message.")
      field.reportValidity()
      return
    }
    const subject = `${topic} — ${name}`
    const body = `Hi Sunil,\n\n${message}\n\nFrom: ${name}\nReply email: ${email}`
    window.location.href = `${emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDraftPrepared(true)
  }

  return (
    <section id="contact" className="pt-3 pb-16 sm:pt-4 sm:pb-20 lg:pb-24">
      <Container>
        <SectionLabel compact>Get In Touch</SectionLabel>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:items-stretch lg:gap-12">
          <motion.div {...fadeUp} className="flex min-w-0 flex-col">
            <h2 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">
              Start a <span className="heading-gradient">conversation.</span>
            </h2>
            <p className="mb-6 text-base leading-relaxed text-muted sm:text-lg max-md:text-[0.95rem]">
              Looking for a software engineering intern or graduate developer in
              Christchurch or remotely across Aotearoa, New Zealand? I’d love to talk about
              how I can contribute to your team or collaborate on a practical project.
            </p>

            <div className="flex flex-1 flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 sm:p-6">
              <h3 className="mb-5 flex items-center gap-3 text-base font-semibold">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full bg-(--availability-dot)" />
                Open to Opportunities (NZ)
              </h3>
              <ul className="space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                <li className="flex items-start gap-3">
                  <BriefcaseBusiness aria-hidden="true" size={18} className="mt-1 shrink-0 text-(--section-label)" />
                  <span>Software engineering internships, graduate and junior developer roles</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden="true" size={18} className="mt-1 shrink-0 text-primary" />
                  <span>Christchurch on-site or hybrid, and remote opportunities across New Zealand</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock3 aria-hidden="true" size={18} className="mt-1 shrink-0 text-(--section-label)" />
                  <span>Based in Christchurch · New Zealand time<span className="block">(NZST / NZDT)</span></span>
                </li>
              </ul>

              <div className="mt-auto pt-6">
                <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">Direct email</p>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-(--color-border) bg-(--color-background) p-3">
                  <a href={emailHref} className="min-w-0 break-all font-mono text-base hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{emailAddress}</a>
                  <button type="button" onClick={copyEmail} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${copyState === "copied" ? "border-(--availability-border) bg-(--availability-bg) text-(--availability-text)" : "border-(--color-border) bg-transparent text-(--color-text) hover:border-primary hover:bg-primary/5"}`}>
                    {copyState === "copied" ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
                    <span role="status">{copyState === "copied" ? "Copied" : copyState === "error" ? "Try Again" : "Copy Email"}</span>
                  </button>
                </div>
              </div>
            </div>

          </motion.div>

          <motion.form {...fadeUp} onSubmit={prepareEmail} aria-labelledby="contact-form-heading" className="min-w-0 overflow-hidden rounded-[20px] border border-(--editor-border) bg-(--editor-bg) text-(--editor-text) shadow-(--editor-shadow)">
            <div className="flex min-h-12 items-center justify-between gap-3 border-b border-(--editor-border) bg-(--editor-toolbar) px-5 sm:px-6">
              <div aria-hidden="true" className="flex gap-1.5">
                <span className="size-3 rounded-full bg-[#c44a60]" />
                <span className="size-3 rounded-full bg-[#ca942b]" />
                <span className="size-3 rounded-full bg-[#50a580]" />
              </div>
              <h3 id="contact-form-heading" className="font-mono text-xs font-medium text-(--editor-muted)">New message</h3>
            </div>
            <div className="p-5 sm:p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-muted">
                Your name <span aria-hidden="true">*</span>
                <input className={fieldClass} name="name" autoComplete="name" placeholder="Your name" required maxLength={100} onInput={event => event.currentTarget.setCustomValidity("")} />
              </label>
              <label className="block text-sm font-semibold text-muted">
                Email address <span aria-hidden="true">*</span>
                <input className={fieldClass} type="email" name="email" autoComplete="email" placeholder="you@company.co.nz" required maxLength={254} />
              </label>
            </div>

            <label className="mt-5 block text-sm font-semibold text-muted">
              Topic
              <select className={fieldClass} name="topic" defaultValue={topics[0]}>
                {topics.map(topic => <option key={topic}>{topic}</option>)}
              </select>
            </label>

            <label className="mt-5 block text-sm font-semibold text-muted">
              Message <span aria-hidden="true">*</span>
              <textarea className={`${fieldClass} min-h-36 resize-y`} name="message" rows={5} placeholder="Hi Sunil, I’d like to discuss…" required maxLength={2000} onInput={event => event.currentTarget.setCustomValidity("")} />
            </label>

            <button type="submit" aria-describedby="contact-email-hint" className="button-primary mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <Send aria-hidden="true" size={18} />
              Send Message
            </button>
            <p id="contact-email-hint" className="mt-3 text-xs leading-relaxed text-muted">Opens your email app so you can review and send your message.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-6">
              {socialLinks.filter(link => link.name !== "Email").map(link => (
                <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                  <link.icon aria-hidden="true" size={22} className={link.colorClass} />
                  {link.name}
                </a>
              ))}
            </div>
            {draftPrepared && <p role="status" className="mt-3 text-sm text-muted">If your email app didn’t open, copy the email address and contact me directly. Your message stays here until you leave this page.</p>}
            </div>
          </motion.form>
        </div>
      </Container>
    </section>
  )
}

export default Contact
