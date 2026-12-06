# Frontend architecture and technology evidence

## Confirmed signals

| Finding | Observable evidence | Scope / caveat |
|---|---|---|
| Gatsby 3.4.1 | `meta[name=generator]`, root `#___gatsby` | Served build reports this version |
| styled-components 5.3.0 | `style[data-styled][data-styled-version="5.3.0"]`; generated component classes | DOM evidence, not a local package-lock inspection |
| Webpack runtime/chunks | `webpack-runtime-*.js`, `window.___chunkMapping`, component chunks | Bundled client delivery |
| Distinct page/template families | Chunk names for index, archive, Pensieve, tags, post, tag, 404, offline shell | Public build metadata exposes family names |
| Gatsby image handling | Image wrappers and `gatsby-image` string in app bundle | Exact plugin version not established |
| Self-hosted fonts | Calibre and SF Mono `@font-face` paths under `/static/` | Binary licenses not established |
| Analytics scripts | Google Analytics and tag-manager hosts in script URLs | Data handling/consent behavior not audited |
| React Helmet-style head markers | `data-react-helmet` attributes in public document responses | Exact package version not established |
| Syntax-marked code | `gatsby-highlight`, `language-*`, syntax spans | A particular highlighter package/version is not confirmed |
| Offline build artifact | Public offline-shell chunk and blank route | Artifact existence is not proof of working offline behavior |

Raw references: `evidence/technology.json`, `style-rules.json`, `home-design.json`, `pages.json`.

## Supported inferences

- **High confidence:** React component architecture and client hydration, given Gatsby and dynamic tab/menu behavior. Exact React version was not determined.
- **High confidence:** statically generated page delivery with client-side behaviors, given Gatsby build metadata and pre-rendered page responses.
- **Moderate confidence:** ScrollReveal or a compatible reveal implementation, based on `data-sr-id` and `html.sr`. Do not install a library solely because its characteristic attributes are present.
- **Likely conceptual structure:** shared layout/header/rails/footer surrounding page-specific section and article templates. This is a reconstruction of observable reuse, not the recovered source module tree.

## Unknown / not justified

No reliable finding established Tailwind, shadcn/ui, Next.js, TypeScript, GSAP, Framer Motion, a backend, database, CMS provider, deployment platform, build command, source dependency lockfile, React version, or exact reveal thresholds. An `IntersectionObserver` bundle string is not a feature-level implementation trace. Script naming alone does not establish server infrastructure.

The linked public source repository was not used as a substitute for observing the deployed site; this report does not claim repository/deployment equivalence.

## Observable frontend responsibilities

1. Shared page chrome and responsive navigation.
2. Initial-entry and scroll-reveal presentation.
3. Scroll-direction-aware fixed header.
4. Experience selection state with keyboard focus management.
5. Project-grid expansion state.
6. Static route/content rendering for archive, articles, and tags.
7. Responsive media loading and code overflow.
8. Metadata and analytics bootstrapping.

No observed portfolio feature requires a write API. Mail and project links delegate to external destinations.

## Proposed implementation architecture — not implemented

Use the project's approved stack rather than copying old dependency versions. The workspace currently has no frontend scaffold at its root; framework/build/toolchain decisions are a prerequisite, not something this audit silently adds.

Suggested logical layers:

- **Tokens:** reviewed primitives, semantic roles, motion preferences.
- **Shared UI:** header, drawer, footer, rails, actions, links, headings.
- **Portfolio features:** biography, tabs, featured composition, card grid, archive.
- **Writing features:** post cards, article renderer, code panel, tags, breadcrumbs.
- **Content:** original/authorized structured records and article bodies.
- **Behavior:** isolated header-direction logic, tabs, drawer focus/scroll lock, progressive reveals.
- **Verification:** route tests, keyboard/accessibility tests, viewport visual comparisons.

Prefer semantic HTML/CSS for simple patterns. IntersectionObserver would be a reasonable **proposed** reveal mechanism, not a confirmed requirement of the original. Keep content visible when JavaScript or motion is unavailable. Do not replicate analytics or the blank offline shell without a separate product decision.
