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

## Using the skills in other projects

The skills in `.claude/skills/` are packaged as a Claude Code plugin. In any other project:

```
/plugin marketplace add chrismith77/common-website-components
/plugin install gallo-design-skills@chris-skills
```

Skills then appear as `gallo-design-skills:<name>` (hallmark, impeccable, unslop, ui-ux-pro-max, security-audit, tdd, grill-me). Run `/plugin marketplace update chris-skills` to pull changes. To copy them by hand instead, put the folders in `~/.claude/skills/`.
