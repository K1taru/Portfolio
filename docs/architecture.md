# Portfolio architecture

## Application boundaries

The Next.js App Router exports the portfolio and its assets to `Client/out/`.
[Next.js configuration](../Client/next.config.ts) enables static export and trailing slashes.

| Layer | Responsibility |
| --- | --- |
| [Routes](../Client/src/app/) | Connect page URLs to feature views and generate page metadata and discovery files. The [app shell guide](app-shell.md) covers the layout shared across routes. |
| [Features](../Client/src/features/) | Own the views, styles, and behavior for Home, About, Projects, Certifications, and Contact. |
| [Shared UI](../Client/src/components/) | Provides navigation, section layouts, page motion, and reusable links. |
| [Content](../Client/content/) and [public assets](../Client/public/) | Supply the typed data, Markdown, and media that feed the pages. See [content and discovery](content-and-discovery.md). |

## Build and browser

The build reads the content, validates published projects and their media references, and enumerates the project pages with `generateStaticParams`. The same project data feeds the homepage and discovery files. Client components receive prepared data and handle browser interactions such as filtering, carousels, and the 3D viewer.

Home composes previews from Projects and Certifications. Projects also provides the links used by About and the discovery outputs. Their module guides describe these boundaries and verification steps. Start with the [task map](../AGENTS.md#choose-context-by-task).

## Hosting and legacy

The Raspberry Pi serves the primary site through [the Node static server](../scripts/serve.mjs). Vercel serves an independent static build. Follow the [deployment guide](deployment.md) for environment settings, release qualification, and recovery.

[Server/](../Server/) is reserved for future backend work. Use `ARCHIVE/`, when available locally, to recover approved legacy content, media, and URLs.
