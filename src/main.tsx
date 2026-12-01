import React from "react"
import ReactDOM from "react-dom/client"
import { HelmetProvider } from "react-helmet-async"
import { BrowserRouter } from "react-router"

import App from "./App"

import "@fontsource-variable/inter/wght.css"
import "@fontsource-variable/sora/wght.css"
import "./index.css"

import { pageScroller } from "./utils/pageScroll"

function raf(time: number) {
  pageScroller.raf(time)

  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)
