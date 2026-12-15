# Portfolio design

The portfolio uses a dark canvas, a subtle grid, and teal accents. Generous section spacing and readable text support longer case studies. Shared panels and controls give the homepage, catalog, and detail pages a consistent visual language.

## Visual tokens

[Global CSS](Client/src/app/globals.css) is the source of truth for token values. Reuse its semantic Tailwind utilities and CSS variables before adding feature-specific values.

| Role | Current convention |
| --- | --- |
| Color | Canvas `#061116`, surface `#1a2528`, text `#edf7f6`, muted text `#a5b9bd`, and accent `#5de0cb`. Use `--palette-on-accent` for text on accent fills and the control and divider tokens for their respective borders. |
| Type | Local Source Sans 3 for interface and display text. The root type size scales from 1rem to 1.125rem. `--meta-font` provides monospaced metadata. |
| Width and rhythm | `--page-width` is 76rem, `--prose-width` is 72ch, and `--page-gutter` and `--section-space` scale with viewport width. |
| Shape | `--panel-radius` is 1.125rem, `--radius-card` is 1rem, and `--radius-control` is 0.5rem. |
| Easing | `--ease-out` is `cubic-bezier(0.22, 1, 0.36, 1)`. `--archive-ease` is `cubic-bezier(0.2, 0.75, 0.25, 1)`. |

## Layout, components, and states

- Use the shared shell and gutter for alignment, the page intro and section heading classes for hierarchy, and the prose width for sustained reading. The shell adapts at 64rem and 46rem. Section navigation uses a wider layout from 72rem and can stick when the viewport has enough height.
- Use shared `.button` and `.button-primary` styles for actions, `.text-link` for inline navigation, and `.panel-frame` with `.panel-pad` for framed content. Keep card titles, evidence, and actions in a predictable reading order.
- Use real links for destinations and buttons for changes to the current view. Preserve the shared 2px accent focus outline with a 4px offset. Apply decorative hover effects on hover-capable pointers and provide a clear pressed state for actionable controls.
- Keep selection discernible through text, visible state, and semantics such as `aria-pressed` for project selectors and filters. Announce loading and count changes through status regions. Keep loading and failure states legible within the space reserved for media.
- Keep touch controls easy to reach and provide alternatives to dragging, such as the gallery controls and keyboard operation. Preserve keyboard order and informative media alternatives. Check text and controls against the actual background whenever colors or overlays change.

## Motion and transitions

| Behavior | Current convention |
| --- | --- |
| Route transitions | The page boundary uses a 180ms exit and 360ms entry with small translation, scale, and blur. Global CSS disables view transition animations under reduced motion. |
| Scroll reveals | [PageMotion](Client/src/components/page-motion.tsx) reveals eligible offscreen sections over 700ms from 24px down, with 70ms steps capped at 210ms. Visible, focused, and fragment-targeted content stays readable. Reduced motion bypasses the observer-based reveals. |
| Carousels and galleries | The credential carousel and project gallery scroll their tracks using controls. Smooth programmatic scrolling becomes immediate under reduced motion. Preserve direct access to items and stable track dimensions. |
| 3D preview | The viewer loads its scene lazily and requires activation on coarse pointers or narrow viewports. Ambient motion runs only while visible in an active tab with reduced motion disabled. It has a static poster for WebGL failure and a no-script view. |

Add motion when it explains a state change, supports orientation, or gives useful feedback. Favor brief opacity and transform changes for controls. Keep effects interruptible under repeat input and preserve immediate keyboard access. Clean up observers, animations, and rendering resources when views change. Reserve media dimensions and keep essential information available when motion or WebGL is unavailable.

Use these conventions as defaults for future work. Document the reason for intentional exceptions and update this guide when a change establishes a reusable convention. See [app shell](docs/app-shell.md) for implementation ownership and [testing](docs/testing.md) for verification.
