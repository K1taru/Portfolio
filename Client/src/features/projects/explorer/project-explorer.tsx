'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, ViewTransition } from 'react'
import { DirectionIcon } from '@/components/direction-icon'
import type { Project } from '../project-content'
import { projectImageLoader } from '../project-image-loader'
import { projectPath } from '../project-paths'
import { updateProjectSelection } from '../project-selection'
import { CoreViewer } from './core-viewer'
import './project-explorer.css'

type Preview = Pick<Project, 'slug' | 'title' | 'year' | 'summary' | 'role' | 'preview' | 'model'>

export function ProjectExplorer({ projects }: { projects: Preview[] }) {
  const [slug, setSlug] = useState(projects[0]?.slug)
  const selected = projects.find((project) => project.slug === slug) ?? projects[0]
  if (!selected) return null

  return (
    <div className="project-explorer">
      <div className="project-picker panel-frame" role="group" aria-label="Project previews">
        {projects.map((project) => (
          <button key={project.slug} type="button" className="transition-state press-feedback fine-hover:not-aria-pressed:bg-surface"
            aria-pressed={selected.slug === project.slug}
            onClick={(event) => updateProjectSelection(() => setSlug(project.slug), event.detail > 0)}>
            <span>{project.title}</span><time>{project.year}</time>
          </button>
        ))}
      </div>
      <label className="mobile-project-picker">
        Choose a project
        <select className="picker-select" value={selected.slug} onChange={(event) => setSlug(event.target.value)}>
          {projects.map((project) => <option key={project.slug} value={project.slug}>{project.title}</option>)}
        </select>
      </label>
      <ViewTransition default="none" update="project-selection">
        <article className="project-detail panel-frame panel-pad panel-feedback" aria-labelledby="preview-title">
          <header>
            <h3 className="feature-title" id="preview-title">
              <Link className="heading-link" href={projectPath(selected.slug)}>{selected.title}</Link>
            </h3>
            <dl className="project-facts">
              <div><dt className="metadata">Role</dt><dd>{selected.role}</dd></div>
              <div><dt className="metadata">Year</dt><dd><time>{selected.year}</time></dd></div>
            </dl>
          </header>
          <p className="project-summary">{selected.summary}</p>
          <footer className="panel-actions"><Link className="text-link" href={projectPath(selected.slug)}>Explore project <DirectionIcon /></Link></footer>
        </article>
      </ViewTransition>
      <ViewTransition default="none" update="project-selection">
        {!selected.model && selected.preview ? (
          <figure className="project-visual panel-frame panel-feedback monitor-grid">
            <div className="preview-media">
              <Image src={selected.preview.src} alt={selected.preview.alt} fill loader={projectImageLoader(selected.preview.width)} sizes="(min-width: 64rem) 32vw, 100vw" />
            </div>
            <figcaption>{selected.preview.caption}</figcaption>
          </figure>
        ) : <CoreViewer key={selected.model ?? 'core'} model={selected.model} />}
      </ViewTransition>
      <span className="sr-only" role="status">{selected.title} selected</span>
    </div>
  )
}
