import { startTransition } from 'react'

export function updateProjectSelection(update: () => void, pointer: boolean) {
  if (pointer && window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    startTransition(update)
  } else {
    update()
  }
}
