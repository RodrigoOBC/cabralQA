# Interaction and animation audit

Sources: `evidence/interactions.json`, `additional-checks.json`, `navigation.json`, `reduced-motion.json`, CSS rules, and state screenshots. The original implementation mechanism is only named where supported; a recommended alternative is not presented as a recovered fact.

## Verified interaction models

| Area | Trigger | Result |
|---|---|---|
| Header | Downward page scroll | Shrinks to 70px and translates above viewport |
| Header | Upward scroll away from top | Returns at 70px with shadow |
| Header | Return to top | 100px, no shadow |
| Experience | Tab click | Changes selected employer and visible panel |
| Experience | ArrowDown | Moves focus; selection remains until activation |
| Project grid | Show More / Show Less | 6 → 14 → 6 cards |
| Mobile menu | Menu click | Right panel opens, body scroll locks, underlying content dims/blurs |
| Mobile menu | Tab | Cycles through section links, resume, toggle, then wraps |
| Mobile menu | Escape | Closes panel and removes blur |
| Navigation | Section anchor | Same-document destination; CSS smooth scrolling is present |
| Contact | Mail link | Mail-client destination; not activated during audit |
| Writing | Article/tag/breadcrumb links | Route navigation; all discovered local routes inspected |

Experience content did **not** automatically change while scrolling. It must not be implemented as a scroll-driven timeline.

## Header measurements

Sampled sequence: y=0,1,10 retained 100px; y=50,100,200 produced 70px and `translateY(-70px)`; scrolling back to y=150 produced a visible 70px header; y=0 restored the original state.

Transition: 250ms, `cubic-bezier(.645,.045,.355,1)`. Scrolled shadow `0 10px 30px -10px rgba(2,12,27,.7)`. Backdrop blur 10px.

**Unknown:** exact JS trigger/deadband. The evidence brackets a change between the sampled 10px and 50px positions; it does not justify claiming an exact 50px threshold. Scroll direction and current position both matter.

## Hover/focus before and after

| Target | Rest | Hover / focus-equivalent CSS | Timing |
|---|---|---|---|
| Navigation link | Lightest-slate | Mint | 250ms shared easing |
| Small resume action | No translation/shadow | -4px/-4px; mint 3px offset shadow | 250ms |
| Large action | Outline, no offset | CSS specifies -5px/-5px; mint 4px shadow | 250ms |
| Inline link underline | Pseudo-element width 0 | Width 100%; measured inline link reached 112.984px | 250ms where no-preference permits |
| Portrait wrapper | No transform, base shadow | -4px/-4px; larger shadow | 250ms |
| Portrait image | Grayscale, multiply blend | Filter none, blend normal; offset frame shifts | CSS-confirmed |
| Featured image anchor | Mint background | Transparent background; image filter removed | 250ms |
| Project card inner | No transform, base shadow | `translateY(-7px)` and raised shadow | 250ms; lift under no-preference |
| Project title | Lightest-slate | Mint | 250ms |
| Social/contact rail links | Rest position | CSS specifies `translateY(-3px)` | Shared transition |

The representative hover sweep covered portrait, featured media, card/title, resume, navigation, and inline links. External destinations were not opened merely to test link clicks. CSS confirms some focus equivalents; not every outbound link received an individual keyboard/screen-reader audit.

## Entry and scroll animation

- Initial entry/loader is observable before settled homepage content; a fresh navigation can yield an incomplete early DOM snapshot. No exact overall loader duration is claimed.
- `.fadeup-enter` declares opacity .01 and +20px Y; active state opacity 1/Y=0, 300ms opacity/transform transitions.
- `.fadedown-enter` mirrors the 20px vertical offset; fade enter/exit styles declare 300ms opacity transitions.
- Scroll-revealed elements expose `data-sr-id` and inline opacity/transform styles. Fifteen marked homepage elements were observed under normal motion preference.
- An unrevealed element had opacity 0 and a matrix equivalent to +20px Y. Scroll sweeps expose the content before screenshots.
- A card's reveal-related transition includes 500ms opacity/transform alongside its 250ms interaction transition. Do not apply a 300ms CSS entry duration indiscriminately to all reveals.

**Inferred:** ScrollReveal-style behavior from `html.sr` and `data-sr-id`. Package/version and exact visibility thresholds were not established. `IntersectionObserver` appears in a public bundle, but that alone does not prove which feature uses it.

No positive evidence established parallax, scroll snapping, a carousel, or Lenis/GSAP/Framer Motion usage. These should not be added to an implementation plan as if confirmed dependencies.

## Reduced motion

A reload with `prefers-reduced-motion: reduce` produced:

- zero `data-sr-id` elements;
- visible about content at opacity 1;
- zero active Web Animations API animations at the sampled moment;
- **still** `scroll-behavior:smooth`;
- **still** a 250ms resume-button transition.

Conclusion: motion support is partial, not absent and not complete. Improve it by disabling nonessential smooth scroll and residual positional motion in reduce mode. “No active animations at one instant” is not proof that no transition can later run.

## Untested / bounded behaviors

- No email was sent and the PDF was HEAD-checked only.
- No real touch gesture, physical keyboard on a mobile device, browser-back scroll restoration, or offline simulation was performed.
- Drawer outside-click dismissal and section-link focus restoration need explicit follow-up; only click-open, focus cycling, and Escape-close were exercised.
- Exact tab animation timing and full scroll-reveal trigger thresholds remain unverified.
