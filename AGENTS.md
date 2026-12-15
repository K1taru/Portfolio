# Portfolio project instructions

This portfolio presents John Michael Garcia’s software and applied machine learning work. Recruiters, collaborators, and other visitors can browse projects, read case studies and technical notes, review skills and credentials, and find contact details.

## Repository map

| Path | Role |
| --- | --- |
| [Client/src/app/](Client/src/app/) | Next.js App Router routes, shared layout, global CSS, and discovery endpoints |
| [Client/src/features/](Client/src/features/) | Home, About, Projects, Certifications, and Contact features |
| [Client/src/components/](Client/src/components/) | Shared navigation, page motion, section layouts, and links |
| [Client/content/](Client/content/) | Typed portfolio data and Markdown projects |
| [Client/public/](Client/public/) | Published media, fonts, and other static assets |
| [Client/tests/](Client/tests/) | Project content, unit, and browser tests |
| [scripts/](scripts/) | Node static server, Raspberry Pi release tooling, and their tests |
| [docs/](docs/) | Architecture, design, module guides, verification, and deployment |
| [Server/](Server/) | Reserved for future backend work |

Use Node.js 26 as specified in [Client/.nvmrc](Client/.nvmrc). The client uses React, TypeScript, and Tailwind CSS alongside feature CSS. React view transitions support route changes and Three.js powers the optional 3D project view.

## Development constraints

- Use the Next.js App Router and preserve static export compatibility.
- Read the bundled Next.js docs in `Client/node_modules/next/dist/docs/` before changing framework behavior.
- Keep known routes exportable at build time. Use shared path helpers for project URLs, including their trailing slashes.
- Keep filesystem-backed content and asset discovery at build time. Pass prepared data into interactive client components.
- Use `ARCHIVE/` as a reference for legacy content and behavior.

## Choose context by task

Start here and read the guides for the task at hand. For work spanning features, read the guides for the affected owners and the relevant shared references. Use the linked source files to verify the current behavior.

| Task | Read |
| --- | --- |
| Change homepage composition or hero | [Home](docs/modules/home.md) and [Design](docs/DESIGN.md) |
| Edit About copy, milestones, or skills | [About](docs/modules/about.md) and [Content and discovery](docs/content-and-discovery.md) |
| Change the project catalog, map, or reading views | [Projects](docs/modules/projects.md) and [Design](docs/DESIGN.md) |
| Change the homepage project explorer | [Projects](docs/modules/projects.md), [Home](docs/modules/home.md), and [Design](docs/DESIGN.md) |
| Add, update, or retire a published project | [Projects](docs/modules/projects.md) and [Project authoring guide](Client/content/projects/README.md) |
| Add credentials or change the credential carousel | [Certifications](docs/modules/certifications.md). For carousel placement or presentation, also read [Home](docs/modules/home.md) and [Design](docs/DESIGN.md). |
| Update contact details or channels | [Contact](docs/modules/contact.md) and [Content and discovery](docs/content-and-discovery.md) |
| Change shared navigation, layout, or page transitions | [App shell](docs/app-shell.md) and [Design](docs/DESIGN.md) |
| Change metadata, indexability, or discovery files | [Content and discovery](docs/content-and-discovery.md) |
| Change tests or CI verification | [Testing](docs/testing.md) |
| Change deployment or the static server | [Deployment](docs/deployment.md) and [Testing](docs/testing.md) |
| Add a feature or change application boundaries | [Architecture](docs/architecture.md), affected module guides, and [Design](docs/DESIGN.md) if the interface changes |

## Verify changes

From `Client/`, run the required checks in order.

```sh
npm run lint
npm run typecheck
npm run build
```

Use the [testing guide](docs/testing.md) for focused checks, suite prerequisites, and CI coverage.

## Maintain this documentation

- Update affected guides in the same change whenever implementation makes them inaccurate.
- Add a guide under `docs/modules/` and register it in the task table when introducing a feature module.
- Update [Design](docs/DESIGN.md) when a change establishes a reusable visual, interaction, or motion convention.
- Give each topic one authoritative guide and link to it from related pages. Describe durable behavior and ownership.
- Keep temporary plans, work logs, credentials, generated output, and speculative features outside these guides.

Before completing a change, check that new and edited links resolve, paths and commands match the repository, and the task table still points readers to the right guides.
