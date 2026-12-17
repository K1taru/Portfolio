# Certifications

## Purpose

Certifications presents credentials, academic honors, courses, and events. Home offers a preview through the credential carousel.

## Ownership

[The Certifications route](../../Client/src/app/certifications/page.tsx) renders the grouped page. The [Certifications feature](../../Client/src/features/certifications/) owns credential cards, category presentation, certificate image lookup, and the carousel.

## Architecture and data flow

[Credential groups](../../Client/content/certifications.ts) are defined in typed content. The full page renders the groups with section anchors. Home flattens them for the carousel. Both resolve image paths at build time and pass optional image data into the shared card.

## Dependencies

[Home](home.md) owns carousel placement. [App shell](../app-shell.md) provides section navigation and page motion for the full page.

## Behavior and constraints

Full-size certificates use `/media/certifications/<slug>.webp`. Place a matching `<slug>-thumb.webp` in the same directory for a smaller preview. The card uses the full image as a fallback when the thumbnail is missing. Without a full image the card shows an emblem, title, issuer, and date.

Cards list the title, issuer, and issue date beneath the thumbnail or emblem. The title and thumbnail of an illustrated credential open the same native dialog when supported and keep a direct-image destination. Closing the dialog restores focus to the trigger. The carousel keeps full titles and issuers visible. Keyboard input and reduced-motion preferences use immediate scrolling.

## Common development tasks

- Add or edit a credential in its content group. Use a stable slug and preserve group IDs used in section navigation.
- Add the full WebP and thumbnail under `Client/public/media/certifications/` for an illustrated credential. For card or carousel changes, review both feature usages.

## Verification

Check `/certifications/` and the Home carousel after building. Confirm credentials with and without images render correctly, direct image links resolve, and the dialog closes with Escape and returns focus. Check carousel controls with a keyboard and reduced motion.

## Related documentation

See [content and discovery](../content-and-discovery.md), [design](../DESIGN.md), and [testing](../testing.md).
