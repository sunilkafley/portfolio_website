import { lazy, Suspense, useEffect, useId, useRef } from "react"
import { createPortal } from "react-dom"
import { Download, FileText, X } from "lucide-react"
import "./ResumeViewer.css"

const resumeUrl = "/Sunil_Kafley_CV.pdf"
const ResumeDocument = lazy(() => import("./ResumeDocument"))

const ResumeViewer = ({ onClose }: { onClose: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    element.showModal()
    const previousBodyOverflow = document.body.style.overflow
    const previousHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = "hidden"
    document.documentElement.style.overflow = "hidden"
    return () => {
      element.close()
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousHtmlOverflow
    }
  }, [])

  return createPortal(
    <dialog
      ref={dialog}
      className="resume-dialog"
      aria-labelledby={titleId}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
      }}
      data-lenis-prevent
    >
      <header className="resume-dialog-header">
        <div className="flex min-w-0 items-center gap-2">
          <FileText aria-hidden="true" size={20} className="shrink-0 text-primary" />
          <h2 id={titleId} className="text-base font-semibold sm:text-lg">Sunil Kafley · Resume / CV</h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a href={resumeUrl} download="Sunil_Kafley_CV.pdf" className="resume-viewer-control" aria-label="Download resume PDF">
            <Download aria-hidden="true" size={18} />
            <span>Download CV</span>
          </a>
          <button type="button" autoFocus onClick={onClose} className="resume-viewer-control" aria-label="Close resume viewer">
            <X aria-hidden="true" size={22} />
          </button>
        </div>
      </header>

      <Suspense fallback={<p role="status" className="resume-pdf-message">Loading CV…</p>}>
        <ResumeDocument url={resumeUrl} />
      </Suspense>
    </dialog>,
    document.body,
  )
}

export default ResumeViewer
