import { watch, nextTick, onBeforeUnmount } from 'vue'
import { gsap } from '../plugins/gsap.js'

export function useScrollReveal(rootRef, isActive, options = {}) {
  const {
    selector = '.scroll-reveal',
    distance = 120,
    duration = 0.85,
    ease = 'power3.out',
    threshold = 0.18,
  } = options

  let observer = null

  function offsetOf(el) {
    return el.dataset.from === 'right' ? distance : -distance
  }

  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  function scrollRoot() {
    const el = rootRef.value
    if (!el) return null
    const overflow = getComputedStyle(el).overflowY
    return overflow === 'auto' || overflow === 'scroll' ? el : null
  }

  function reveal(el) {
    gsap.to(el, { x: 0, opacity: 1, duration, ease, clearProps: 'transform' })
  }

  function start() {
    stop()
    const el = rootRef.value
    if (!el) return
    const items = [...el.querySelectorAll(selector)]
    if (reducedMotion()) {
      gsap.set(items, { clearProps: 'transform,opacity' })
      return
    }
    items.forEach((item) => {
      gsap.killTweensOf(item)
      gsap.set(item, { x: offsetOf(item), opacity: 0 })
    })
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          observer.unobserve(entry.target)
          reveal(entry.target)
        })
      },
      { root: scrollRoot(), threshold }
    )
    items.forEach((item) => observer.observe(item))
  }

  function stop() {
    observer?.disconnect()
    observer = null
  }

  watch(
    isActive,
    (active) => {
      if (active) nextTick(start)
      else stop()
    },
    { immediate: true }
  )

  onBeforeUnmount(stop)
}
