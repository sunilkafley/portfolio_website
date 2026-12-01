import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'

function compile(file, context) {
  const exports = {}
  const source = readFileSync(new URL(file, import.meta.url), 'utf8')
  vm.runInNewContext(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, { exports, ...context })
  return exports
}

// Exercise route effects across repeated clicks and interrupted navigations.
function navigationHarness() {
  let location
  let navigationType
  let effectIndex = 0
  let frameId = 0
  const effects = []
  const frames = new Map()
  const calls = []
  const previousPath = { current: null }
  const component = compile('../src/components/routing/ScrollToTop.tsx', {
    require: name => {
      if (name === 'react') return {
        useRef: () => previousPath,
        useEffect: (effect, dependencies) => {
          const index = effectIndex++
          const previous = effects[index]
          if (previous && dependencies.every((value, i) => Object.is(value, previous.dependencies[i]))) return
          previous?.cleanup?.()
          effects[index] = { dependencies, cleanup: effect() }
        },
      }
      if (name === 'react-router') return {
        useLocation: () => location,
        useNavigationType: () => navigationType,
      }
      return { scrollToLocation: (...args) => calls.push(args) }
    },
    window: {
      history: { scrollRestoration: 'auto' },
      requestAnimationFrame: callback => { frames.set(++frameId, callback); return frameId },
      cancelAnimationFrame: id => frames.delete(id),
    },
  })
  return {
    calls,
    render(pathname, hash, key, type = 'PUSH') {
      location = { pathname, hash, key }
      navigationType = type
      effectIndex = 0
      component.default()
    },
    flush() {
      const callbacks = [...frames.values()]
      frames.clear()
      callbacks.forEach(callback => callback())
    },
  }
}

test('clicking the same section again schedules another scroll', () => {
  const harness = navigationHarness()
  harness.render('/', '#about', 'first')
  harness.flush()
  harness.render('/', '#about', 'second')
  harness.flush()
  assert.equal(harness.calls.length, 2)
  assert.deepEqual(harness.calls[1], ['#about', false])
})

test('rapid section changes cancel the previous pending scroll', () => {
  const harness = navigationHarness()
  harness.render('/', '#about', 'first')
  harness.render('/', '#skills', 'second')
  harness.flush()
  assert.deepEqual(harness.calls, [['#skills', true]])
})

test('returning from Projects and history navigation scroll immediately', () => {
  const harness = navigationHarness()
  harness.render('/projects', '', 'projects')
  harness.flush()
  harness.render('/', '#contact', 'contact')
  harness.flush()
  harness.render('/', '#about', 'back', 'POP')
  harness.flush()
  assert.deepEqual(harness.calls, [['', true], ['#contact', true], ['#about', true]])
})

test('the shared scroller refreshes dimensions and honours reduced motion', () => {
  const calls = []
  const target = {}
  const { scrollToLocation } = compile('../src/utils/pageScroll.ts', {
    require: () => ({ __esModule: true, default: class {
      resize() { calls.push('resize') }
      scrollTo(element, options) { calls.push({ element, immediate: options.immediate, force: options.force }) }
    } }),
    window: { matchMedia: () => ({ matches: true }) },
    document: { getElementById: id => id === 'about' ? target : null },
  })
  scrollToLocation('#about')
  assert.equal(calls[0], 'resize')
  assert.deepEqual(calls[1], { element: target, immediate: true, force: true })
  scrollToLocation('#missing')
  scrollToLocation('#%broken')
  assert.equal(calls.length, 2)
})
