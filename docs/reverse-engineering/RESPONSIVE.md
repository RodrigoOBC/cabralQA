# Responsive layout findings

Evidence: `responsive.json`, `additional-checks.json`, `pages.json`, and all three-width route screenshots.

## Tested matrix

| Viewport | Main homepage gutters | Hero type | About | Experience | Featured projects | Secondary grid |
|---|---|---|---|---|---|---|
| 1920×1080 | 150px inside max-1600 main | 80px | 3:2 columns | Vertical tabs beside panel | Alternating overlaps | 3 columns |
| 1440×900 | 150px | 80px | 3:2 columns | Vertical tabs beside panel | Alternating overlaps | 3 columns |
| 768×1024 | 50px | 61.44px | Stacked text/portrait | Still side-by-side | Text over dimmed full-card media | 2 columns |
| 390×844 | 25px | 40px, statement wraps | Stacked | Horizontal tabs above panel | Single full-width compositions | 1 column |
| 375×812 | 25px | 40px | Stacked | Horizontal overflow tabs | Single full-width compositions | 1 column |

Desktop navigation switches to menu control at **≤768px**, not only on phone widths. The side rails disappear in the compact layout; social links are available in the footer. Body type becomes 18px at ≤480px, otherwise 20px.

## Confirmed boundary behavior

| Boundary | Lower side | Upper side |
|---|---|---|
| 480 / 481px | 25px gutters, 18px body, compact featured padding | 50px gutters, 20px body |
| 600 / 601px | Experience inner block; horizontal tab row | Experience inner flex; vertical tab list |
| 768 / 769px | Menu shown, about stacked, featured text overlay, 50px gutters | Desktop navigation, about grid, featured overlap, 100px gutters |
| 1080 / 1081px | 100px gutters and 250px minimum project tracks | 150px gutters and 300px minimum tracks |

**Important non-monotonic grid behavior:** the boundary sample showed 3 project columns at 1080px but only 2 at 1081px. At that point both available content width and minimum track width change. This is observed behavior, not a measurement typo or a universal desktop rule. A future implementation should explicitly choose whether fidelity or a smoother transition is desired.

Additional source queries include min-width 700px for experience minimum height, a min-width 768px title rule overlapping the max-width 768px rules, and a short-height/very-small-width hero query. Their existence is confirmed; not every height combination was exhaustively tested.

## Per-page behavior

### Homepage

Portrait moves below text. The skills list remains compact. On phones, tablist width can span the viewport while the panel respects content gutters; it is a horizontally overflowing component, not a second page column.

Featured images are not simply moved above text. They become darkened backgrounds under the same-grid-area text. Description boxes lose their separate surface/shadow. Tech/link alignment becomes left-oriented.

### Archive

At desktop, all five columns are available: Year, Title, Made at, Built with, Link. At 390px, Made at and Built with are `display:none`; Year, Title, and Link remain. Forty rows are retained. Hiding columns is responsive disclosure loss rather than removal of project records.

### Writing index and tags

Desktop writing index uses a multi-column card arrangement; phone captures stack cards. Tag-index and filtered-result pages preserve normal link navigation and wrap headings/labels. They share global page padding but are separate templates from the homepage.

### Articles

Reading area narrows with global gutters; titles wrap. Code uses local `overflow-x:auto` on its wrapper instead of widening the page. Images scale to the reading column. Article desktop main is capped at 1000px, not the homepage's 1600px main cap.

### Error and offline shell

404 remains a centered number/message/home-action composition. The offline fallback is blank at all captured widths; it is not a designed offline notification.

## Overflow and test limits

Saved page samples showed document scrollWidth equal to clientWidth at the measured mobile state; no page-level horizontal overflow was detected in those samples. This does not prove absence at every width or zoom level. Scrollbar presence varies across states and can reduce CSS content width by around 10px in this environment.

No orientation-specific hardware behavior, touch hover emulation, 200–400% zoom, landscape phones, or real-device safe-area testing was performed. These remain implementation QA requirements.
