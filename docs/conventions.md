# HTML/CSS conventions

Goal: a brand restyles a component with CSS only. Markup never changes per brand.

1. **BEM-style names.** Block `.hero`, element `.hero__title`, variant/modifier `.hero--split`, `.hero--reverse`. One Astro component per block in `src/components/<Name>.astro` (takes a `variant` prop that holds the modifier classes) and one stylesheet in `src/styles/components/<name>.css`, imported by `src/styles/global.css`.
2. **Variants change layout by class only.** Every variant of a component uses identical inner markup, so switching variant never needs HTML edits. Optional parts (eyebrow, secondary button) are simply omitted.
3. **Tokens, not values.** Components use only CSS custom properties from `src/styles/tokens.css` (color, type, space, radius, section padding). A brand theme overrides tokens on `:root` or a wrapper class. No hard-coded colors or fonts in component CSS.
4. **Semantic, accessible markup.** Real landmarks and heading levels, `<a>` for links and `<button>` for actions, alt text on images, visible focus states.
5. **Responsive by default.** Mobile-first; layouts switch at 48rem. Prefer grid/flex and `clamp()` over fixed sizes.
6. **Wireframe look.** Grayscale tokens and `.placeholder` blocks for images. Real brand imagery drops in without markup changes.
7. **No JavaScript in the wireframes** except where a component needs it (carousel, accordion, age gate); those are added in step 3 with minimal vanilla JS.
