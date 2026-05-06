# Cornerstone Tech — Website

Premium marketing site for **Cornerstone Tech**.
Slogan: _Built to last._

Stack:
- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Framer Motion**

---

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

### Other commands

```bash
npm run build   # production build
npm run start   # run production server
```

---

## Project structure

```
app/
  layout.jsx         # Root layout, fonts, metadata
  page.jsx           # Homepage composition
  globals.css        # Tailwind + custom CSS (caret, brand pulse, hero grid)

components/
  Navbar.jsx         # Sticky, blurs on scroll, mobile menu
  Hero.jsx           # Headline + CTAs + Code animation
  CodeAnimation.jsx  # VS Code light-mode typing animation
  Services.jsx       # 4 service cards
  Projects.jsx       # 6 project cards (grid)
  About.jsx          # Pillars + testimonial
  CTA.jsx            # "Ready to build something powerful?"
  Footer.jsx         # Brand, link groups, legal
  Reveal.jsx         # Fade-in-on-scroll wrapper
```

---

## The hero animation (`CodeAnimation.jsx`)

A faithful light-mode VS Code mock: traffic-light chrome, activity bar, file
explorer, tabs, gutter, and status bar. The editor cycles through three phases:

1. **Typing** — characters type at a natural cadence (with longer pauses on
   newlines and semicolons), with a blinking caret.
2. **Highlight** — once typing finishes, `"Cornerstone Tech"` pulses with a
   soft gold halo.
3. **Brand** — the code fades and the brand name appears large, centered,
   with `Built to last` underneath. After a beat, the loop restarts.

Tokenization is hand-rolled (no syntax-highlighter dependency). Each token
stores its color class; the renderer slices tokens to the current typed count.

---

## Design tokens

Defined in `tailwind.config.js`:

| Token         | Value     | Notes                          |
| ------------- | --------- | ------------------------------ |
| `gold`        | `#C8A96A` | Primary accent                 |
| `gold-deep`   | `#A88847` | Headline gradient stop         |
| `ink`         | `#111111` | Body text / primary surface    |
| `canvas`      | `#F7F7F7` | Light section background       |
| `panel`       | `#F3F3F3` | VS Code panel background       |
| `rule`        | `#E8E8E8` | Hairline borders               |

Fonts are loaded via `next/font/google`: **Inter** (sans) and **JetBrains
Mono** (mono / editor).

---

## Notes

- Fully responsive, mobile-first. The activity bar and explorer hide on
  small screens so the editor still reads cleanly.
- Animations are intentionally subtle: short distances, soft easing
  (`[0.22, 1, 0.36, 1]`), and `viewport={{ once: true }}` so nothing
  re-triggers as the user scrolls back up.
- No external icon library — all icons are inline SVG.
