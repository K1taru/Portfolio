# Projects

## Contents

- [Purpose](#purpose)
- [Ownership](#ownership)
- [Architecture and data flow](#architecture-and-data-flow)
- [Dependencies](#dependencies)
- [Behavior and constraints](#behavior-and-constraints)
  - [Routes and retirement](#routes-and-retirement)
  - [Catalog and map](#catalog-and-map)
  - [Homepage explorer](#homepage-explorer)
  - [Case studies, notes, and galleries](#case-studies-notes-and-galleries)
- [Common development tasks](#common-development-tasks)
- [Verification](#verification)
- [Related documentation](#related-documentation)

## Purpose

Projects lets visitors discover work by domain, preview projects on Home, and read case studies with supporting notes and media.

## Ownership

[The Projects feature](../../Client/src/features/projects/) owns build-time content validation, URL helpers, catalog, map, homepage explorer, and reading views. [The Projects route](../../Client/src/app/projects/%5B%5B...segments%5D%5D/page.tsx) resolves the catalog, case studies, notes, and retirement notices.

## Architecture and data flow

[The loader](../../Client/src/features/projects/project-content.ts) reads project folders and notes during the build. It skips drafts, validates published frontmatter and slugs, and checks that referenced media exists. It sorts by descending year, then title and slug. The catalog and explorer receive subsets of the loaded project data for browser interactions.

## Dependencies

[Home](home.md) embeds the explorer. [About](about.md) checks published slugs before linking to milestones. [Discovery routes](../content-and-discovery.md#metadata-and-discovery) consume the same published data and URL helpers. Reading views use shared section navigation and page motion.

## Behavior and constraints

### Routes and retirement

[Path helpers](../../Client/src/features/projects/project-paths.ts) generate `/projects/`, `/projects/<slug>/`, and `/projects/<slug>/docs/<note>/`. The route enumerates these and registered retirement pages at build time. Unknown paths use the not-found page. Retirement entries preserve old project and note URLs, may link to a published replacement, and are marked noindex.

### Catalog and map

[Catalog components](../../Client/src/features/projects/catalog/) render a map and project list from the same records. The map inspector and catalog row titles link to their case studies. The `domain` query filters visible projects. A recognized project fragment takes precedence so the target row remains available. Preserve text links, selection semantics, and announced details as the map changes.

### Homepage explorer

[Explorer components](../../Client/src/features/projects/explorer/) use a button list or narrow-screen select. The selected project’s title links to its case study. A project with a still preview and no model shows its image and caption. Other projects use the lazy 3D viewer with a model or the built-in core scene. Preserve the case study link regardless of visual loading or failure. See [Design](../DESIGN.md#motion) for motion and fallback behavior.

### Case studies, notes, and galleries

[Reading components](../../Client/src/features/projects/reading/) render case study sections, technical notes, Markdown, galleries, and retirement notices. Multi-image galleries loop in either direction with the arrows, keyboard, or swipes. Preserve related note links and fragment targets when changing sections. Keep meaningful image descriptions and dimensions, caption tracks for authored video, and accessible gallery controls.

## Common development tasks

- Follow the [project authoring guide](../../Client/content/projects/README.md) for new content, media, map coordinates and connections, notes, and retiring published URLs.
- Change shared URLs in the path helpers and trace their consumers in the route, About, Home, and the discovery outputs. Check existing exported links after the change.
- Change picker behavior or Three.js lifecycle in the explorer. Change filtering or node details in the catalog. Change presentation of notes, galleries, or long-form content in the reading views.

## Verification

Run the [project content tests and static build](../testing.md). On the export, check a domain filter, direct project fragment, case study, note, and unknown URL. When changing retirement data, confirm old URLs render a notice and stay out of discovery lists. For explorer work, check stage alignment at narrow and wide widths, keyboard selection, the narrow-screen picker, reduced motion, and WebGL fallback.

## Related documentation

See [project authoring](../../Client/content/projects/README.md), [content and discovery](../content-and-discovery.md), and [design](../DESIGN.md).
