# App shell

The app shell provides landmarks, primary navigation, typography, and page transitions across the portfolio. Feature guides own the layout and behavior inside each page.

## Layout and navigation

- [Root layout](../Client/src/app/layout.tsx) loads local Source Sans 3 and global CSS. It renders the site header, a skip link to `#main-content`, a main landmark, and a footer with shared contact links.
- [SiteNav](../Client/src/components/site-nav.tsx) handles route and fragment awareness, including the Skills link into About. Check both path and hash states when editing navigation.
- [SectionLayout](../Client/src/components/section-layout.tsx) pairs content with [SectionMenu](../Client/src/components/section-menu.tsx). The menu links to section IDs and marks the active location. Keep those IDs stable when rearranging sections.
- [Global CSS](../Client/src/app/globals.css) maps [design tokens](../Client/src/app/design-tokens.css) to the Tailwind theme and defines shared UI classes and navigation breakpoints. Keep page-specific styling with its feature. Follow the shared [design conventions](../DESIGN.md) when changing either.

## Route motion and fallbacks

[PageMotion](../Client/src/components/page-motion.tsx) wraps feature content in a named React view transition. CSS fades between routes when the visitor allows motion. Page content is available immediately on load and during scrolling. The Projects route keys this wrapper on its path segments so navigation between project pages gets a distinct boundary.

[Client instrumentation](../Client/src/instrumentation-client.ts) normalizes two known skipped-transition errors for React. Preserve reporting for other failures. [The not-found page](../Client/src/app/not-found.tsx) provides recovery links for unknown URLs. Projects has a separate [retirement view](modules/projects.md#routes-and-retirement) for intentionally retired URLs.

After a shell change, check the skip link, active navigation, direct fragment links, back and forward navigation, and the not-found page at narrow and wide widths. Check route changes with reduced motion enabled and with motion enabled. See [testing](testing.md) for the static-export browser suite.
