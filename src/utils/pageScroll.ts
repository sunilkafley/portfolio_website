import Lenis from "lenis"

export const pageScroller = new Lenis({
  duration: 1.2,
  smoothWheel: true,
})

export const scrollToLocation = (hash: string, immediate = false) => {
  let target: HTMLElement | number = 0
  if (hash) {
    let id: string
    try {
      id = decodeURIComponent(hash.slice(1))
    } catch {
      return
    }
    const element = document.getElementById(id)
    if (!element) return
    target = element
  }

  pageScroller.resize()
  pageScroller.scrollTo(target, {
    duration: 0.7,
    immediate: immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    force: true,
  })
}
