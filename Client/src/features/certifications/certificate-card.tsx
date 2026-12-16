'use client'

import Image from 'next/image'
import { useRef, type MouseEvent } from 'react'
import type { Credential } from '@content/certifications'
import { DirectionIcon } from '@/components/direction-icon'
import './certifications.css'

export type CertificateCardProps = Credential & {
  image?: { file: string; thumbnail: string }
  compact?: boolean
}

export function CertificateCard({ image, slug, title, issuer, date, compact = false }: CertificateCardProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLAnchorElement>(null)

  function open(event: MouseEvent<HTMLAnchorElement>) {
    const viewer = dialog.current
    if (!viewer || typeof viewer.showModal !== 'function' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    trigger.current = event.currentTarget
    viewer.toggleAttribute('data-pointer-open', event.detail > 0)
    viewer.showModal()
  }

  function close() {
    dialog.current?.close()
  }

  function finishClosing() {
    trigger.current?.focus()
  }

  return (
    <article className={`panel-frame panel-pad panel-feedback certificate-card${compact ? ' certificate-card-compact' : ''}`}>
      {image ? (
        <a href={image.file} className="certificate-thumbnail border border-[color:var(--panel-edge)] transition-state press-feedback fine-hover:border-accent" onClick={open} aria-haspopup="dialog" aria-label={`Enlarge certificate for ${title}`}>
          <Image src={image.thumbnail} alt="" fill unoptimized loading="lazy" />
        </a>
      ) : (
        <div className="certificate-emblem" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 3.5h14v12H5zM8 7h8M8 10h4m1 5.5v5l2.5-1.5 2.5 1.5v-5" />
          </svg>
        </div>
      )}
      <header className="certificate-card-heading">
        <p className="panel-label">{issuer}</p>
        <h3 className="card-title">{title}</h3>
      </header>
      <dl className="certificate-details">
        <div><dt className="metadata">Issued</dt><dd>{date}</dd></div>
      </dl>
      {image && <footer className="panel-actions">
        <a href={image.file} className="text-link" onClick={open} aria-haspopup="dialog">
          View certificate<span className="sr-only"> for {title}</span> <DirectionIcon />
        </a>
      </footer>}

      {image && <dialog
        ref={dialog}
        className="certificate-dialog"
        aria-labelledby={`${slug}-dialog-title`}
        onClose={finishClosing}
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div className="certificate-dialog-panel">
          <header className="certificate-dialog-header">
            <div>
              <h2 className="card-title" id={`${slug}-dialog-title`}>{title}</h2>
              <p>{issuer} · {date}</p>
            </div>
            <button type="button" className="icon-button" onClick={close} autoFocus aria-label={`Close ${title} certificate`}>
              <svg className="direction-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <div className="certificate-dialog-image">
            <Image src={image.file} alt={`${title} certificate issued by ${issuer}`} fill unoptimized className="object-contain" />
          </div>
          <footer className="certificate-dialog-footer">
            <p>Press Esc or click outside the certificate to close.</p>
            <a href={image.file} target="_blank" rel="noreferrer" className="text-link">
              Open full size <DirectionIcon direction="external" />
            </a>
          </footer>
        </div>
      </dialog>}
    </article>
  )
}
