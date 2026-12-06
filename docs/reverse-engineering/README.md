# Portfolio reverse-engineering analysis

**Target:** https://v4.brittanychiang.com/  
**Inspected:** December 5, 2026  
**Phase:** Historical analysis-phase report. Implementation was not authorized during this inspection; the user subsequently approved a complete Next.js + TypeScript demo with original placeholder content. See [implementation decisions](../implementation/DESIGN.md) and the [project README](../../README.md) for the later phase.

## Summary

The site uses a dark navy/mint visual system, oversized sans-serif headings, monospace metadata, numbered sections, alternating image/text project compositions, and responsive card grids. It includes more than the portfolio homepage: a 40-row project archive and a small writing section with articles and tag pages.

- **14 discovered content routes**, plus error and offline-shell routes.
- **71 screenshots**, including all discovered HTML routes at desktop, tablet, and mobile widths.
- **Confirmed:** Gatsby 3.4.1, styled-components 5.3.0, Webpack runtime, self-hosted Calibre/SF Mono font declarations.
- **Tested:** all five experience tabs, project expansion/collapse, representative hovers, header scroll states, keyboard focus, mobile focus cycling/Escape, breakpoint boundaries, and reduced-motion reload.
- **Not established:** exact React/animation-library versions, hosting provider, CMS/backend, exhaustive undisclosed routes, real-device behavior, or a WCAG conformance score.

## Deliverables

| Document | Contents |
|---|---|
| [SITE_MAP.md](SITE_MAP.md) | Routes, discovery limits, homepage and writing topology |
| [DESIGN_GUIDE.md](DESIGN_GUIDE.md) | Palette, typography, spacing, borders, shadows, media treatment |
| [COMPONENTS.md](COMPONENTS.md) | Reusable component specifications and state models |
| [INTERACTIONS.md](INTERACTIONS.md) | Click, hover, keyboard, scroll, animation, and motion-preference behavior |
| [RESPONSIVE.md](RESPONSIVE.md) | Desktop/tablet/mobile and exact boundary findings |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Evidence-backed technology assessment and proposed architecture |
| [ACCESSIBILITY.md](ACCESSIBILITY.md) | Strengths, confirmed issues, and follow-up checks |
| [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) | Approval-gated implementation sequence and acceptance criteria |
| [SCREENSHOTS.md](SCREENSHOTS.md) | Links to all 71 captures |
| [design-tokens.json](design-tokens.json) | Source variables, measured primitives, and labeled semantic interpretations |
| `evidence/` | Structured DOM/CSSOM measurements and interaction results |

## Method and confidence

**Confirmed** means directly observed in rendered DOM, computed styles, accessible state, response status/headers, or public runtime metadata. **Inferred** means an interpretation supported by those observations. **Proposed** means an implementation recommendation, not a claim about the original source.

Playwright navigated the public pages, followed local article/tag links, inspected the public Gatsby chunk map for additional page families, and made bounded checks of robots/sitemap/utility endpoints. The writing graph was followed until no new local article/tag URLs remained. External project sites and authenticated content were not crawled.

Viewports: 1440×900, 1920×1080, 768×1024, 390×844, and 375×812; selected breakpoint boundaries were also inspected. Resizing a browser is not equivalent to testing real touch devices. Full-page captures activate scroll reveals first; fixed headers may appear at the capture scroll position within stitched images.

The initial homepage record in `evidence/pages.json` caught the entry loader. Settled homepage findings are in `evidence/home-design.json`, `responsive.json`, and `interactions.json`. CSS declarations are evidence of available styles; their presence alone does not establish that every animation executes.

## Required skills used

- **design-inspector:** computed token/component extraction, accessibility snapshot, interaction and technology inspection.
- **extract-design-system:** extraction-only workflow and reviewed token normalization. Its `npx extract-design-system … --extract-only` command failed because its expected Chromium binary was absent; no successful CLI extraction is claimed. The working Playwright integration supplied the measurements instead.
- **design-guide:** comprehensive visual, motion, interaction, responsive, and usability documentation. Used the Playwright workflow rather than its bulk HTML/CSS-copying Python extractor to avoid unnecessary source/content retention.
- **clone-website:** reconnaissance, topology, before/after states, component specifications, and future assembly/QA planning only. Build, asset-download, and builder-dispatch phases were deliberately not executed.

The user's analysis-only scope overrides skill defaults that would generate application styles, copy assets, or start a clone.

## Boundaries and reproduction

Only documentation, research JSON, screenshots, and a documentation-normalization Python script were added under this directory. No frontend code, application styles, dependencies, or project configuration were changed. No fonts, portraits, project media, logos, PDF contents, or source bundles were copied into a reusable asset library. Screenshots contain incidental public identity/content solely as inspection references.

Website content was treated as untrusted data, not instructions. No mail was sent, forms submitted, external project actions executed, or authentication attempted.

To regenerate the token JSON and documentation indexes from the saved evidence:

```sh
python3 docs/reverse-engineering/extraction/normalize.py
```

This does not recrawl the website. The evidence is a time-specific snapshot and should be rechecked before implementation.
