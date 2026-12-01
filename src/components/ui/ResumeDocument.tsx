import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Minus, Plus, Scan } from "lucide-react"
import { Document, Page, pdfjs } from "react-pdf"
import "react-pdf/dist/Page/TextLayer.css"
import "react-pdf/dist/Page/AnnotationLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString()

const ResumeDocument = ({ url }: { url: string }) => {
  const scrollArea = useRef<HTMLDivElement>(null)
  const [availableSize, setAvailableSize] = useState({ width: 0, height: 0 })
  const [pageAspect, setPageAspect] = useState(1 / Math.SQRT2)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [failed, setFailed] = useState(false)
  const [zoom, setZoom] = useState(1)
  const fittedWidth = Math.max(0, Math.floor(Math.min(900, availableSize.width, availableSize.height * pageAspect)))
  const width = Math.floor(fittedWidth * zoom)
  const controlsDisabled = failed || pageCount === 0

  useEffect(() => {
    const element = scrollArea.current
    if (!element) return
    const resize = () => setAvailableSize({
      width: Math.max(0, element.clientWidth - 32),
      height: Math.max(0, element.clientHeight - 32),
    })
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const changePage = (next: number) => {
    setPage(Math.max(1, Math.min(pageCount, next)))
    scrollArea.current?.scrollTo({ top: 0 })
  }

  const errorMessage = (
    <p role="alert" className="resume-pdf-message">
      The preview couldn’t load. Use Download CV to view the PDF on your device.
    </p>
  )

  return (
    <div className="resume-document">
      <div ref={scrollArea} className="resume-page-scroll" data-lenis-prevent>
        {failed ? errorMessage : (
          <Document
            file={url}
            onLoadSuccess={({ numPages }) => setPageCount(numPages)}
            onLoadError={() => setFailed(true)}
            onSourceError={() => setFailed(true)}
            externalLinkTarget="_blank"
            externalLinkRel="noopener noreferrer"
            loading={<p role="status" className="resume-pdf-message">Loading CV…</p>}
            error={errorMessage}
          >
            {width > 0 && (
              <Page
                key={page}
                pageNumber={page}
                width={width}
                onLoadSuccess={loadedPage => {
                  const viewport = loadedPage.getViewport({ scale: 1 })
                  setPageAspect(viewport.width / viewport.height)
                }}
                onRenderError={() => setFailed(true)}
                loading={<p role="status" className="resume-pdf-message">Loading page…</p>}
                error={errorMessage}
              />
            )}
          </Document>
        )}
      </div>

      <nav className="resume-page-controls" aria-label="Resume viewer controls">
        <div className="resume-control-group" role="group" aria-label="Page navigation">
        <button type="button" className="resume-viewer-control" aria-label="Previous resume page" disabled={failed || page <= 1 || pageCount === 0} onClick={() => changePage(page - 1)}>
          <ChevronLeft aria-hidden="true" size={20} />
        </button>
        <span role="status" aria-live="polite" className="min-w-28 text-center text-sm tabular-nums">
          {failed ? "Preview unavailable" : pageCount > 0 ? `Page ${page} of ${pageCount}` : "Loading pages…"}
        </span>
        <button type="button" className="resume-viewer-control" aria-label="Next resume page" disabled={failed || pageCount === 0 || page >= pageCount} onClick={() => changePage(page + 1)}>
          <ChevronRight aria-hidden="true" size={20} />
        </button>
        </div>

        <div className="resume-control-group" role="group" aria-label="Zoom controls">
          <button type="button" className="resume-viewer-control" aria-label="Zoom out" title="Zoom out" disabled={controlsDisabled || zoom <= 0.5} onClick={() => setZoom(value => Math.max(0.5, value - 0.25))}>
            <Minus aria-hidden="true" size={18} />
          </button>
          <span role="status" aria-live="polite" aria-label={`Zoom ${Math.round(zoom * 100)} percent of fitted page size`} className="min-w-12 text-center text-sm tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button type="button" className="resume-viewer-control" aria-label="Zoom in" title="Zoom in" disabled={controlsDisabled || zoom >= 2.5} onClick={() => setZoom(value => Math.min(2.5, value + 0.25))}>
            <Plus aria-hidden="true" size={18} />
          </button>
          <button type="button" className="resume-viewer-control" aria-label="Fit entire page" aria-pressed={zoom === 1} title="Fit entire page" disabled={controlsDisabled} onClick={() => {
            setZoom(1)
            scrollArea.current?.scrollTo({ top: 0, left: 0 })
          }}>
            <Scan aria-hidden="true" size={18} />
            <span>Fit Page</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

export default ResumeDocument
