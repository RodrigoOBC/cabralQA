"""Normalize inspection evidence into documentation artifacts; no app changes."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    result = json.loads((ROOT / "evidence" / name).read_text())
    return json.loads(result) if isinstance(result, str) else result


def write_json(name, value):
    (ROOT / name).write_text(json.dumps(value, indent=2) + "\n")


home = load("home-design.json")
rules = load("style-rules.json")
write_json("evidence/style-rules.json", rules)
variables = home["customProperties"]
tokens = {
    "$schemaDescription": "Research token inventory, not an application configuration or asset license.",
    "metadata": {
        "url": home["url"],
        "capturedAt": home["capturedAt"],
        "status": "observed values; semantic mapping is analyst interpretation",
        "sources": ["evidence/home-design.json", "evidence/style-rules.json", "evidence/responsive.json", "evidence/interactions.json"],
        "scope": "Homepage global primitives plus measured article code/reading primitives.",
    },
    "sourceCustomProperties": variables,
    "colors": {k[2:]: v for k, v in variables.items() if k in {
        "--dark-navy", "--navy", "--light-navy", "--lightest-navy", "--navy-shadow",
        "--dark-slate", "--slate", "--light-slate", "--lightest-slate", "--white",
        "--green", "--green-tint", "--pink", "--blue"
    }},
    "semanticMapping": {
        "status": "analyst mapping, not source token names",
        "background": "--navy",
        "surface": "--light-navy",
        "heading": "--lightest-slate",
        "body": "--slate",
        "secondaryText": "--light-slate",
        "accent": "--green",
        "divider": "--lightest-navy",
    },
    "typography": {
        "sans": variables["--font-sans"],
        "mono": variables["--font-mono"],
        "sizes": {k[5:]: v for k, v in variables.items() if k.startswith("--fz-")},
        "bigHeading": "clamp(40px, 8vw, 80px)",
        "mediumHeading": "clamp(40px, 8vw, 60px)",
        "numberedHeading": "clamp(26px, 5vw, 32px)",
        "bodyLineHeight": 1.3,
        "loadedFaces": [f for f in home["fonts"] if f["status"] == "loaded"],
        "licensing": "Observed font names only; font binaries not copied. Obtain licenses or choose substitutes.",
    },
    "spacing": {
        "status": "observed component values, not a proven universal spacing scale",
        "sectionVertical": {"desktop": "100px", "max768": "80px", "max480": "60px"},
        "mainHorizontal": {"desktop": "150px", "max1080": "100px", "max768": "50px", "max480": "25px"},
        "aboutGap": "50px",
        "projectGridGap": "15px",
        "featuredGridGap": "10px",
        "cardPadding": "32px 28px",
        "featuredDescriptionPadding": "25px",
        "numberedHeadingMargin": "10px 0 40px",
        "observedValues": {k: home["observedValues"][k] for k in ["marginTop", "marginBottom", "paddingTop", "paddingLeft", "gap"]},
    },
    "layout": {
        "mainMaxWidth": "1600px",
        "sectionMaxWidth": "1000px",
        "aboutMaxWidth": "900px",
        "experienceMaxWidth": "700px",
        "contactMaxWidth": "600px",
        "headerHeight": "100px",
        "scrolledHeaderHeight": "70px",
        "tabHeight": "42px",
        "tabWidthVariable": "120px",
        "actualTabWidthNote": "Desktop measured first tab 138.438px; variable is not a universal fixed width.",
        "projectGrid": "repeat(auto-fill, minmax(300px, 1fr))",
        "projectGridMax1080": "repeat(auto-fill, minmax(250px, 1fr))",
    },
    "borders": {
        "radius": "4px",
        "outlineButton": "1px solid #64ffda",
        "portraitFrame": "2px solid #64ffda",
        "focus": "2px dashed #64ffda",
        "focusOffset": "3px",
        "dividerHeight": "1px",
    },
    "shadows": {
        "card": "0 10px 30px -15px rgba(2,12,27,0.7)",
        "cardHover": "0 20px 30px -15px rgba(2,12,27,0.7)",
        "scrolledHeader": "0 10px 30px -10px rgba(2,12,27,0.7)",
        "smallButtonHover": "3px 3px 0 0 #64ffda",
        "largeButtonHover": "4px 4px 0 0 #64ffda",
    },
    "motion": {
        "transition": variables["--transition"],
        "easing": variables["--easing"],
        "entryTransition": "opacity 300ms cubic-bezier(0.645,0.045,0.355,1), transform 300ms cubic-bezier(0.645,0.045,0.355,1)",
        "entryDistance": "20px",
        "cardHoverTranslateY": "-7px",
        "smallButtonHoverTranslate": "-4px, -4px",
        "largeButtonHoverTranslate": "-5px, -5px",
        "reducedMotion": "Scroll-reveal attributes absent on reduced-motion reload; smooth scroll and some button transitions remain.",
    },
    "effects": {
        "headerBackground": "rgba(10,25,47,0.85)",
        "headerBackdropBlur": "10px",
        "menuContentFilter": "blur(5px) brightness(0.7)",
        "mobileFeaturedImageOpacity": 0.25,
        "portraitFilter": "grayscale(100%) contrast(1)",
    },
    "article": {
        "source": "evidence/article-design.json",
        "mainMaxWidth": "1000px",
        "desktopReadingWidth": "700px",
        "paragraphLineHeight": "30px",
        "subheadingSize": "30px",
        "subheadingMargin": "60px 0 30px",
        "codeBackground": "#112340",
        "codeForeground": "#a2aabc",
        "codeFontSize": "14px",
        "codeLineHeight": "21px",
        "codeWrapperPadding": "20px",
        "codeWrapperMargin": "32px 0",
        "codeOverflowX": "auto",
    },
    "breakpoints": {
        "maxWidths": ["480px", "600px", "768px", "1080px"],
        "otherObservedQueries": ["(min-width: 700px)", "(min-width: 768px)", "(max-height: 700px) and (min-width: 700px), (max-width: 360px)"],
        "note": "Boundary behavior tested separately; grid counts also depend on available container width.",
    },
}
write_json("design-tokens.json", tokens)

pages = load("pages.json")
lines = [
    "# Public page map", "",
    "Inspected 2026-12-05. Routes discovered through internal links, the public Gatsby chunk map, and bounded utility-route checks. This is the complete discovered graph, not proof that no undisclosed route exists.", "",
    "14 content routes, 2 utility routes, and 1 linked PDF endpoint verified. No external websites were crawled.", "",
    "| Requested path | Final URL path / status | Page family |",
    "|---|---|---|",
]
for page in pages:
    path = page["requestedPath"]
    family = ("Homepage" if path == "/" else "Project archive (40 rows)" if path == "/archive"
              else "Error" if path == "/404.html" else "Blank offline shell" if "offline" in path
              else "Tag index" if path == "/pensieve/tags/" else "Tag listing" if "/tags/" in path
              else "Writing index (4 posts)" if path == "/pensieve/" else "Article")
    lines.append(f"| `{path}` | `{page['url'].removeprefix('https://v4.brittanychiang.com')}` / {page['status']} | {family} |")
lines += [
    "", "## Linked non-HTML resource", "",
    "`/resume.pdf`: HEAD returned 200, `application/pdf`. Not downloaded or inspected; personal-document contents intentionally excluded.", "",
    "## Discovery and canonical limitations", "",
    "- Homepage links to `/archive`; Pensieve was found through the public chunk mapping and then followed recursively.",
    "- Tag index links to six tags; all article/tag links resolve within the above graph.",
    "- `/robots.txt` returned 200 but names the separate canonical domain `brittanychiang.com`.",
    "- On the v4 host, `/sitemap.xml`, `/sitemap-index.xml`, and `/sitemap-0.xml` returned 404.",
    "- `/404.html` itself returns 200; missing sitemap URLs return the same error-page design with HTTP 404.",
    "- The offline-shell URL is a blank public technical page, not portfolio content. Offline resilience was not tested.",
    "- The first root entry in `evidence/pages.json` was sampled during the initial loader. Use the settled homepage measurements in `evidence/home-design.json` instead.",
    "", "## Homepage topology", "",
    "| Order | Section / layer | Model |",
    "|---|---|---|",
    "| Overlay | Fixed header; desktop social/contact rails; mobile off-canvas navigation | Scroll-direction header; click-driven menu |",
    "| 1 | Hero: overline, identity heading, role statement, summary, course CTA | Initial entry transitions; links |",
    "| 2 | `#about`: numbered heading, biography, skills, portrait | Scroll reveal; portrait hover |",
    "| 3 | `#jobs`: numbered heading, 5-tab employer list, one visible panel | Click/keyboard-driven, not scroll-driven |",
    "| 4 | `#projects`: 3 alternating featured project compositions | Scroll reveal; link/image hover |",
    "| 5 | Other projects: 6 cards initially, 14 when expanded; archive link | Click expand/collapse; hover/focus-within lift |",
    "| 6 | `#contact`: overline, heading, copy, mail action | Scroll reveal; external mail-client action |",
    "| 7 | Footer attribution and repository statistics; mobile social row | Links |",
    "", "## Writing topology", "",
    "- Index: centered page heading/subtitle followed by four bookmark-style post cards with dates and linked tags.",
    "- Tags: breadcrumb to writing index, tag index or filtered article list, links to related tags/articles.",
    "- Article: back link, title, date/tags, rich text, section headings, inline links, code panels or images, shared footer.",
    "- Article code panel counts: clickable cards 1; dark mode 3; Docker 3; WordPress publishing 0. WordPress article contains linked diagnostic images.",
]
(ROOT / "SITE_MAP.md").write_text("\n".join(lines) + "\n")

screenshots = sorted((ROOT / "screenshots").glob("*.png"))
manifest = ["# Screenshot index", "", f"{len(screenshots)} PNG research captures. CSS-pixel viewport sizes; not physical-device tests.", "",
            "Full-page captures were scrolled to activate reveal/lazy content. A fixed header may appear at the current scroll position within a stitched capture; this is a capture artifact, not an extra in-flow header. Use viewport captures for header placement.", "",
            "Desktop route captures: 1440×900. Tablet: 768×1024. Mobile: 390×844. Homepage additionally includes 1920×1080 and 375×812.", "",
            "Screenshots contain incidental public identity/content for analysis only. No asset or personal-data reuse is authorized.", "",
            "| Capture | Reference |", "|---|---|"]
for image in screenshots:
    manifest.append(f"| `{image.name}` | [Open](screenshots/{image.name}) |")
(ROOT / "SCREENSHOTS.md").write_text("\n".join(manifest) + "\n")
print(f"Generated tokens, page map, and index of {len(screenshots)} screenshots.")
