# Resumejee — Design Brief (draft, needs approval)

Inspiration and labels: [inspo/BOARD.md](inspo/BOARD.md)

**Direction chosen (2026-12-04): minimal, simple, clean, calming.** Based on V1 Paper Calm, with a muted sage accent instead of cobalt:
off-white `#F6F6F2`, ink `#1E2320`, muted text `#5E6661`, hairlines `#E3E3DC`, sage accent `#3F6F5E` (soft tint `#E7EFEA`), Inter throughout.
Prototype canvas: https://claude.ai/artifact/1YoEJj36JqHJxbocPGEawR

## Intent

**What:** a bilingual (English / Bahasa Melayu) resume builder. Guided form on one side, live A4 preview on the other, one-click PDF.

**Why:** students, workers and career changers in Malaysia often don't know what goes in a resume or how Malaysian and international styles differ. The app should make that clear and calm. Users write every word themselves; the app only organises, guides with questions and examples, and formats.

**Screens in v1:** landing → template picker → builder (form + preview) → download.

## Guardrails (shared by every variant)

**ALWAYS**
- Every user-facing string exists in EN and BM; language toggle visible on every screen.
- Builder: form and live A4 preview visible together on desktop; tabs (Isi / Pratonton) on mobile.
- Mobile-first; tap targets ≥ 44px; body text ≥ 16px in the form.
- WCAG AA contrast; visible focus states; labels on every input (no placeholder-only fields).
- Optional sections show a clear "Skip / Langkau" control and can be re-added.
- Each section has a guiding question + an example shown as hint text, never pre-filled into the field.
- Preview matches the downloaded PDF exactly.
- One accent colour for primary actions; neutrals for everything else.
- Respect `prefers-reduced-motion`.

**NEVER**
- Generate, rewrite or "improve" resume text for the user. No AI writing buttons.
- Require sign-in to build or download.
- Show photo, IC, age, marital status or salary fields in international templates.
- Full-dark UI for the builder screen.
- Glows, particles, 3D, or scroll-jacking.
- Stock photos of people in suits.

## Variants (build all three, compare, pick one)

### V1 — Paper Calm *(refs: Standard Resume, Tola Invoice)*
```
Quiet, tool-like, trustworthy. Off-white canvas (#FAFAF7), ink text (#16181D).
One saturated accent: cobalt blue (#2F5BEA) for primary actions only.
The A4 resume sheet is the hero: white paper, soft long shadow, floats on the canvas.
Type: Inter or Geist for UI, tight headings, generous line height in forms.
Corners 8px, hairline borders (#E6E4DE), almost no colour fills.
Motion: preview fades content updates in 150ms; nothing else moves.
Feels like a good desk with one sheet of paper on it.
```

### V2 — Friendly Pathway *(refs: GFI Career Pathways, Altru)*
```
Warm, encouraging, first-job friendly. Warm white (#FFFDF8), deep teal text (#0E3B43).
Accent: teal (#0F8B8D); yellow highlighter (#FFD84D) behind one key word in headings.
Sections are a numbered pathway on the left (1 Butiran Peribadi → 2 Pendidikan → …).
Rounded cards (16px), soft pastel section tints, chunky friendly display font (Figtree / Plus Jakarta Sans).
Completeness card: "Resume anda 70% siap" with a simple progress ring.
Micro-copy is human: "No experience yet? Skip this — Education will carry you."
Feels like a helpful senior at a career fair.
```

### V3 — Editorial Bilingual *(refs: ICV, ONE CAREER ACADEMY)*
```
Confident, editorial, design-forward. Off-white (#F4F3EF), charcoal (#232323).
Accent: tomato (#E5482D) used as a solid highlight block behind one word.
Big headings with EN and BM set together: "Experience / Pengalaman" (BM in lighter weight).
Grid-strict layout, 12-column, generous whitespace, numbered section markers (01, 02 …).
Type: a sturdy grotesk for headings (Space Grotesk / Archivo), plain sans for forms.
Square corners, 1px rules instead of cards.
Feels like a well-made magazine about your career.
```

## Process

1. Approve / edit this brief.
2. Build core once (data, i18n, 4 react-pdf templates, autosave, PDF download).
3. Skin the builder screen three times (V1/V2/V3) behind `?v=1|2|3`.
4. Compare side by side → pick favourite → iterate → finalise.
