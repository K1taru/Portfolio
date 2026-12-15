# Content and discovery

Edit portfolio data in [Client/content](../Client/content/). The build uses the same sources for visible pages and machine-readable discovery.

## Content sources

| Source | Use |
| --- | --- |
| [profile.ts](../Client/content/profile.ts) | Person, public contact details, site description, and shared profile data |
| [about.ts](../Client/content/about.ts) | About copy, leadership, and milestones, with summary copy reused on Home |
| [skills.ts](../Client/content/skills.ts) | Skills on Home and About and capabilities in the discovery outputs |
| [certifications.ts](../Client/content/certifications.ts) | Credential groups and entries for Certifications and Home |
| [Project authoring guide](../Client/content/projects/README.md) | Markdown frontmatter, filenames, note URLs, project media, and retirement |

Files in [Client/public](../Client/public/) are served from the site root. Follow the [certification image convention](modules/certifications.md#behavior-and-constraints) and the authoring guide’s project media rules when adding files. Build the export after changing files referenced by content.

## Metadata and discovery

[Site helpers](../Client/src/lib/site.ts) centralize page metadata, canonical URLs, and social preview metadata. `SITE_URL` accepts an HTTPS origin with no path, query, fragment, or credentials. Indexability requires a configured origin and `SITE_INDEXABLE=true`. With no origin, absolute canonical and social URLs are omitted. Start from [.env.example](../.env.example) and see [deployment](deployment.md) for build settings.

| Output | Source and behavior |
| --- | --- |
| `/sitemap.xml` | [sitemap.ts](../Client/src/app/sitemap.ts) lists site pages and published case studies and notes when an origin is configured. |
| `/robots.txt` | [robots.ts](../Client/src/app/robots.ts) allows crawling and advertises the sitemap when indexing is enabled. Page robots metadata controls indexing, with an explicit noindex for retired project routes. |
| `/llms.txt` | [Text route](../Client/src/app/llms.txt/route.ts) summarizes the portfolio and links to published projects. |
| `/portfolio.json` | [JSON route](../Client/src/app/portfolio.json/route.ts) exposes the portfolio, capabilities, and published projects in structured form. |

When changing routes or discovery data, inspect the generated files under `Client/out/`. Verify canonical links, trailing slashes, and the exclusion of draft or retired entries from published project lists. Check indexing metadata for both indexed and preview builds. See [Projects](modules/projects.md#routes-and-retirement) for URL ownership.
