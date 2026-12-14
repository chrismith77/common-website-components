# Common website components

Wireframe component library for Gallo brand sites (wine and ready-to-drink), built with Astro.

```sh
npm install
npm run dev     # gallery of every component and variant at /
npm run build
```

- Sample pages: `/samples/content-led`, `/samples/ecommerce`, `/samples/minimal`
- `src/scripts/`: small progressive-enhancement scripts (mobile menu, carousel controls)
- `src/components/*.astro`: one component each; pass `variant="block--modifier"` to switch layout
- `src/styles/tokens.css`: design tokens a brand overrides
- `src/styles/components/*.css`: component styles
- `docs/conventions.md`: naming and theming rules
- `docs/component-inventory.md`: full list of planned components
