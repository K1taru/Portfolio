'use client'

import { ViewTransition, type ReactNode } from 'react'

export function PageMotion({ children }: { children: ReactNode }) {
  return (
    <ViewTransition default="none" enter="portfolio-page" exit="portfolio-page">
      <div>{children}</div>
    </ViewTransition>
  )
}
