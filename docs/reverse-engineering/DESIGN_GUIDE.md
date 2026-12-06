# Visual design guide

Primary evidence: [`home-design.json`](evidence/home-design.json), [`style-rules.json`](evidence/style-rules.json), [`article-design.json`](evidence/article-design.json), and screenshots. Values below are confirmed unless labeled otherwise.

## Art direction

Minimal, developer-oriented editorial presentation. Large empty areas separate dense work content. Navy surfaces, pale blue text, mint accents, thin rules, outline buttons, and line icons create hierarchy without gradients or a broad elevation system. Images have tinted monochrome treatments that reveal more natural color on hover.

There is no observed site-wide light/dark switch. The article titled “Dark Mode Toggle” describes a technique; its title is not evidence that the portfolio has that feature.

## Color system

| Source token | Value | Observed/intended role |
|---|---|---|
| `--dark-navy` | `#020c1b` | Darkest primitive; shadow-related palette |
| `--navy` | `#0a192f` | Page background |
| `--light-navy` | `#112240` | Project cards and description surfaces |
| `--lightest-navy` | `#233554` | Heading rules, selection, structural detail |
| `--navy-shadow` | `rgba(2,12,27,0.7)` | Elevation |
| `--dark-slate` | `#495670` | Muted structural/scrollbar detail |
| `--slate` | `#8892b0` | Main muted text and large role statement |
| `--light-slate` | `#a8b2d1` | Secondary content, project descriptions |
| `--lightest-slate` | `#ccd6f6` | Headings |
| `--white` | `#e6f1ff` | Strong emphasis; mobile featured titles |
| `--green` | `#64ffda` | Links, numbering, outlines, icons |
| `--green-tint` | `rgba(100,255,218,0.1)` | Defined translucent accent primitive |
| `--pink` | `#f57dff` | Defined primitive; no general UI role established |
| `--blue` | `#57cbff` | Defined primitive; no general UI role established |

Being defined is not proof of visible use. Semantic names such as “surface” in `design-tokens.json` are explicitly analyst mappings, not original variable names.

Additional article code colors: wrapper `rgb(17,35,64)` / `#112340`, code text `rgb(162,170,188)` / `#a2aabc`. The wrapper differs slightly from the global `--light-navy`; do not silently normalize the two as identical source values.

## Typography

**Sans:** `'Calibre','Inter','San Francisco','SF Pro Text',-apple-system,system-ui,sans-serif`  
**Mono:** `'SF Mono','Fira Code','Fira Mono','Roboto Mono',monospace`

Loaded faces observed: Calibre regular 400, medium 500, semibold 600; SF Mono regular 400. Additional italic/semibold faces are declared, but not all were loaded. WOFF2 and WOFF are self-hosted under hashed `/static/` URLs. Font licensing is not established and font binaries were not retained.

| Role | Size / leading | Notes |
|---|---|---|
| Hero introductory H1 | 16px / 17.6px at desktop | Mono, regular, mint; actual H1 is the introductory phrase |
| Hero identity | `clamp(40px,8vw,80px)`; 88px leading at 80px | Sans semibold; source H2 |
| Hero role statement | Same 40–80px scale; 72px leading at 80px | Muted slate; source H3, wraps on mobile |
| Numbered section heading | `clamp(26px,5vw,32px)` | 1.1 line-height; mint mono counter prefix |
| Large page heading | 80px at desktop | Archive and writing index |
| Article heading | `clamp(40px,8vw,60px)`; 66px desktop leading | Sans semibold |
| Article subsection | 30px / 33px | Margin `60px 0 30px` |
| Body | 20px / 26px; 18px / 23.4px at ≤480px | Global body |
| Article paragraphs | 20px / 30px at desktop | Separate rich-text rhythm |
| Featured title | `clamp(24px,5vw,28px)` | Sans semibold |
| Small-card title / body | 22px / 17px respectively | Distinct from global body size |
| Metadata/navigation | 12–16px mono | Tech lists, dates, tabs, links |
| Code blocks | 14px / 21px | Generic monospace computed on PRE |

Declared scale: 12, 13, 14, 16, 18, 20, 22, 32px. The layout also uses component-specific sizes and fluid clamps: it is not exclusively that scale.

## Containers and spacing

- Global main: 100% width, centered, maximum 1600px. Homepage has no top/bottom main padding; secondary pages use vertical padding.
- Normal sections: maximum 1000px. About: 900px; experience: 700px; contact: 600px.
- Main horizontal padding: 150px desktop, 100px at ≤1080px, 50px at ≤768px, 25px at ≤480px.
- Section vertical padding: 100px desktop, 80px at ≤768px, 60px at ≤480px.
- Hero: viewport-height-oriented flex composition, not a fixed 900px content block.
- Numbered heading margin: `10px 0 40px`; line begins after a 20px margin, 10px on narrower screens.
- About columns: `3fr 2fr`, 50px gap. Portrait wrapper maximum measured size: 300×300px.
- Featured projects: 12 equal grid tracks, 10px gaps, overlapping image/content; desktop project item bottom margin 100px.
- Card grid: 15px gaps, 50px top margin. Card padding `2rem 1.75rem` = 32px 28px with the inspected root size.
- Paragraph rhythm commonly 15px; rich-text article paragraphs use 20px vertical margins.
- Article main maximum 1000px includes 150px side padding, leaving a 700px desktop reading column.

These are component measurements, not proof of a universal 4px/8px spacing grid.

## Borders, surfaces, and elevation

| Pattern | Values |
|---|---|
| Shared radius | 4px |
| Outline action | 1px solid mint, transparent fill |
| Portrait frame | 2px solid mint; offset `top:14px; left:14px` |
| Heading separator | 1px height, lightest-navy |
| Keyboard focus | 2px dashed mint, 3px offset; some links use bespoke focus effects |
| Card resting shadow | `0 10px 30px -15px rgba(2,12,27,.7)` |
| Card hover shadow | `0 20px 30px -15px rgba(2,12,27,.7)` |
| Scrolled-header shadow | `0 10px 30px -10px rgba(2,12,27,.7)` |
| Small-button hover | Mint `3px 3px 0 0` shadow; translation -4px/-4px |
| Large-button hover | Mint `4px 4px 0 0` shadow; translation -5px/-5px |

Header background is `rgba(10,25,47,.85)` with `backdrop-filter:blur(10px)`. Mobile menu dims/blurs underlying content using `blur(5px) brightness(.7)`.

## Images, icons, and code

- Portrait: multiply blend with mint background, grayscale/contrast filter, decorative offset frame. Hover removes the image filter/blend treatment.
- Featured media: mint/navy layered tint with grayscale, contrast, and brightness adjustments; mobile media becomes a dim background with opacity .25.
- Responsive Gatsby image wrappers are observable; image/source variants and lazy attributes exist. No media files were retained for implementation.
- Icons are inline SVGs with line-art social, folder, bookmark, source, and external-link motifs. “Feather-like” is a visual description; a package dependency was not verified.
- Article code wrappers use 20px padding, 32px vertical margins, 4px radii, horizontal overflow, and optional language/file headings. No copy-to-clipboard control was observed.

For appearance/state relationships, see [INTERACTIONS.md](INTERACTIONS.md). For exact viewports and breakpoint discontinuities, see [RESPONSIVE.md](RESPONSIVE.md).
