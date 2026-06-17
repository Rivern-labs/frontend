# Jolly AI — Design System

Generated from the codebase at `C:\Users\mailt\Documents\Romit\Legal\app`

## Product

Jolly AI is a Perplexity-style legal-tech front-end: an AI-powered legal research and drafting assistant. Users ask legal questions, get sourced answers, draft documents from templates, manage prompts from a library, and configure connectors/skills/workflows — all in a single-page application with a sidebar-driven layout.

## Brand

- **Name:** Jolly AI
- **Tagline (implied):** Legal Intelligence
- **Aesthetic:** Professional, calm, gold-accented dark-first UI. Borrows the clean layout density of Perplexity but with warmer, legal-industry tones (navy + gold instead of cool purple).
- **Target users:** Legal professionals, solo practitioners, in-house counsel, law students.

## Design Principles

1. **Information density, not clutter.** Sidebar handles navigation and thread management. Main content is single-column, max-width 720px for readability. Sources panel slides in from the right when needed.
2. **Gold as the signal color.** Gold (#C8A96E / #D4A853) is used sparingly — focus borders, hover states, active indicators, badges, and the primary CTA (auth submit). It carries meaning: premium, trusted, legal authority.
3. **Guest-first, auth-gated.** First visit shows a clean home view with zero history. The auth overlay only appears when the user submits their first query. Authentication is a gate, not a wall.
4. **Segmented customization.** Connectors, Skills, and Workflows are separate modal surfaces accessed from the sidebar Customize section — not settings. Settings is a full-page overlay for account/profile/preferences.
5. **Dark theme by default.** The app ships in dark mode (`#app.dark-theme`). Light theme tokens exist but are not the primary path.

---

## Color System

### Light Theme (`:root` — default HTML)

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#ffffff` | Page / content background |
| `--bg-secondary` | `#f8f9fc` | Cards, section backgrounds |
| `--bg-tertiary` | `#f0f2f7` | Inputs, subtle surfaces |
| `--bg-sidebar` | `#fafbfc` | Sidebar panel |
| `--bg-search` | `#ffffff` | Search bars |
| `--bg-hover` | `#f0f2f5` | Hover state |
| `--bg-active` | `#eef0f5` | Active nav item |
| `--text-primary` | `#1a1f36` | Headings, body |
| `--text-secondary` | `#5b6178` | Body text |
| `--text-tertiary` | `#8e93aa` | Captions, meta |
| `--text-quaternary` | `#b0b5c9` | Placeholder, disabled |
| `--accent-primary` | `#1e3a5f` | Deep navy — buttons, emphasis |
| `--accent-secondary` | `#2d5a8e` | Lighter navy — hover |
| `--accent-gold` | `#c8a96e` | Primary accent — focus, active, CTAs |
| `--accent-gold-light` | `#e8d5a8` | Light gold border |
| `--accent-gold-bg` | `#fdf8ee` | Gold-tinted background |
| `--border-color` | `#e6e8ef` | Default borders |
| `--border-light` | `#f0f1f5` | Subtle dividers |
| `--border-focus` | `#c8a96e` | Focus ring |

### Dark Theme (`#app.dark-theme`)

| Token | Value |
|-------|-------|
| `--bg-primary` | `#0d1117` |
| `--bg-secondary` | `#161b22` |
| `--bg-tertiary` | `#1c2333` |
| `--bg-sidebar` | `#0d1117` |
| `--bg-search` | `#161b22` |
| `--bg-hover` | `#1c2333` |
| `--bg-active` | `#1c2538` |
| `--text-primary` | `#e6edf3` |
| `--text-secondary` | `#8b949e` |
| `--text-tertiary` | `#6e7681` |
| `--text-quaternary` | `#484f58` |
| `--accent-gold` | `#d4a853` |
| `--border-color` | `#21262d` |

The dark theme follows GitHub-dark-inspired backgrounds (muted navy-blacks) with warmer gold accents. Navy primary becomes slightly lighter to maintain contrast.

---

## Typography

### Font Stack

| Role | Font | Fallback |
|------|------|----------|
| UI / Body | `DM Sans` | `-apple-system, BlinkMacSystemFont, sans-serif` |
| Code / Citations | `JetBrains Mono` | `monospace` |

### Sizes

| Token | Rem | px (approx) | Usage |
|-------|-----|-------------|-------|
| `.hero-title` | 2.6rem | 39px | Home hero heading |
| `.library-title` | 1.5rem | 22.5px | Section titles |
| `.auth-title` | 1.4rem | 21px | Auth modal heading |
| Body | 1rem | 15px | Base (html font-size: 15px) |
| `.nav-item` | 0.9rem | 13.5px | Sidebar navigation |
| `.message-content` | 0.92rem | 13.8px | Chat response body |
| `.thread-item` | 0.82rem | 12.3px | Thread list items |

### Weights

- 300 (light) — rarely used
- 400 (regular) — body, thread items
- 500 (medium) — nav items, buttons
- 600 (semibold) — active nav, headings, labels
- 700 (bold) — hero, section titles, emphasis

---

## Layout

### App Shell

```
┌──────────────────────────────────────────────────────┐
│  Sidebar (280px)  │  Content Area (flex: 1)          │
│                   │  ┌──────────────────┬──────────┐ │
│  Logo + toggle    │  │  Main View       │ Sources  │ │
│  ─────────────── │  │  (home/thread/    │ Panel    │ │
│  Nav: Home        │  │   draft/library)  │ (340px)  │ │
│       Library     │  │                   │          │ │
│       Draft       │  │                   │          │ │
│  ─────────────── │  │  Search bar       │ hidden   │ │
│  Customize:       │  │  Suggested cards  │ by       │ │
│    Skills (5)     │  │  Threads/messages │ default  │ │
│    Connectors (32)│  └──────────────────┴──────────┘ │
│    Workflows      │                                   │
│  ─────────────── │                                   │
│  Spaces           │                                   │
│  Threads          │                                   │
│  ─────────────── │                                   │
│  New Thread btn   │                                   │
│  User card        │                                   │
└──────────────────────────────────────────────────────┘
```

### Key Layout Rules

- **Sidebar:** 280px fixed, collapses to 56px icon-only panel. Transition on width, not transform.
- **Content area:** `flex: 1; min-width: 0`. Hosts one `.view` at a time (absolute positioned within).
- **Sources panel:** 340px, slides in/out via width transition (`width: 0` → `340px`). Does not overlap content.
- **Overlays (z-index stack):**
  - 100: Modals (skills/connectors/workflows)
  - 200: Settings page, Share overlay
  - 300: Auth overlay (highest)
- **Sidebar user menu / notification panel:** `position: absolute; bottom: 104px` within sidebar, not fixed.

---

## Components

### Sidebar (`.sidebar`)

| State | Width | Behavior |
|-------|-------|----------|
| Expanded | 280px | Full labels, thread list, user card |
| Collapsed | 56px | Icon-only, hides text via `display: none` |
| Mobile | Full-width overlay | Triggered by hamburger, overlay behind |

Toggle button is `position: absolute; right: 12px` — removed from flex flow so it never shifts the logo. Hidden by default, visible on sidebar hover (`opacity: 0 → 1`).

### Navigation Items (`.nav-item`)

- 40px tall, `border-radius: 10px`.
- Active state: `background: var(--bg-active); font-weight: 600;` with full-width highlight.
- Icon 18px, gap 10px to label.

### Search Bars

Two variants — home search (hero center) and thread search (sticky bottom bar). Both share:
- `max-width: 680px`, `border-radius: 20px`, `border: 1.5px solid var(--border-color)`.
- Focus state: gold border + gold glow (`--shadow-glow`).
- Send button: 36×36px navy square with white arrow icon.

### User Card (`.user-card`)

- 54px tall, shows avatar (34px circle), name, plan badge ("Enterprise" in gold), settings gear.
- When signed out: avatar shows "?", name shows "Sign Up", plan shows "Create account".
- Click toggles user menu (dropdown above card) or auth overlay (if signed out).

### Notifications (`.notif-panel`)

- Bell icon in sidebar header with gold badge count.
- Dropdown panel: 320px wide, absolute-positioned above the bell.
- Unread items get a subtle gold-tinted background.
- "Mark all as read" in the footer.

### Suggested Cards (`.suggested-card`)

- 2-column grid, each card is 44px tall with icon + label.
- Hover: background + border change, cursor pointer.
- Click fills search input and triggers query.

### Messages (`.message`)

- Max-width 720px, centered, separated by light bottom borders.
- User avatar: navy circle with white initial.
- Assistant avatar: gold background + gold border.
- Citations: inline pill-style superscript numbers, gold-toned, clickable.

### Draft View (`.draft-content`)

- Centered, max-width 800px.
- Template grid: 2-column, cards with icon + name + description + category tag.
- Back button, form fields, output panel shown/hidden as user progresses.
- Template icons use emoji (not SVG — intentional differentiation from the rest of the app).

### Library View (`.library-view`)

- Grid of prompt cards, `auto-fill, minmax(220px, 1fr)`.
- 4 sections: Legal Research, Contract Analysis, Sales & Business, Compliance & Regulation.
- 14 total cards, each with gold SVG icon, title, and description.
- Click → navigates to home, fills search input, triggers query.

### Auth Overlay (`.auth-overlay`)

- Fixed modal, max-width 420px, centered, z-index 300.
- Logo + title + social buttons (Google, Apple) + email/password form.
- Toggle between Login / Signup via link at bottom.
- OTP verification step: 6-digit code inputs (44×50px each), auto-focus, backspace navigation, paste support.
- Debug box shows generated OTP (placeholder until real email delivery).
- "X" close button discards any pending query and returns to home.

### Modals (`.modal`)

- Fixed overlay, centered, max-width 460px, max-height 80vh.
- Standard header (title + close), body, footer pattern.
- Used for: Skills, Connectors, Workflows, Spaces, Share.

### Settings Page (`.settings-overlay`)

- Full-page fixed overlay (z-index 200), not a modal.
- Left sidebar (260px): section groups (Accounts, Computer, Others) with nav items.
- Right content panel: max-width 720px, renders inputs, toggles, enterprise card.
- Close button in sidebar header.

### Toggle Switch Pattern

```css
.settings-toggle-switch {
  width: 40px; height: 22px; border-radius: 11px;
}
.settings-toggle-switch::after {
  content: ''; width: 16px; height: 16px;
  top: 2px; left: 2px; border-radius: 50%;
}
.settings-toggle-switch.on::after {
  transform: translateX(18px);
}
```

Same pattern used for skill/connector toggles (36×20px, 16px knob, translate 16px).

---

## Motion

| Animation | Timing | Easing | Usage |
|-----------|--------|--------|-------|
| `fadeUp` | 0.6s | ease | Home hero, suggested cards, auth modal |
| `slideUp` | 0.15-0.2s | ease | Dropdowns, modals, overlays |
| `fadeIn` | 0.15s | ease | Overlay backgrounds |
| Transitions | 150ms / 250ms / 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover, focus, layout changes |
| `typingBounce` | 1.4s | ease-in-out infinite | Typing indicator dots |

No parallax, no 3D transforms, no scroll-triggered animations. Motion is functional: reveal, confirm, or draw attention.

---

## Responsive Behavior

| Breakpoint | Behavior |
|-----------|----------|
| > 1024px | Full layout: sidebar + content + optional sources |
| ≤ 1024px | Template grid goes 1-column; sources panel might overlap |
| ≤ 480px | Auth modal uses full-width, reduced padding |

Mobile sidebar uses an overlay pattern (not the collapse) — triggered by a hamburger, with a translucent backdrop.

---

## Key Decisions

1. **No emoji in UI elements** — all icons are inline SVGs (Heroicons/Lucide style). Exception: draft template icons use emoji as a deliberate visual distinction.
2. **Sources panel uses width transition** (not transform + overlay) — so it shifts chat content fluidly rather than overlapping.
3. **Sidebar toggle is absolutely positioned**, removed from flex flow — prevents logo from shifting on collapse/expand.
4. **Auth overlay is z-index 300**, highest in the stack — it must overlay everything including the settings page and modals.
5. **Settings is a full-page overlay**, not a modal — consistent with Perplexity's approach. Has its own sidebar navigation.
6. **OTP inputs use individual digit fields** (not a single masked input) — enables per-digit auto-focus, backspace navigation, and paste-split behavior.
7. **Gold is the sole accent color** — no secondary accent, no green/blue/red status colors except error (red) and success (green for copy-link). This keeps the UI calm and professional.
8. **The layout uses the `#app` wrapper** for theme scoping — `#app.dark-theme` overrides CSS custom properties. This avoids class-name pollution on every element.
