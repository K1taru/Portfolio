import Image from 'next/image'
import Link from 'next/link'
import { about } from '@content/about'
import { credentialGroups } from '@content/certifications'
import { person, profile } from '@content/profile'
import { capabilities } from '@content/skills'
import { ContactLinks } from '@/components/contact-links'
import { DirectionIcon } from '@/components/direction-icon'
import { PageMotion } from '@/components/page-motion'
import { SkillList } from '@/components/skill-list'
import { getCertificateImage } from '@/features/certifications/certificate-image'
import { CertificationCarousel } from '@/features/certifications/certification-carousel'
import { ProjectExplorer } from '@/features/projects/explorer/project-explorer'
import { getProjects } from '@/features/projects/project-content'
import { projectsPath } from '@/features/projects/project-paths'
import './home.css'

export function HomePage() {
  const nameParts = person.name.split(/\s+/)
  const lastName = nameParts.pop()
  const projects = getProjects()
  const credentials = credentialGroups.flatMap((group) => group.credentials).map((credential) => ({
    ...credential,
    image: getCertificateImage(credential.slug),
  }))

  return (
    <PageMotion>
      <section id="home" className="home-hero" aria-labelledby="home-title">
        <div className="home-intro">
          <h1 id="home-title" className="page-title home-title motion-safe:animate-entrance">
            <span className="home-greeting">Hello, I’m</span>{' '}
            <span>{nameParts.join(' ')}</span>{' '}
            <span className="home-name-accent">{lastName}.</span>
          </h1>
          <p className="page-lede motion-safe:animate-entrance [--entrance-delay:42ms] [--enter-distance:0.625rem]">{person.positioning}</p>
          <div className="home-actions motion-safe:animate-entrance [--entrance-delay:68ms] [--enter-distance:0.375rem]">
            <Link href="#projects" className="button button-primary">
              View my work <DirectionIcon direction="down" />
            </Link>
            <Link href="/contact/" className="button">Contact me</Link>
          </div>
        </div>

        <figure className="home-portrait motion-safe:animate-entrance [--entrance-delay:42ms] [--enter-distance:0.625rem]">
          <div className="portrait-grid monitor-grid" aria-hidden="true" />
          <div className="portrait-reticle" aria-hidden="true" />
          <div className="portrait-orbit" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-inner" aria-hidden="true" />
          <div className="portrait-board border border-[color:var(--panel-edge)] panel-feedback">
            <div className="portrait-window">
              <Image
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={profile.portrait.width}
                height={profile.portrait.height}
                unoptimized
                preload
                className="portrait-image"
              />
            </div>
          </div>
        </figure>
      </section>

      <div>
        <section id="about" className="home-section home-about" aria-labelledby="home-about-title" data-reveal="">
          <div className="home-about-heading">
            <p className="panel-label">The person behind the projects</p>
            <h2 className="section-title" id="home-about-title"><Link href="/about/">About</Link></h2>
            <p>{about.intro}</p>
            <Link className="text-link" href="/about/">More about me <DirectionIcon /></Link>
          </div>
          <div className="home-about-story panel-frame panel-pad panel-feedback">
            {about.homeOverview.map((paragraph, index) => <p key={paragraph} className={index === 0 ? 'home-about-lead' : undefined}>{paragraph}</p>)}
            <div className="home-about-details" aria-label="At a glance">
              <div><span className="metadata">Based in</span><strong>{person.location}</strong></div>
              <div><span className="metadata">Studying</span><strong>Computer engineering · Data science</strong></div>
              <div><span className="metadata">Interests</span><strong>Computer vision · Edge AI · Robotics</strong></div>
            </div>
          </div>
        </section>

        <section id="skills" className="home-section" aria-labelledby="home-skills-title" data-reveal="" data-reveal-group="">
          <header className="home-skills-heading">
            <div>
              <p className="panel-label">What I work with</p>
              <h2 className="section-title" id="home-skills-title"><Link href="/about/#tools">Skills</Link></h2>
            </div>
            <p>From application interfaces to machine learning and hardware deployment.</p>
          </header>
          <ul className="skill-previews">
            {capabilities.map(({ label, description, skills }) => (
              <li key={label} className="skill-preview-card panel-frame panel-pad panel-feedback">
                <h3 className="card-title">{label}</h3>
                <p>{description}</p>
                <SkillList skills={skills} label={label} />
              </li>
            ))}
          </ul>
          <Link className="text-link" href="/about/#tools">See all skills and tools <DirectionIcon /></Link>
        </section>

        <section id="projects" className="home-section" aria-labelledby="home-projects-title" data-reveal="" data-reveal-group="">
          <header className="home-work-intro">
            <p className="panel-label">Selected work</p>
            <h2 className="section-title" id="home-projects-title"><Link href={projectsPath} id="project-map">Projects</Link></h2>
          </header>
          <ProjectExplorer projects={projects.map(({ slug, title, year, summary, role, preview, model }) => ({
            slug, title, year, summary, role, preview, model,
          }))} />
          <Link className="text-link" href={projectsPath}>Browse all projects <DirectionIcon /></Link>
        </section>

        <section id="certifications" className="home-section" aria-labelledby="home-certifications-title" data-reveal="">
          <div>
            <h2 className="section-title" id="home-certifications-title"><Link href="/certifications/">Certifications</Link></h2>
            <p className="overview-note">My collection includes networking coursework, language proficiency, and recognition for academics and student leadership.</p>
          </div>
          <CertificationCarousel credentials={credentials} />
          <Link className="text-link" href="/certifications/">View all certifications <DirectionIcon /></Link>
        </section>

        <section id="contact" className="home-section" aria-labelledby="home-contact-title" data-reveal="">
          <div className="home-contact panel-frame panel-pad panel-feedback">
            <div>
              <p className="panel-label">Contact</p>
              <h2 className="section-title" id="home-contact-title"><Link className="heading-link" href="/contact/">Let’s talk.</Link></h2>
              <p className="home-contact-copy">Get in touch about projects or roles in software engineering, applied machine learning, or data science.</p>
            </div>
            <ContactLinks includeEmail />
          </div>
        </section>
      </div>
    </PageMotion>
  )
}
