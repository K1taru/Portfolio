'use client'

import Image from 'next/image'
import { type PointerEvent, useLayoutEffect, useRef, useState } from 'react'
import { DirectionIcon } from '@/components/direction-icon'
import { projectImageLoader } from '../project-image-loader'

type GalleryImage = {
  src: string
  alt: string
  width: number
  height: number
}

function closestSlide(track: HTMLDivElement) {
  return Math.round(track.scrollLeft / track.clientWidth)
}

function scrollToSlide(track: HTMLDivElement, slide: number, smooth: boolean) {
  const item = track.children[slide] as HTMLElement
  const animate = smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  track.scrollTo({ left: item.offsetLeft, behavior: animate ? 'smooth' : 'instant' })
}

export function ProjectGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const pointerStart = useRef<{ id: number; x: number; scrollLeft: number; slide: number } | null>(null)
  const isCarousel = images.length > 1
  const slides = isCarousel ? [images[images.length - 1], ...images, images[0]] : images

  useLayoutEffect(() => {
    const track = stage.current
    if (!isCarousel || !track) return
    // Keep the first real image at the start until the loop is ready.
    track.dataset.loop = ''
    scrollToSlide(track, 1, false)
  }, [isCarousel])

  function move(direction: -1 | 1, smooth: boolean) {
    const track = stage.current
    if (!track || !track.clientWidth) return
    const slide = closestSlide(track)
    const original = slide === 0 ? images.length : slide === images.length + 1 ? 1 : slide
    if (original !== slide) scrollToSlide(track, original, false)
    scrollToSlide(track, original + direction, smooth)
  }

  function syncScroll(track: HTMLDivElement) {
    if (!isCarousel || !track.clientWidth || !track.hasAttribute('data-loop')) return
    const slide = closestSlide(track)
    const index = (slide + images.length - 1) % images.length
    setActiveIndex(index)

    // The edge copies let the next image slide in from the same direction.
    // Once a copy fills the viewport, its original is a visually identical reset point.
    if (track.hasAttribute('data-dragging')) return
    if (track.scrollLeft <= 1 || track.scrollWidth - track.clientWidth - track.scrollLeft <= 1) {
      scrollToSlide(track, index + 1, false)
    }
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!isCarousel || event.pointerType !== 'mouse' || event.button !== 0) return
    const track = event.currentTarget
    pointerStart.current = { id: event.pointerId, x: event.clientX, scrollLeft: track.scrollLeft, slide: closestSlide(track) }
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current
    if (start?.id !== event.pointerId) return
    const track = event.currentTarget
    const distance = start.x - event.clientX
    if (!track.hasPointerCapture(event.pointerId)) {
      if (Math.abs(distance) < 6) return
      track.setPointerCapture(event.pointerId)
      track.dataset.dragging = ''
    }
    track.scrollLeft = start.scrollLeft + distance
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current
    if (start?.id !== event.pointerId) return
    pointerStart.current = null
    const track = event.currentTarget
    if (!track.hasAttribute('data-dragging')) return
    const distance = start.x - event.clientX
    let slide = closestSlide(track)
    if (event.type === 'pointerup' && slide === start.slide && Math.abs(distance) >= Math.min(64, track.clientWidth * 0.15)) {
      slide = Math.max(0, Math.min(slide + Math.sign(distance), slides.length - 1))
    }
    delete track.dataset.dragging
    scrollToSlide(track, slide, true)
    syncScroll(track)
  }

  return (
    <figure className="project-gallery" aria-roledescription={isCarousel ? 'carousel' : undefined} aria-label={`${title} screenshots`}>
      <div className="project-gallery-stage">
        <div ref={stage} className="project-gallery-track" tabIndex={isCarousel ? 0 : undefined}
          onKeyDown={(event) => {
            if (!isCarousel || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
            event.preventDefault()
            move(event.key === 'ArrowLeft' ? -1 : 1, false)
          }}
          onPointerDown={startDrag}
          onPointerMove={drag}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onLostPointerCapture={finishDrag}
          onPointerLeave={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) finishDrag(event)
          }}
          onScroll={(event) => syncScroll(event.currentTarget)}>
          {slides.map((image, index) => {
            const copy = isCarousel && (index === 0 || index === slides.length - 1)
            return (
              <div className="project-gallery-slide" key={`${index}-${image.src}`} aria-hidden={copy || undefined}>
                <Image src={image.src} alt={copy ? '' : image.alt} fill loader={projectImageLoader(image.width)} draggable={false} sizes="(min-width: 64rem) 92rem, 100vw" />
              </div>
            )
          })}
        </div>
        {isCarousel && <>
          <button className="icon-button project-gallery-control project-gallery-control-previous" type="button" aria-label="Show previous screenshot" onClick={(event) => move(-1, event.detail > 0)}>
            <DirectionIcon direction="left" />
          </button>
          <button className="icon-button project-gallery-control project-gallery-control-next" type="button" aria-label="Show next screenshot" onClick={(event) => move(1, event.detail > 0)}>
            <DirectionIcon />
          </button>
        </>}
      </div>
      {isCarousel && <div className="project-gallery-footer">
        <div className="project-gallery-thumbnails" aria-label="Choose a screenshot">
          {images.map((image, index) => (
            <button key={image.src} type="button"
              className="border border-control opacity-70 transition-state press-feedback fine-hover:border-accent fine-hover:opacity-100 focus-visible:opacity-100 aria-pressed:opacity-100"
              aria-label={`Show screenshot ${index + 1}: ${image.alt}`}
              aria-pressed={index === activeIndex} onClick={(event) => {
                if (stage.current) scrollToSlide(stage.current, index + 1, event.detail > 0)
              }}>
              <Image src={image.src} alt="" fill loader={projectImageLoader(image.width)} draggable={false} sizes="128px" />
            </button>
          ))}
        </div>
      </div>}
    </figure>
  )
}
