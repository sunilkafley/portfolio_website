import { useEffect, useRef } from "react"
import { useLocation, useNavigationType } from "react-router"
import { scrollToLocation } from "../../utils/pageScroll"

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const previousPath = useRef<string | null>(null)

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = "manual"
    return () => { window.history.scrollRestoration = previous }
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const immediate = previousPath.current !== pathname || navigationType === "POP" || !hash
      scrollToLocation(hash, immediate)
      previousPath.current = pathname
    })

    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash, key, navigationType])

  return null
}

export default ScrollToTop
