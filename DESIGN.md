# Gesso design system

Binding rules for every UI ticket. `design/tokens.css` holds the exact values and `design/preview.html` shows them in use. If this file and the tokens disagree on a value, the tokens win.

## Where it comes from

The visual language follows gdgsiliguri.com, which uses Material 3 Expressive: thin type against very heavy type, large soft corners with one tight corner, scalloped shapes, tonal color, and springy motion.

Gesso changes three things on purpose:
- **Palette:** ultramarine and ochre instead of GDG green. Never use GDG's colors, logo, illustrations, or copy.
- **Surfaces:** true neutral grays, because tinted backgrounds change how a painting's colors look.
- **Added components:** forms, chat, dialogs, and artwork views, which the reference pages we reviewed did not show.

## Principles

1. **The painting wins.** Expressive styling belongs to navigation, headings, actions, and empty states. It goes quiet around artwork.
2. **One loud thing per screen.** One hero title or one feature panel, not several.
3. **Contrast through weight.** Emphasize with thin against heavy type before adding color.
4. **Tone, not lines.** Separate areas with surface tones. Avoid borders and shadows on resting cards.

## Tokens

Tokens are CSS variables prefixed `--gs-`. The same file maps them to Tailwind 4, so `--gs-primary` is `bg-primary` or `text-primary`, `--gs-radius-card` is `rounded-card`, and `--gs-text-section` is `text-section`. Import it after Tailwind in the global stylesheet:

```css
@import "tailwindcss";
@import "../../design/tokens.css";
@custom-variant dark (&:where(.dark, .dark *));
```

Load Urbanist and Manrope with `next/font/google`, using the variables `--font-urbanist` and `--font-manrope` on `<html>`. Dark theme is the `dark` class on `<html>`.

To add or change a token, edit `design/tokens.css`, update `design/preview.html`, and update this file in the same change.

## Color

| Role | Light | Dark | Use |
|---|---|---|---|
| `primary` | #2F44B5 | #BBC3FF | Main action, active state, links |
| `primary-container` | #D7DAFF | #2439AB | Feature panel, open accordion |
| `secondary-container` | #E0E1F6 | #444656 | Selected navigation item |
| `tertiary-container` | #FFD88C | #5C4200 | Small highlights: availability, avatar fallback |
| `error` | #BA1A1A | #FFB4AB | Errors and destructive actions |
| `surface` | #F9F9F9 | #131313 | Page background |
| `surface-container` | #EEEEEE | #1F1F1F | Cards, navigation |
| `surface-container-highest` | #E2E2E2 | #353535 | Neutral buttons |
| `on-surface` | #1B1B1B | #E2E2E2 | Main text |
| `on-surface-variant` | #47464B | #C8C5CB | Secondary text |
| `outline` | #77767C | #919095 | Field and chip borders |
| `outline-variant` | #C8C5CB | #47464B | Dividers only |

The token file has the remaining roles.

- Put text on a fill only with its partner: `on-primary` on `primary`, `on-primary-container` on `primary-container`. These pairs are checked for WCAG AA.
- `*-container` roles are fills, never text or icon colors.
- Never signal state with color alone; add text or an icon.
- No gradients.

## Typography

**Urbanist** is for headings, buttons, and card titles. **Manrope** is for body text, labels, fields, and navigation.

| Style | Size token | Font and weight | Line height | Tracking |
|---|---|---|---|---|
| Hero title | `text-hero` | Urbanist 200 + 900 | 0.82 | -0.06em |
| Page title | `text-page` | Urbanist 200 + 900 | 0.88 | -0.05em |
| Section title | `text-section` | Urbanist 200 + 900 | 0.88 | -0.05em |
| Lead | `text-feature` | Urbanist 300 + 800 | 1.15 | -0.02em |
| Card title | `text-card` | Urbanist 800 | 1.1 | -0.01em |
| Item title | `text-item` | Urbanist 700 | 1.3 | 0 |
| Body | `text-body-lg`, `text-body` | Manrope 400 | 1.6 | 0 |
| Label | `text-label` | Manrope 600 to 700 | 1.4 | 0 |
| Eyebrow | `text-eyebrow` | Manrope 700, uppercase | 1.4 | 0.14em |

- **The signature:** a short heading with light words and one heavy word or phrase, as in "Fresh **paint**". The heavy part carries the meaning. In a hero title it may also be `primary`.
- Use weight 200 only at 44px and above, and weight 300 only at 19px and above.
- Never split weights in user content. Artwork titles and artist names use a single weight.
- Headings use sentence case. Each page has one `h1`.

## Shape

| Token | Value | Use |
|---|---|---|
| `radius-joint` | 10px | Tight corner, and inner corners of joined items |
| `radius-field` | 16px | Text fields |
| `radius-media` | 26px | Images inside cards (36px card minus 10px padding) |
| `radius-card` | 36px | Cards |
| `radius-feature` | 48px | Dialogs, large cards |
| `radius-hero` | 64px | Feature panels |
| `radius-full` | 9999px | Pills |

- **One tight corner:** cards use 36px on three corners and 10px at the bottom left.
- **Joined items:** related buttons or rows sit 4px apart, with full outer corners and 10px inner corners.
- **Nested corners:** inner radius equals outer radius minus padding.
- **Expressive shapes:** `--gs-shape-cookie`, `sunny`, `clover`, `arch`, and `circle`, applied with `clip-path`. Use them for avatars, icon backings, and decoration. Never clip a painting or a text container.
- The shapes share a point count, so they can morph into each other with a `clip-path` transition.
- `clip-path` also hides focus outlines. Clip an inner element, never the focusable one.

## Layout

- Content is at most 1280px wide with `page-gutter` at the sides.
- Use `space-section` between page sections, 28px from a heading to its content, and `gap-grid` between cards.
- Breakpoints: 600px and 900px. Start from mobile.
- Card grids use `repeat(auto-fill, minmax(min(100%, 280px), 1fr))`.
- Use logical properties such as `padding-inline`.

## Motion

| Purpose | Easing | Duration |
|---|---|---|
| Press and hover on small controls | `ease-spatial-fast` | 350ms |
| Cards, shape changes, accordions | `ease-spatial` | 500ms |
| Large panels and page entrances | `ease-spatial-slow` | 650ms |
| Color, opacity, shadow | `ease-effects` | 200ms |

- Movement, size, and corners may overshoot. Color and opacity never do.
- Buttons scale to 1.03 on hover and 0.97 on press. Linked cards rise 6px, gain `shadow-lifted`, and their tight corner opens to 36px.
- Reveal a section once at most. Content must be visible without JavaScript.
- With `prefers-reduced-motion`, spatial durations become 0. Disable looping and scroll-driven motion too.

## Icons

Material Symbols Rounded, 24px, weight 400. Icon-only buttons need an `aria-label`; decorative icons need `aria-hidden="true"`. Never use emoji as icons.

## Components

**Navigation.** Floating pill, sticky 12px from the top, 64px tall, translucent `surface-container` with a 22px blur. Items are 44px tall, and the current one is filled with `secondary-container` and marked `aria-current="page"`. Below 900px, the main destinations move to a bottom bar with icons and labels.

**Buttons.** Pills in Urbanist 800, 48px tall, or 64px for a hero action.

| Variant | Fill | Use |
|---|---|---|
| Primary | `primary` | The main action, once per view |
| Neutral | `surface-container-highest` | Everything else |
| Text | none, `primary` label | Low-priority actions |
| Destructive | `error` | Only where the deletion is confirmed |

While loading, keep the button's width and prevent a second submit.

**Joined group.** Used for a primary and secondary action, filters, and previous/next. The selected filter becomes a full `primary` pill with `aria-pressed="true"`. Action pairs stack below 600px.

**Card.** `surface-container`, 24px padding, one tight corner, no border, no resting shadow. If the whole card is a link, put no other controls inside that link.

**Artwork card.** A card with 10px padding, image first, then title, artist, medium, and size. Thumbnails may crop and use `radius-media`. Never place text, badges, or color over the image.

**Artwork detail.** The painting is uncropped, square-cornered, and on plain `surface`, with no tint, shadow, shape, or animation. Details and actions sit beside it, or below it on mobile. No feature panel on this page.

**Feature panel.** `primary-container`, `radius-hero`, one faint cookie shape cut off by a top corner. At most one per page, and never beside artwork.

**Avatar.** Cookie shape, 44px by default. The fallback is an initial on `tertiary-container`.

**Chip.** 32px tall with an `outline` border. Availability uses a `tertiary-container` fill. Interactive chips need a 44px touch area.

**Text field.** Visible label above, 56px tall, `radius-field`, `outline` border on `surface-container-lowest`. Errors use a 2px `error` border plus a message linked with `aria-describedby`. Placeholders never replace labels.

**Chat.** Bubbles have 24px corners and one tight corner on the sender's side, 4px apart. Sent messages use `primary`; received ones use `surface-container-high`. Shared artwork always sits on `surface-container-high`, whoever sent it.

**Accordion.** 76px rows, 6px apart. The open row becomes `primary-container` and its plus icon rotates 45 degrees.

**Dialog.** `surface-container-high`, `radius-feature`, 28px padding. Trap focus, close on Escape, and return focus to the trigger. Below 600px it becomes a bottom sheet.

**Snackbar.** `inverse-surface` pill with at most one action. Announce it with `role="status"`.

**Empty state.** One expressive shape, a signature heading, one sentence, and one action.

**Loading.** Skeletons in `surface-container` that match the final layout. Reserve each image's real aspect ratio.

## Writing

Short, warm, and plain. Buttons name the action: "Upload painting", not "Submit". Errors say what happened and how to fix it.

## Accessibility

- WCAG 2.2 AA in both themes.
- Touch targets are at least 44 by 44px.
- Keep the 3px `primary` focus outline from the tokens file.
- Everything works by keyboard and at 200% zoom.
- Artwork images use the artist's alt text, falling back to title, artist, and medium.

## Never

- Hardcoded colors, radii, fonts, or timings
- A second icon set, font, or component library
- Filters, overlays, or tints on paintings
- Borders plus shadows on the same resting card
- Expressive shapes around text

## UI ticket checklist

- [ ] Only design tokens used, with no hardcoded values
- [ ] Existing components reused, or a new one added to this file and `design/preview.html`
- [ ] Checked in a browser in light and dark themes
- [ ] Checked at 390px, 768px, and 1280px with no horizontal scroll
- [ ] Hover, focus, pressed, disabled, loading, empty, and error states covered where they apply
- [ ] Keyboard, labels, and reduced motion checked
- [ ] Paintings uncropped in detail view and free of overlays everywhere

## Ticket template

```
UI: follow DESIGN.md and complete its checklist.
Screen or component:
Components to reuse:
States needed:
Anything that differs from DESIGN.md, and why:
```
