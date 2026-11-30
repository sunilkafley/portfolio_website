import { useId, useRef, useState } from "react"
import { Check, Copy, Terminal } from "lucide-react"

const files = [
  {
    name: "sunil.config.ts",
    detail: "TypeScript · UTF-8",
    content: `export const sunilConfig = {
  name: "Sunil Kafley",
  role: "Aspiring Full-Stack Software Engineer",
  location: "Christchurch, Canterbury, NZ",
  education: {
    institution: "Ara Institute of Canterbury",
    degree: "Bachelor of ICT (Software Engineering)",
    status: "Final 2 Semesters Remaining",
    modules: ["BCIS207", "BCIS208"]
  },
  availability: {
    seeking: ["Full-Stack Internships", "Graduate Roles"],
    openToRemoteNZ: true
  },
  creator: "youtube.com/@sunilkafley"
} as const;`,
  },
  {
    name: "stack.json",
    detail: "JSON · 4 Layers",
    content: `{
  "frontend": [
    "React", "TypeScript", "Vite", "Next.js", "Tailwind CSS"
  ],
  "backend": [
    "Python", "Django", "Django REST Framework", "C# .NET", "PHP"
  ],
  "databaseAndCloud": [
    "PostgreSQL", "MySQL", "Docker", "AWS"
  ],
  "workflowAndDesign": [
    "Git", "GitHub", "VS Code", "Visual Studio",
    "Figma", "Jira", "Prettier"
  ]
}`,
  },
  {
    name: "education.md",
    detail: "Markdown · Ara Institute",
    content: `# Ara Institute of Canterbury
**Program:** Bachelor of ICT (Software Engineering)
**Location:** Christchurch, New Zealand
**Timeline:** Final 2 Semesters Remaining

## Featured Coursework
- **BCIS207:** Systems Analysis, Software Architecture & Agile Delivery
- **BCIS208:** Full-Stack Web Engineering, REST APIs & Relational DBs

## Focus
Building resilient full-stack systems & clear technical storytelling.`,
  },
  {
    name: "status.sh",
    detail: "Bash · Executable",
    content: `#!/usr/bin/env bash
echo "▶ Running diagnostics for Sunil Kafley (Christchurch, NZ)..."
echo "✔ Degree Progress : Final 2 semesters (BICT Software Engineering)"
echo "✔ Core Stack      : React + TS + Django REST + PostgreSQL + Docker"
echo "✔ Featured Builds : AI Job Tracker SaaS | Hamro NZ | Fruit Finder CHC"
echo "✔ Status          : READY for NZ Internships & Graduate Roles"`,
  },
]

const statusOutput = `▶ Sunil Kafley · Christchurch, NZ

✔ Degree progress : Final 2 semesters
✔ Core stack      : React + TypeScript + Django REST
                    PostgreSQL + Docker
✔ Featured builds : AI Job Tracker SaaS
                    Hamro NZ · Fruit Finder CHC
✔ Availability    : NZ internships & graduate roles
✔ Remote in NZ    : Open

Ready to build something meaningful.`

const ProfileCodePanel = () => {
  const id = useId()
  const [active, setActive] = useState(0)
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle")
  const [hasRun, setHasRun] = useState(false)
  const copyAttempt = useRef(0)
  const file = files[active]
  const content = active === 3 && hasRun ? statusOutput : file.content

  const selectTab = (index: number) => {
    copyAttempt.current += 1
    setActive(index)
    setCopyState("idle")
    setHasRun(false)
  }

  const copyContent = async () => {
    const attempt = ++copyAttempt.current
    try {
      await navigator.clipboard.writeText(content)
      if (copyAttempt.current === attempt) setCopyState("copied")
    } catch {
      if (copyAttempt.current === attempt) setCopyState("error")
    }
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-[20px] border border-[#293143] bg-[#090c14] font-mono text-[#d2d7e0] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)]">
      <div className="flex min-h-12 items-center justify-between gap-3 border-b border-[#252c3c] px-4 sm:px-5">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#c44a60]" />
          <span className="size-3 rounded-full bg-[#ca942b]" />
          <span className="size-3 rounded-full bg-[#50a580]" />
        </div>
        <button
          type="button"
          onClick={copyContent}
          aria-label={`Copy ${active === 3 && hasRun ? "status output" : file.name}`}
          className="inline-flex min-h-11 items-center gap-2 rounded px-2 text-xs text-[#a8b3c7] transition-colors hover:text-[#71dfaf] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#71dfaf]"
        >
          {copyState === "copied" ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
          <span aria-live="polite">{copyState === "copied" ? "Copied!" : copyState === "error" ? "Copy failed — try again" : "Copy"}</span>
        </button>
      </div>

      <div role="tablist" aria-label="About Sunil files" className="flex overflow-x-auto border-b border-[#252c3c] bg-[#111526] px-2 pt-2">
        {files.map((entry, index) => (
          <button
            key={entry.name}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => selectTab(index)}
            onKeyDown={(event) => {
              let next: number
              if (event.key === "ArrowRight") next = (index + 1) % files.length
              else if (event.key === "ArrowLeft") next = (index + files.length - 1) % files.length
              else if (event.key === "Home") next = 0
              else if (event.key === "End") next = files.length - 1
              else return
              event.preventDefault()
              selectTab(next)
              document.getElementById(`${id}-tab-${next}`)?.focus()
            }}
            className={`relative -mb-px min-h-11 shrink-0 rounded-t-lg border px-2.5 text-[11px] font-semibold transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#71dfaf] sm:px-3 sm:text-xs ${active === index ? "border-[#30384a] border-b-[#090c14] bg-[#090c14] text-[#71dfaf]" : "border-transparent text-[#9aa6bd] hover:bg-white/5 hover:text-[#d2d7e0]"}`}
          >
            {entry.name}
          </button>
        ))}
      </div>

      <div className="px-4 sm:px-5">
        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
          tabIndex={0}
          className="min-h-[370px] py-5 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#71dfaf] sm:min-h-[390px]"
        >
          <pre className={`whitespace-pre-wrap wrap-anywhere text-[11px] leading-[1.75] sm:text-xs ${active === 3 && hasRun ? "text-[#71dfaf]" : "text-[#d2d7e0]"}`}><code>{content}</code></pre>
          <span role="status" className="sr-only">{active === 3 && hasRun ? "Profile summary displayed." : ""}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#252c3c] py-4 text-[10px] text-[#71dfaf] sm:text-[11px]">
          <span>{file.name} · {active === 3 && hasRun ? "Profile summary" : file.detail}</span>
          <button
            type="button"
            onClick={() => {
              selectTab(3)
              setHasRun(true)
            }}
            className="inline-flex min-h-10 items-center gap-2 rounded border border-[#315544] bg-[#71dfaf]/10 px-3 transition-colors hover:bg-[#71dfaf]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#71dfaf]"
          >
            <Terminal aria-hidden="true" size={14} />
            Run status.sh
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfileCodePanel
