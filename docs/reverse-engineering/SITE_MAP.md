# Public page map

Inspected 2026-12-05. Routes discovered through internal links, the public Gatsby chunk map, and bounded utility-route checks. This is the complete discovered graph, not proof that no undisclosed route exists.

14 content routes, 2 utility routes, and 1 linked PDF endpoint verified. No external websites were crawled.

| Requested path | Final URL path / status | Page family |
|---|---|---|
| `/` | `/` / 200 | Homepage |
| `/archive` | `/archive` / 200 | Project archive (40 rows) |
| `/pensieve/` | `/pensieve/` / 200 | Writing index (4 posts) |
| `/pensieve/tags/` | `/pensieve/tags/` / 200 | Tag index |
| `/404.html` | `/404.html` / 200 | Error |
| `/offline-plugin-app-shell-fallback/` | `/offline-plugin-app-shell-fallback/` / 200 | Blank offline shell |
| `/pensieve/clickable-cards` | `/pensieve/clickable-cards` / 200 | Article |
| `/pensieve/tags/accessibility/` | `/pensieve/tags/accessibility/` / 200 | Tag listing |
| `/pensieve/tags/css/` | `/pensieve/tags/css/` / 200 | Tag listing |
| `/pensieve/dark-mode-toggle` | `/pensieve/dark-mode-toggle` / 200 | Article |
| `/pensieve/tags/theming/` | `/pensieve/tags/theming/` / 200 | Tag listing |
| `/pensieve/tags/dark-mode/` | `/pensieve/tags/dark-mode/` / 200 | Tag listing |
| `/pensieve/docker-error` | `/pensieve/docker-error` / 200 | Article |
| `/pensieve/tags/word-press/` | `/pensieve/tags/word-press/` / 200 | Tag listing |
| `/pensieve/tags/docker/` | `/pensieve/tags/docker/` / 200 | Tag listing |
| `/pensieve/wordpress-publish-error` | `/pensieve/wordpress-publish-error` / 200 | Article |

## Linked non-HTML resource

`/resume.pdf`: HEAD returned 200, `application/pdf`. Not downloaded or inspected; personal-document contents intentionally excluded.

## Discovery and canonical limitations

- Homepage links to `/archive`; Pensieve was found through the public chunk mapping and then followed recursively.
- Tag index links to six tags; all article/tag links resolve within the above graph.
- `/robots.txt` returned 200 but names the separate canonical domain `brittanychiang.com`.
- On the v4 host, `/sitemap.xml`, `/sitemap-index.xml`, and `/sitemap-0.xml` returned 404.
- `/404.html` itself returns 200; missing sitemap URLs return the same error-page design with HTTP 404.
- The offline-shell URL is a blank public technical page, not portfolio content. Offline resilience was not tested.
- The first root entry in `evidence/pages.json` was sampled during the initial loader. Use the settled homepage measurements in `evidence/home-design.json` instead.

## Homepage topology

| Order | Section / layer | Model |
|---|---|---|
| Overlay | Fixed header; desktop social/contact rails; mobile off-canvas navigation | Scroll-direction header; click-driven menu |
| 1 | Hero: overline, identity heading, role statement, summary, course CTA | Initial entry transitions; links |
| 2 | `#about`: numbered heading, biography, skills, portrait | Scroll reveal; portrait hover |
| 3 | `#jobs`: numbered heading, 5-tab employer list, one visible panel | Click/keyboard-driven, not scroll-driven |
| 4 | `#projects`: 3 alternating featured project compositions | Scroll reveal; link/image hover |
| 5 | Other projects: 6 cards initially, 14 when expanded; archive link | Click expand/collapse; hover/focus-within lift |
| 6 | `#contact`: overline, heading, copy, mail action | Scroll reveal; external mail-client action |
| 7 | Footer attribution and repository statistics; mobile social row | Links |

## Writing topology

- Index: centered page heading/subtitle followed by four bookmark-style post cards with dates and linked tags.
- Tags: breadcrumb to writing index, tag index or filtered article list, links to related tags/articles.
- Article: back link, title, date/tags, rich text, section headings, inline links, code panels or images, shared footer.
- Article code panel counts: clickable cards 1; dark mode 3; Docker 3; WordPress publishing 0. WordPress article contains linked diagnostic images.
