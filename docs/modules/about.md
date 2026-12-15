# About

## Purpose

About describes the portfolio owner’s background, education, project milestones, leadership, and practical skills.

## Ownership

[The About route](../../Client/src/app/about/page.tsx) renders [AboutPage](../../Client/src/features/about/about-page.tsx). The feature owns its intro, portrait placement, section IDs, timeline, and skills presentation.

## Architecture and data flow

[Profile](../../Client/content/profile.ts) supplies personal details and portrait dimensions. [About content](../../Client/content/about.ts) supplies the intro, milestones, and leadership. [Skills](../../Client/content/skills.ts) supplies the capability list. The page reads project slugs at build time to determine which milestone references can link to case studies.

## Dependencies

[Home](home.md) shares About copy and skills. [Projects](projects.md) supplies published slugs and the URL helper. Shared section navigation and page motion come from the [app shell](../app-shell.md).

## Behavior and constraints

Keep the `#tools` anchor stable because site navigation and Home link to it. Preserve existing fragment targets when restructuring the timeline. A milestone should remain readable if its related case study is unavailable.

## Common development tasks

- Update biography, milestones, and leadership in About content. Use the project slug for milestone references and verify the target is published.
- Edit shared skills in the skills file and review both About and Home. Update portrait metadata with its asset when replacing the image.

## Verification

Build the site and open `/about/` and `/about/#tools` directly. Check that section navigation resolves, linked milestones open the intended case studies, and changes to shared copy or skills appear correctly on Home.

## Related documentation

See [content and discovery](../content-and-discovery.md), [design](../../DESIGN.md), and [testing](../testing.md).
