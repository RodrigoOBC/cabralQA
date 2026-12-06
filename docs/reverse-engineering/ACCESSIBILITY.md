# Accessibility and usability review

This is a bounded manual/DOM review, **not** a complete WCAG audit. No automated conformance score, screen-reader pass, or universal browser result is claimed.

## Observed strengths

- First keyboard Tab exposed “Skip to Content”.
- Main/nav/header/footer semantics are present; note articles also contain their own non-global HEADER elements.
- Global focus styles specify mint dashed outlines; several interactive links use alternate hover/focus treatments.
- Tabs have roles, selected state, control relationships, hidden inactive panels, and arrow-key focus movement.
- Mobile menu focus cycles within toggle/links; Escape closes the menu and clears background blur.
- Many icon-only links have accessible labels (source/live/social link labels observed).
- Reduced-motion reload suppresses homepage reveal markers and leaves content visible.
- Code wrapper horizontal overflow avoids page-wide overflow in sampled mobile layouts.

## Confirmed issues and improvement opportunities

| Priority | Finding | Evidence | Recommendation |
|---|---|---|---|
| High | Menu toggle lacks `aria-expanded` in open and closed sampled states | `navigation.json`; opened button markup inspection | Expose expanded state and a stable `aria-controls` relationship |
| Medium | Reduced-motion mode retains smooth scroll and some 250ms button transitions | `reduced-motion.json` | Use instant scrolling and suppress nonessential positional effects under reduce |
| Medium | Page identity is not the homepage H1; H1 is the small introductory phrase, identity H2, role statement H3 | `home-design.json` heading/DOM inspection | Make the page identity the primary heading; preserve visual styling independently |
| Medium | Archive mobile layout hides organization and technologies with no observed disclosure control | `pages.json` mobile header display values | Provide an accessible details view or deliberate alternate mobile presentation |
| Medium | Writing section is absent from observed primary navigation | Header links; Pensieve discovered through chunk metadata | Add an intentional writing entry if the section should be discoverable |
| Medium | Near 1080px the project grid can lose a column when viewport grows by 1px | `additional-checks.json` | Use coherent container/track breakpoints unless fidelity explicitly requires this quirk |
| Medium | Robots points to another host and v4 sitemap endpoints return 404 | `navigation.json` | Align public discovery metadata with the intended versioned host |
| Low | Code blocks have local horizontal overflow without observed copy controls | Article DOM/captures | Consider labeled, keyboard-accessible scrolling regions and optional copy actions |
| Low | A blank public offline-shell route offers no explanation | Offline-shell captures | Do not expose this as a user-facing offline experience; design an actual fallback if needed |

The heading issue is an information-architecture recommendation, not an automatic WCAG failure solely because H2/H3 are visually larger.

## Contrast checks

Calculated using WCAG sRGB relative luminance on extracted opaque color pairs:

| Foreground / background | Ratio |
|---|---:|
| Slate `#8892b0` / navy `#0a192f` | 5.69:1 |
| Light slate `#a8b2d1` / light navy `#112240` | 7.50:1 |
| Lightest slate `#ccd6f6` / navy | 12.17:1 |
| Mint `#64ffda` / navy | 14.13:1 |
| Dark slate `#495670` / navy | 2.39:1 |

The first four opaque combinations pass 4.5:1 for normal text. Dark-slate is a defined structural color; its low ratio is **not** evidence that an actual text element fails. Validate its real uses, syntax colors, opacity states, image overlays, and component boundaries separately. These calculations are not a whole-site contrast certification.

## Follow-up checks before release

1. NVDA/Firefox and VoiceOver/Safari reading order, drawer announcement, tab activation, and link names.
2. Focus return after Escape, outside-click close, and section navigation; background inertness while drawer is open.
3. Enter/Space tab activation and horizontal arrow behavior in the mobile tab row; selected-tab visibility when scrolled.
4. 200–400% zoom, 320px reflow, long titles, landscape orientation, touch target dimensions.
5. All source/live/card-overlay links remain independently keyboard reachable; no overlay intercepts neighboring actions.
6. Native table scope/caption semantics and a nonvisual path to hidden mobile metadata.
7. Meaningful image alternatives versus decorative/placeholder images. Some Gatsby image nodes have empty alternatives; do not treat those counts alone as failures without wrapper context.
8. Initial loader/reveal behavior with JavaScript disabled, slow networks, and failed media; avoid invisible content traps.
9. Analytics/consent/privacy requirements, external-link behavior, and broken outbound destinations.
10. Automated accessibility scan followed by manual verification; do not substitute a tool score for these checks.
