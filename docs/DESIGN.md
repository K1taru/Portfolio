# Portfolio design

The portfolio uses a dark canvas, a subtle grid, and teal accents. Source Sans 3 and a common page shell give the overview, catalog, and case studies a consistent reading rhythm. Use the circuit motif in the portrait, project map, and 3D preview.

## Shared tokens

[Design tokens](../Client/src/app/design-tokens.css) define colors, typography, spacing, proportions, and motion. [Global CSS](../Client/src/app/globals.css) exposes semantic colors and reusable Tailwind utilities. Use these utilities for shared states and local composition. Keep feature-specific animation shapes and selectors with the feature.

| Role | Convention |
| --- | --- |
| Color | Use `canvas`, `surface`, `ink`, `muted`, and `accent` for the main palette. Use `on-accent` on accent fills, `control` for input and button boundaries, and `divider` for separators. |
| Type | Keep the root at the browser default. Body text is 1.125rem with 1.6 line height, control text is 1rem, and metadata is 0.875rem. Use `.page-title`, `.section-title`, `.feature-title`, and `.card-title` for responsive heading sizes. Use `.page-lede` for a short page introduction and `.metadata` or `.panel-label` for monospaced labels. |
| Width and spacing | Use the 76rem page shell and fluid 1–3rem gutters. Use `--prose-width` (70ch) for sustained reading. Tailwind spacing and the `--space-*` tokens follow 0.25rem increments. Use `--section-space` between major sections, `--section-gap` inside them, and `--panel-padding` inside cards. |
| Shape and media | Use a 1rem panel radius, 0.75rem media radius, and 0.5rem control radius. Reserve a square frame for the portrait, 16:10 for standalone previews, and 16:9 for galleries and compact thumbnails. Preserve the media's intrinsic proportions inside its frame. |
| Controls | Use `.button` with `.button-primary` for the main action, `.text-link` for navigation, `.icon-button` for labelled icon controls, and `.picker-select` for native selects. These controls share a 2.75rem minimum height. |

## Layout and interaction

- Use the shared shell for page alignment and `.panel-frame` with `.panel-pad` for framed content. Let sections and cards grow with their content. Use responsive grids when columns have enough room for their contents.
- Main navigation wraps at 64rem and 46rem. At viewport heights of 32rem or less, it scrolls away with the page. Section navigation becomes a side rail at 64rem and sticks when viewport height reaches 38rem.
- Use links for destinations and buttons for changes to the current view. Preserve the shared 2px accent focus outline. Keep active location and selection visible with shape, border, or underline as well as color.
- Keep gallery arrows visible, give icon controls accessible names, and support keyboard input alongside dragging. Wrap important titles and labels, including those in compact credential cards.
- Reserve media dimensions and keep captions, loading states, and failure messages readable. Keep essential information available with JavaScript, motion, or WebGL disabled.

## Motion

| Behavior | Convention |
| --- | --- |
| Press and state feedback | Use `transition-state`, `press-feedback`, and `panel-feedback`. Use the 260ms hover curve for reversible motion and 120ms for press. Draw navigation indicators and move card highlights and corners while keeping the hover area steady. Keep focus outlines visible and drop decorative movement under reduced motion. |
| Route transitions | [PageMotion](../Client/src/components/page-motion.tsx) uses a 160ms fade out and a 280ms fade, rise, and scale on entry. The site header remains anchored. |
| Entrances | Use the 280ms entrance for page intros and opt-in sections. Use `data-reveal-group` on a reveal container to bring in its immediate children with short overlapping delays. Scrolling reveals each section once. Content is readable from first render, including on direct fragment visits and keyboard focus. |
| Skills | On fine-pointer hover, lift the chip surface and turn the tool icon together. Keep the list item in place so hover stays steady at the edge. Use the shared skill list on Home and About. |
| Project selection | Fine-pointer selections can fade out in 120ms and reveal the incoming preview and map details with a 220ms fade and rise. Keyboard and native select changes update immediately. |
| Circuit accents | The Home portrait orbits and Projects map sweep and connections run for one four-second pass. Reduced motion uses the static artwork. |
| Overlays | Use a 280ms fade, rise, and scale for pointer-opened certificate dialogs with a fading backdrop. Keyboard activation opens immediately. |
| Carousels and galleries | Pointer-initiated scrolling can be smooth. Keyboard input and reduced-motion preferences use immediate scrolling. |
| 3D preview | Keep the art centered within the stage and size the renderer to the canvas content box. Load the scene lazily and require activation on coarse pointers or narrow viewports. The centered glow and sculpture respond to fine-pointer hover. Ambient movement runs only when the scene is visible, the tab is active, and reduced motion is disabled. A static poster covers activation, loading, WebGL failure, and the no-script view. |

Use motion to confirm an action or help visitors track a change. Keep repeated selection immediate, use opacity and transform for transitions, and honor reduced motion. See [App shell](app-shell.md) for implementation ownership and [Testing](testing.md) for verification.
