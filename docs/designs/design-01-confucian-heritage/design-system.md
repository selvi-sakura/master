# Design System — "Confucian Heritage"

**Brand:** IndoPanda — Mandarin Education in Indonesia
**Tagline:** 中文改变命运 (Mandarin mengubah takdir)
**Design Direction:** Traditional Chinese scholarly aesthetics reimagined for modern Indonesian learners.

---

## 1. Design Philosophy

Confucian Heritage draws from the quiet dignity of a traditional Chinese study hall (书院): warm paper textures, red ink seals, the weight of scholarship — translated for a mobile-first Indonesian audience. The visual language whispers credibility through material warmth rather than shouting through neon gradients. Every element serves trust: the rich red of a proper name seal (印章), the gold of faded temple inscriptions, the cream of aged rice paper. Layouts are information-dense because Indonesian audiences read seriously before they convert; generous whitespace signals incompleteness, not elegance. This system says, "We are teachers, not a startup."

---

## 2. Color Palette

| Role              | Hex       | CSS Custom Property        | Usage |
|-------------------|-----------|----------------------------|-------|
| Primary Red       | `#C41E3A` | `--color-primary`          | Primary buttons, key accents, seal marks, section dividers, CTA backgrounds |
| Warm Gold         | `#C8A951` | `--color-gold`             | Stat highlights, decorative rules, secondary accents, icon accents |
| Surface Cream     | `#FDFBF7` | `--color-surface`          | Page background, card backgrounds (light variant) |
| Ink Charcoal      | `#2D2A26` | `--color-ink`              | Body text, headings, primary typography |
| Terracotta Card   | `#E8D5C4` | `--color-terracotta`       | Alternate card backgrounds, subtle section backgrounds |
| Soft Earth        | `#F5EDE3` | `--color-earth`            | Testimonial backgrounds, FAQ section backgrounds |
| Muted Ink         | `#6B6560` | `--color-muted`            | Secondary text, captions, footer links |
| White             | `#FFFFFF` | `--color-white`            | Card surfaces over cream, button text on red |

**Hard Rules:**
- Never use purple, blue, cyan, or gradient overlays. Period.
- Red must stay flat — no `box-shadow` glow, no gradient fills, no `filter: drop-shadow`.
- Gold is for selective emphasis only (stats, thin rules, subtle accents). Never use gold as a button background.
- Background must always be `#FDFBF7` or `#F5EDE3` — never pure white for full-page backgrounds.

---

## 3. Typography

**Google Fonts:** `Noto Serif:ital,wght@0,400;0,600;0,700;1,400;1,600` + `Noto Sans:wght@0,400;0,500;0,600;0,700;1,400`

### Type Scale

| Token              | Font              | Size / Line-height | Weight | Usage |
|--------------------|-------------------|---------------------|--------|-------|
| `--text-hero`      | Noto Serif        | 2.25rem / 1.25 (36px / 45px)     | 700    | Hero H1 only |
| `--text-h1`        | Noto Serif        | 1.75rem / 1.35 (28px / 38px)     | 700    | Section headings |
| `--text-h2`        | Noto Serif        | 1.35rem / 1.4  (21.6px / 30px)   | 600    | Sub-section headings, card titles |
| `--text-h3`        | Noto Serif        | 1.1rem / 1.45  (17.6px / 25.5px) | 600    | Card headings, testimonial names |
| `--text-body`      | Noto Sans         | 1rem / 1.7     (16px / 27.2px)   | 400    | Body copy |
| `--text-body-sm`   | Noto Sans         | 0.875rem / 1.65 (14px / 23px)    | 400    | Secondary body, FAQ answers |
| `--text-caption`   | Noto Sans         | 0.8rem / 1.5   (12.8px / 19.2px) | 400    | Captions, meta, footer |
| `--text-stat`      | Noto Serif        | 2.5rem / 1.1  (40px / 44px)      | 700    | Social proof numbers |
| `--text-quote`     | Noto Serif italic | 1.15rem / 1.7 (18.4px / 31.3px)  | 400    | Testimonial quotes, pull quotes |

**Hard Rules:**
- No Inter. No Space Grotesk. No all-caps section headers.
- Headings use Noto Serif. Body uses Noto Sans. Never swap.
- Bahasa Indonesia runs 20–30% longer than English — always use the generous line-heights specified. Never tighten to 1.2 or 1.3 for body text.
- Italic is reserved for pull quotes and testimonial bodies only. Never italicize headings.
- Minimum body font-size on mobile: 15px (0.9375rem).

---

## 4. Spacing System

**Asymmetric, not uniform.** The system avoids the predictable 16px/24px/32px rhythm.

| Token              | Value    | Usage |
|--------------------|----------|-------|
| `--space-xs`       | 6px      | Tight internal padding, icon-text gaps |
| `--space-sm`       | 12px     | Card inner padding (compact), inline gaps |
| `--space-md`       | 20px     | Card inner padding (generous), list gaps |
| `--space-lg`       | 32px     | Section internal spacing |
| `--space-xl`       | 48px     | Section gaps (mobile) |
| `--space-2xl`      | 72px     | Section gaps (desktop) |
| `--space-3xl`      | 100px    | Hero bottom padding |

**Rules:**
- Section padding is intentionally generous to separate content zones — but within a section, content is dense.
- Card padding varies by card type: compact cards use 12px, feature cards use 20px.
- Never apply the same padding to all four sides of a card unless it's a small badge.

---

## 5. Component Patterns

### 5.1 — Buttons

**Primary (Red Solid):**
```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #C41E3A;
  color: #FFFFFF;
  font-family: 'Noto Sans', sans-serif;
  font-weight: 600;
  font-size: 0.9375rem;
  padding: 13px 28px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 150ms ease;
}
.btn-primary:hover { background: #A01830; }
```
- Copy: "Coba Gratis Sekarang", "Mulai Belajar HSK 1"
- Never use "Get Started", "Learn More", "Daftar Sekarang" (too generic)

**Secondary (Outline):**
```css
.btn-outline {
  background: transparent;
  color: #C41E3A;
  border: 1.5px solid #C41E3A;
  font-weight: 500;
}
```

**WhatsApp (Green — the ONE exception to palette):**
```css
.btn-wa {
  background: #25D366;
  color: #FFFFFF;
  font-weight: 600;
  /* WhatsApp green is the only non-palette color allowed — it signals the platform */
}
```
- Copy: "Tanya via WhatsApp", "Chat WhatsApp Sekarang"
- Always include a small WhatsApp icon (SVG inline or Unicode).

**Button Hierarchy Rule:** Only ONE primary button per viewport fold. Use outline or WhatsApp for secondary actions. Never place two red buttons side by side.

### 5.2 — Cards

**Card Type A: Feature Card (terracotta background)**
```css
.card-feature {
  background: #E8D5C4;
  border: none;
  border-radius: 4px 16px 4px 16px; /* asymmetric corners */
  padding: 24px 20px;
  box-shadow: none;
  /* A thin gold rule at top */
  border-top: 3px solid #C8A951;
}
```

**Card Type B: Outline Card (cream surface with ink border)**
```css
.card-outline {
  background: #FDFBF7;
  border: 1px solid #D4CFC7;
  border-radius: 6px;
  padding: 20px;
}
```

**Card Type C: Testimonial Card (soft earth, larger)**
```css
.card-testimonial {
  background: #F5EDE3;
  border-left: 4px solid #C41E3A;
  border-radius: 0 8px 8px 0;
  padding: 28px 24px;
}
```

**Hard Rule:** Never use three identical cards in a horizontal row. If displaying multiple items, vary sizes, vary accent colors, or use alternating layouts.

### 5.3 — Stat Display

Stats appear in a horizontal strip with gold accents:
```
[ 253+ ]          [ 2,356+ ]          [ 442+ ]
siswa dikirim    pendaftaran HSK     pelajar aktif
ke Tiongkok      sejak 2021          bulan ini
```
- Number: `--text-stat` (Noto Serif 700, #C41E3A or #2D2A26)
- Label: `--text-caption` (Noto Sans 400, #6B6560)
- Separator: thin vertical gold rule (1px solid #C8A951) or a small red dot
- Never use just the raw number — always include the human context label below

### 5.4 — Testimonial Block

Single detailed testimonial (NOT a grid of anonymous quotes):
- Student name (bold, Noto Serif)
- Specific outcome (e.g., "Lulus HSK 2 dalam 8 minggu")
- Quote body in Noto Serif italic
- Optional: placeholder photo (NOT a corporate headshot — use a casual, warm photo)
- Red left border accent (4px)

### 5.5 — Section Dividers

Use CSS-drawn decorative rules instead of `<hr>`:
```css
.section-divider {
  width: 60px;
  height: 3px;
  background: #C41E3A;
  margin: 0 0 28px 0; /* left-aligned, not centered */
}
/* Gold variant for special sections */
.section-divider-gold {
  background: #C8A951;
}
```

---

## 6. Imagery Direction

**Use:**
- Warm, candid photos of real classroom moments (natural light, not studio-lit)
- Close-ups of handwriting on paper, brush and ink, textbooks with notes
- subtle traditional patterns: cloud motifs (云纹), key-fret borders (回纹) — but used sparingly as CSS decorations, not full backgrounds
- Red seal/chop marks (印章) as small decorative accents

**Avoid:**
- Stock photos of diverse people staring at laptops
- Corporate headshots with white backgrounds
- Overly polished "edtech" imagery (headsets, glowing screens, glass buildings)
- Chinese clipart dragons, lanterns, or overtly "festival" imagery — this is scholarly, not celebratory

**Placeholder Strategy:**
- Student photos: use picsum.photos with warm-toned filters, or ui-avatars.com with Indonesian-sounding initials
- Decorative textures: CSS-only (repeating linear gradients for paper texture, border patterns)
- Seal marks: CSS-drawn squares with faux Chinese characters using `writing-mode: vertical-rl`

---

## 7. Icon Direction

- Use simple line icons (Feather Icons style — 1.5px stroke weight, rounded caps)
- Color: `#6B6560` (muted ink) default; `#C41E3A` for active/highlight states
- Avoid filled icons, avoid emoji as UI elements
- WhatsApp icon: use the official green (#25D366) line-art or simple SVG

---

## 8. Motion Principles

- **Minimal and purposeful.** This is a scholarly brand, not a tech demo.
- Only hover states on interactive elements (buttons, links) get transitions — 150ms ease on background-color.
- No scroll-triggered animations, no fade-in on scroll, no parallax.
- No backdrop-filter, no heavy box-shadows, no CSS `filter` effects.
- Must perform smoothly on mid-range Android phones (consider devices with 2–3GB RAM).

---

## 9. Layout Principles

- **Asymmetric over symmetric.** Hero text should not be centered. Cards should not be uniform grids.
- **Information-dense.** Indonesian audiences read before they click. Provide substance.
- **Single primary action per fold.** The user should never have to choose between two equal CTAs.
- **Left-aligned headings.** Centered headings feel like a template. Left-aligned feels intentional.
- **Vary card sizes.** A 2-column layout should never have equal-width cards unless there's a structural reason.

---

## 10. Anti-Pattern Checklist for This Design

- [ ] No purple, blue, or cyan anywhere
- [ ] No gradient backgrounds or gradient text
- [ ] No glassmorphism / backdrop-filter
- [ ] No Inter or Space Grotesk fonts
- [ ] No all-caps section headers
- [ ] No 3-column uniform card grids
- [ ] No "Get Started" / "Learn More" / "Unlock your potential" copy
- [ ] No "di era digital yang serba cepat", "buka potensi Anda", "revolusioner", "terdepan"
- [ ] No stock photos of diverse people at laptops
- [ ] No anonymous star-rating testimonials
- [ ] No emoji as bullet icons
- [ ] No bento grids
- [ ] No two equal CTAs side by side
- [ ] No centered hero text
- [ ] No pure white (#FFFFFF) full-page background
- [ ] No identical card sizes in a row
