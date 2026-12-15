# Contact

## Purpose

Contact gives visitors a direct way to email the portfolio owner or reach their professional profiles.

## Ownership

[The Contact route](../../Client/src/app/contact/page.tsx) renders [ContactPage and its styles](../../Client/src/features/contact/). The page owns the channel descriptions and email call to action.

## Architecture and data flow

[Profile data](../../Client/content/profile.ts) provides the public email, LinkedIn, and GitHub destinations. Contact renders these as ordinary links, using `mailto:` for email. [ContactLinks](../../Client/src/components/contact-links.tsx) reads the same public destinations for Home and the shared footer.

## Dependencies

[Home](home.md) links to Contact and reuses the shared links. [App shell](../app-shell.md) owns navigation to the page, the footer, and shared page motion.

## Behavior and constraints

The email link opens the visitor’s configured mail handler. Keep the address, link labels, and destination understandable for keyboard and screen reader users. The page relies on links and works as a static export.

## Common development tasks

- Change the public address or profile URLs in the profile data. Check Contact, Home, and the footer for the shared change.
- Modify channel descriptions and layout in the Contact feature. If a channel should also appear in shared navigation, update the shared component where appropriate.

## Verification

Run the [browser suite](../testing.md#choose-checks-for-the-change) against the export for the main-navigation contact flow. Open `/contact/`, tab through its links, and confirm the exact `mailto:` address and external destinations.

## Related documentation

See [content and discovery](../content-and-discovery.md) and [design](../../DESIGN.md).
