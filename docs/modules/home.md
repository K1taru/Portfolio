# Home

## Purpose

Home introduces the portfolio and gives visitors direct paths to About, Skills, Projects, Certifications, and Contact.

## Ownership

[The root page](../../Client/src/app/page.tsx) renders [HomePage and its styles](../../Client/src/features/home/). Home owns the hero, section order, summaries, calls to action, and placement of feature previews.

## Architecture and data flow

At build time, Home combines profile data, About copy, skills, the project list, and credential groups. It resolves certificate images before passing credentials to the carousel and supplies project data to the explorer.

## Dependencies

[Projects](projects.md#homepage-explorer) owns the explorer, preview selection, and 3D viewer. [Certifications](certifications.md) owns the carousel and credential cards. Home uses shared skill and contact components and [PageMotion](../app-shell.md#route-motion-and-fallbacks).

## Behavior and constraints

Preserve the hero’s link to `#projects`, the Skills link to `/about/#tools`, and the “Let’s talk” and hero contact links to `/contact/`. Keep section IDs stable for direct fragment links, including the existing `#project-map` anchor. The explorer can be absent when there are no published projects.

## Common development tasks

- Update hero or summary copy in its source file under [Client/content](../../Client/content/) when shared with other routes. Edit the feature view for Home-specific copy and composition.
- Adjust the feature CSS for Home-specific layout. Use the [design guide](../DESIGN.md) for shared tokens and motion.
- For project previews or credential content, follow their module guides before editing the underlying data.

## Verification

Build the site and open `/`. Check the hero and section links, project selection at narrow and wide widths, carousel controls, and keyboard focus. Check reduced-motion behavior and that preview content stays readable while assets load.

## Related documentation

See [content and discovery](../content-and-discovery.md), [About](about.md), and [testing](../testing.md).
