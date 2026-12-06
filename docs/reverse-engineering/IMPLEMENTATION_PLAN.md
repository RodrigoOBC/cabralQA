# Implementation plan — approval required

**Status: not started.** This document describes possible future work only. No frontend implementation, dependency installation into the application, asset reuse, or framework choice is authorized by this analysis.

## Gate 0 — obtain approval and define rights

Ask the user to approve:

- Scope: homepage only, portfolio/archive, or all writing/tag/error routes.
- Goal: faithful reference behavior versus an original portfolio inspired by the patterns.
- Approved framework, rendering strategy, hosting target, and supported browsers.
- Content ownership and replacement identity/contact information.
- Licensed fonts or approved substitutes; original/authorized image and icon assets.
- Whether to preserve or correct the observed breakpoint and accessibility quirks.
- Whether writing content, analytics, and offline support belong in scope.

**Exit condition:** explicit implementation approval with the above decisions resolved. Do not infer permission from this plan.

## Stage 1 — foundation and content model

1. Inspect the destination application and its instructions; this workspace currently has no root frontend scaffold.
2. Agree the stack before scaffolding. Reproduce observable behavior, not outdated dependency versions.
3. Review `design-tokens.json`: preserve original values as reference; choose intentional semantic roles.
4. Establish type/spacing/layout/motion conventions and accessible global styles.
5. Define records for navigation, experience, featured projects, secondary projects, archive rows, posts, and tags.
6. Supply authorized original copy and media. Treat screenshots as research references, never as downloadable production assets.

**Acceptance:** licensed typography/media decisions documented; app builds in the chosen environment; no subject personal data silently seeded.

## Stage 2 — shared shell

Implement header, desktop navigation, compact menu, social placement, footer, link/action variants, and section headings.

Behavior requirements:

- Top/header-scroll/upward-scroll states match the approved reference behavior.
- Menu uses expanded/control attributes, focus management, Escape, scroll lock, and reliable focus restoration.
- Focus is visible and content remains usable without motion.
- Avoid copying the blank technical offline route into product navigation.

**Acceptance:** keyboard-only navigation works at 1440, 768, and 390px; drawer background cannot receive unintended focus/pointer actions.

## Stage 3 — portfolio content

Recommended dependency order:

1. Hero and biography/skills.
2. Tinted media/frame component using authorized images.
3. Experience tabs, selected indicator, associated panels, keyboard model.
4. Featured project composition and responsive overlay transformation.
5. Small project card and expansion control.
6. Contact CTA.
7. Archive table and approved compact metadata presentation.

**Acceptance:** five-state tab fixture works; one visible panel; expansion is reversible; independent card links remain reachable; no layout overflow.

Card count and employer count in production should follow approved content, not blindly copy the subject's records. Reference QA fixtures can match the observed 6/14 and 5-state structures without copying personal content.

## Stage 4 — writing templates, if approved

Build index, breadcrumb, post card, tag index/list, article header/rich text, code panel, and custom error page. Generate slug/tag relationships from approved content.

Reference coverage: four article structures; six tag listing routes; code-heavy and image-heavy article variants. Preserve functional source semantics while using new content.

**Acceptance:** direct navigation and browser refresh work on all approved paths; tags resolve consistently; code scroll is local; article images have useful alternatives and proper rights.

## Stage 5 — motion and progressive enhancement

1. Implement shared 250ms easing and intentional 300ms entry transitions where appropriate.
2. Choose a lightweight reveal strategy only if needed; IntersectionObserver is a proposal, not a confirmed original dependency requirement.
3. Keep underlying content visible by default, then progressively enhance reveals.
4. Add hover/focus equivalence; transform the card inner wrapper rather than the reveal wrapper.
5. Under reduced motion, remove reveals, nonessential lifts, and smooth scrolling.
6. Tune header scroll behavior from approved UX; original exact trigger/deadband is not established.

**Acceptance:** no motion-induced hidden content, layout jump, or keyboard regression; reduce mode is independently verified after reload.

## Stage 6 — verification and hardening

| Test group | Minimum checks |
|---|---|
| Routes | Every approved route loads directly; actual missing path returns HTTP 404 |
| Viewports | 1440×900, 1920×1080, 768×1024, 390×844, 375×812 |
| Boundaries | 480/481, 600/601, 768/769, 1080/1081; 320px reflow |
| States | Every tab; collapsed/expanded grid; menu open/closed; header top/down/up |
| Inputs | Keyboard, touch-capable browser, focus-within, Escape, Enter/Space |
| Motion | Normal/reduced preference; slow/failed JS and media |
| Accessibility | Automated scan + screen-reader/manual review; zoom and contrast |
| Media | Responsive variants, dimensions, lazy behavior, rights, alternatives |
| Delivery | Browser console, route headers, metadata/canonical/sitemap, chosen build |

Visual comparisons should use equal viewport sizes, loaded fonts/media, and settled animation states. Compare section-by-section against the screenshot index; distinguish genuine layout differences from stitched fixed-header artifacts and intentional content changes.

**Exit condition:** agreed differences documented, tests pass, authorized build succeeds, no blocking accessibility defects.

## Risks and decisions

- Font substitution changes text metrics and wrapping; approve it before claiming pixel-level fidelity.
- Exact reveal trigger/stagger timings and initial loader duration remain unknown; remeasure or choose documented alternatives.
- Archive metadata loss and the 1080px grid discontinuity should be explicit product decisions.
- The original writing “Dark Mode Toggle” article is content, not a feature requirement.
- Public visibility does not grant asset or personal-data reuse rights.
- No duration/cost estimate is provided until scope, stack, assets, and fidelity are approved.

## Proposed sign-off request

“Do you approve starting implementation? If so, which routes, technology stack, content/assets, and intentional accessibility/responsive changes should be included?”
