# Reusable component specifications

Names below are **proposed architectural names**, not recovered source filenames. Source selectors are inspection references, not stable implementation APIs.

## Inventory

| Component | Structure / variants | Interaction model | Evidence |
|---|---|---|---|
| SiteHeader | Logo, ordered section links, small resume action; desktop and compact states | Scroll direction + links | `interactions.json`; homepage screenshots |
| MobileNavigation | Menu button, fixed right panel, 4 section links and resume | Click, focus cycling, Escape | `navigation.json`; menu screenshot |
| SocialRail / ContactRail | Fixed lower-edge links and vertical decorative line; footer social variant | Hover/focus, outbound links | Homepage desktop/mobile captures |
| SectionHeading | Counter prefix, heading text, horizontal rule | Static | `.numbered-heading` CSS |
| OutlineAction | Small resume/project variant; large hero/contact/more variant | Hover/focus; link or button | `style-rules.json`, `additional-checks.json` |
| InlineLink | Inherited copy with mint foreground and growing underline | Hover/focus | `additional-checks.json` |
| Hero | Overline, identity, role statement, summary, action | Entry sequence + links | Settled homepage evidence |
| Biography / SkillList | Paragraphs and compact two-column technology list | Static + inline links | About captures |
| TintedPortrait | Image wrapper, color layer, decorative frame | Hover; style-defined focus equivalent | `hover-1.png`; CSS |
| ExperienceTabs | 5 tabs, moving selected indicator, 5 mounted panels with one visible | Click + keyboard focus movement | `interactions.json`; five tab captures |
| FeaturedProject | Overline/title/description/tech links, media; alternating alignment | Scroll reveal, links, media hover | Desktop/mobile homepage and `hover-2.png` |
| ProjectCard | Folder, outbound links, title, summary, technologies | Whole-card title-link overlay; hover/focus-within | `style-rules.json`, `interactions.json` |
| ExpandableProjectGrid | 6 initial cards, 14 expanded, show-more/show-less button | Click | `interactions.json` |
| ContactCTA | Centered overline, heading, summary, mail link | Link; no form | Homepage captures |
| SiteFooter | Attribution, repository statistics, mobile social list | Links | All content page families |
| ArchiveTable | Year, title, employer, technologies, outbound links; 40 rows | Row/link hover; responsive column hiding | Archive captures; `pages.json` |
| PostCard | Bookmark icon, title, summary, date, tag links | Title/card target and independent tags | Pensieve index captures |
| Breadcrumb | Arrow and uppercase back/index link | Navigation | Article/tag screenshots |
| TagLink / TagIndex | Linked tags; aggregate index and filtered listings | Navigation | All six tag routes |
| ArticleHeader / RichText | Title/date/tags; paragraphs, lists, headings, inline code/media | Links, native reading/selection | `article-design.json` |
| CodePanel | Optional title/language strip + PRE/CODE + colored syntax spans | Native horizontal overflow | Article captures and DOM |
| NotFound | Large mint 404, explanatory text, return-home action | Navigation | `404-*.png` |

No search, form, carousel, toast, authentication UI, commerce flow, or user-facing theme switch was observed. The mobile drawer is a navigation overlay, not evidence of a general-purpose modal component system.

## Structural specifications

### Header and rails

Header is fixed, flex-based, padded `0 50px` desktop and `0 25px` at ≤768px. Initial height 100px, scrolled height 70px. Desktop navigation is monospace; first resume action computes 13px, 12px/16px padding and 4px radius. Rails are removed from the compact layout; social access moves to the footer.

At 390px, the opened right panel measured 292.5px wide (75% of that viewport), with an identity-preserving menu toggle visible above it. Opening sets `body.blur`, blocks underlying pointer interaction, and locks body overflow. Do not infer the panel is universally 75vw: only the measured width is confirmed.

### Experience tabs

DOM contract: tablist → five `button[role=tab]`; five sibling/associated `role=tabpanel` regions. IDs `tab-0`…`tab-4` point via `aria-controls` to `panel-0`…`panel-4`. Exactly one panel is unhidden after a click.

Tabs measure 42px high; desktop first tab width 138.438px despite a `--tab-width:120px` variable. Active foreground is mint; hover/focus applies light-navy fill. At ≤600px, the list becomes a horizontal overflow row before the panel. Different panel heights are real: approximately 230–391px at 1440px, with an inner minimum height specified at ≥700px.

Keyboard ArrowDown moved focus from the first tab to the second without changing selected content. Therefore document a manual-activation model; do not automatically equate keyboard focus with selected state.

### Featured composition

Outer item is a 12-track grid with 10px gaps. Odd projects place media on tracks 1–7 and content on tracks 7–12; even projects mirror the composition. Description surface is above the image, with 25px padding, 18px type, 4px radius, and card shadow. Titles and media are links; source/live/course links vary per project.

At ≤768px, both media and text span all tracks. Text becomes a padded vertical flex overlay; image opacity .25, description surface transparent/no shadow, text alignment left. At ≤480px, odd content padding is `25px 25px 20px`; the base even rule is `30px 25px 20px`. Do not force them equal if matching the observed design.

### Secondary project cards

Grid uses `auto-fill` and `minmax`, not fixed “three desktop/two tablet” columns. Card inner wrapper is full-height flex column, 32px/28px padding, light-navy background, 4px radius. Titles 22px, summaries 17px, technology entries 12px mono with 1.75 leading. Link overlay extends the title target over the card, with independent links that must remain reachable.

Hovering the LI alone does not change its transform; the nested `.project-inner` moves up 7px. Specify the correct transformed node. Keyboard focus-within has an equivalent lift when motion preference allows.

### Archive and writing

Archive is a real table with 40 rows and 5 headers. At 390px, employer and technology columns are hidden; year/title/link remain. No sorting/filter controls were observed.

Writing index has four card items. Tag index has six tags. Filtered listings reuse heading, date/tag, and article-link patterns, but are not identical to the homepage project grid.

Article container max-width 1000px and desktop 150px side padding produce a 700px reading measure. Paragraphs use 1.5 leading; subsection spacing is 60px above/30px below. Code wrappers scroll horizontally and use a subtly different navy from global cards. Diagnostic article images link to their public full-size images; those assets are references only, not a reuse inventory.

## Future data contracts

Recommended content models, not recovered application interfaces:

- Navigation item: label, route/anchor, optional new-context behavior.
- Experience: employer label, role, date range, employer URL, bullet list.
- Featured project: title, short description, technology list, media reference, links, alignment.
- Project card/archive row: year, title, organization, technologies, destination/source links.
- Article: slug, title, summary, published date, tags, licensed/original rich content.
- Tag: display label, URL slug, associated article references.

Do not seed a future app with the subject's personal identity, employment history, contact details, article prose, or proprietary images without separate authorization.
