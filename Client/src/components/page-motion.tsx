'use client'

import { ViewTransition, useEffect, useRef, type ReactNode } from 'react'

export function PageMotion({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const page = content.current
    if (!page || !('IntersectionObserver' in window)) return

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !(target instanceof HTMLElement)) continue
        observer.unobserve(target)
        if (motion.matches && !target.matches(':focus-within, :target, :target *, :has(:target), :has(:modal)')) {
          target.dataset.reveal = 'entered'
        }
      }
    })

    for (const section of page.querySelectorAll('[data-reveal]')) {
      // Keep the initial viewport and restored scroll position immediately readable.
      if (section.getBoundingClientRect().top >= window.innerHeight) observer.observe(section)
    }

    function finishReveal({ target, animationName }: AnimationEvent) {
      if (animationName !== 'content-enter' || !(target instanceof HTMLElement)) return
      const group = target.parentElement
      const section = group?.hasAttribute('data-reveal-group') && group.lastElementChild === target ? group : target
      if (section.getAttribute('data-reveal') === 'entered') section.setAttribute('data-reveal', 'done')
    }

    page.addEventListener('animationend', finishReveal)
    page.addEventListener('animationcancel', finishReveal)
    return () => {
      observer.disconnect()
      page.removeEventListener('animationend', finishReveal)
      page.removeEventListener('animationcancel', finishReveal)
    }
  }, [])

  return (
    <ViewTransition default="none" enter="portfolio-page" exit="portfolio-page">
      <div ref={content}>{children}</div>
    </ViewTransition>
  )
}
