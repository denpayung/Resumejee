# Inspiration board — Awwwards

Source: awwwards.com searches for `resume`, `builder`, `career`, `job`, `saas`, `onboarding` (Dec 2026).
Thumbnails are hotlinked from Awwwards, not stored in the repo.

Labels: **layout** · **colour** · **type** · **component** · **tone** · **fit** (how useful for Resumejee: high / med / low)

---

## A. Builder pattern (form + document)

### 1. Standard Resume — standardresume.co
![](https://assets.awwwards.com/awards/submissions/2020/06/5ee911c11be56056100381.jpg)
- **layout:** split hero, copy left, real resume sheet right; device trio (desktop/A4/phone) showing same resume
- **colour:** near-white / dark navy, one saturated blue CTA, tiny green monogram accent
- **type:** condensed uppercase wordmark, bold grotesk headings, small dense body
- **component:** "Create Resume" primary button; resume sheet with soft shadow as hero image
- **tone:** calm, professional, trustworthy
- **fit:** HIGH — closest to our product. Steal: resume-as-hero, single accent CTA. Avoid: feels US-corporate, a bit cold.
- [Awwwards](https://www.awwwards.com/sites/standard-resume)

### 2. ICV Resume Templates — icvtemplates.com
![](https://assets.awwwards.com/awards/submissions/2023/01/63b6e7cf12bf4982945546.jpg)
- **layout:** big left headline, template thumbnails fanned on right
- **colour:** black / white, highlight block behind one word ("CV")
- **type:** heavy uppercase display
- **component:** highlighted-word heading, template gallery cards
- **tone:** bold, editorial
- **fit:** MED — good for template picker screen. Avoid: all-black is harsh for long form-filling.
- [Awwwards](https://www.awwwards.com/sites/icv-resume-templates)

### 3. Tola Invoice Builder — invoice.tolahq.com (HM)
![](https://assets.awwwards.com/awards/submissions/2024/01/65a662187574a381215638.png)
- **layout:** document builder, editing beside a live paper preview
- **colour:** muted grey + pale mint panel
- **type:** clean sans
- **component:** paper document floating over UI, "create in seconds" framing
- **tone:** calm, tool-like, premium
- **fit:** HIGH — same mental model as ours (fill fields → see document → download). Live site blocked when checked.
- [Awwwards](https://www.awwwards.com/sites/invoice-builder-by-tola)

### 4. Altru AI — Report Builder — altru.ai
![](https://assets.awwwards.com/awards/submissions/2025/12/6940527671788187314057.png)
- **layout:** SaaS landing, product screenshots in rounded cards, bento sections
- **colour:** white, soft blue, peach/orange accents
- **type:** friendly rounded sans
- **component:** floating UI cards, step "product overview"
- **tone:** warm, approachable, non-technical
- **fit:** MED — warmth suits students and career changers. Ignore the AI angle (we don't generate text).
- [Awwwards](https://www.awwwards.com/sites/altru-ai-report-builder)

## B. Career / audience tone

### 5. GFI Career Pathways — pathways.gfi-apac.org (HM, APAC)
![](https://assets.awwwards.com/awards/submissions/2025/01/677dd1e27c5bd634510648.png)
- **layout:** illustrated hero, pathway / step structure
- **colour:** teal #088693, deep blue #155376, yellow highlight
- **type:** chunky friendly display, yellow highlighter behind title
- **component:** illustrated characters, pill nav
- **tone:** playful, encouraging, youth-friendly
- **fit:** HIGH for tone — APAC, students, "pathways" = guided steps. Avoid: illustration-heavy is slow to make (Higgsfield could do it later).
- [Awwwards](https://www.awwwards.com/sites/gfi-career-pathways)

### 6. ONE CAREER ACADEMY — academy.onecareer.jp (HM)
![](https://assets.awwwards.com/awards/submissions/2023/04/642a402fa0413577639952.jpg)
- **layout:** editorial grid, huge light serif headline, geometric shapes
- **colour:** off-white #F4F4F4, charcoal #262525
- **type:** thin large serif + small sans; bilingual (JP/EN) mixed type
- **component:** bilingual headings, shape collage
- **tone:** refined, calm, editorial
- **fit:** MED — useful reference for **mixing two languages in one layout** (our EN/BM). Avoid: thin serif hurts readability on phones.
- [Awwwards](https://www.awwwards.com/sites/one-career-academy)

### 7. AIProofMe — aiproofme.ai (Nov 2026)
![](https://assets.awwwards.com/awards/submissions/2026/11/6af34bb279115964568203.jpg)
- **layout:** dark hero, headline left, data card stack right
- **colour:** near-black #0D0D14, red #D62B3B
- **type:** bold grotesk, red second line
- **component:** score gauge, stat cards
- **tone:** urgent, data-driven
- **fit:** LOW-MED — progress/score card idea works for "resume completeness". Avoid: fear tone.
- [Awwwards](https://www.awwwards.com/sites/aiproofme)

### 8. Start My Rocket Career — startmyrocketcareer.com (HM)
![](https://assets.awwwards.com/awards/submissions/2025/03/67eab9fcde504865279691.jpg)
- **layout:** full-screen statement, scroll story
- **colour:** white, black, red #DE3341
- **type:** massive condensed uppercase
- **tone:** loud, campaign
- **fit:** LOW — campaign site, not a tool. Only the confident headline type.
- [Awwwards](https://www.awwwards.com/sites/start-my-rocket-career)

### 9. Job Hunt — jobhunt.asmcleod.com (Oct 2026)
![](https://assets.awwwards.com/awards/submissions/2026/10/6acd16c723335932976286.jpg)
- **layout:** data-viz particle burst on black
- **tone:** experimental
- **fit:** LOW — skip for the app.
- [Awwwards](https://www.awwwards.com/sites/job-hunt)

---

## Patterns worth keeping

1. **Resume sheet as hero** (1, 3): show the real A4 output, not illustrations of it.
2. **Single bold accent on calm neutral base** (1, 3, 6): one CTA colour, everything else quiet.
3. **Highlighter on one word** (2, 5): cheap, friendly emphasis, works in EN and BM.
4. **Warm, encouraging tone** (4, 5): audience includes first-timers and career changers.
5. **Bilingual type side by side** (6): EN/BM labels can coexist without clutter.
6. **Completeness card** (7): progress gauge reframed positively ("Resume 70% siap").

## Patterns to avoid

- Full-dark UI for a long form-filling tool (2, 7, 9)
- Thin serif body text (6), loud campaign type (8)
- Anything implying AI writes your resume (4, 7)

## Three directions to build as variants

| | Direction | From | Feel |
|---|---|---|---|
| **V1** | *Paper Calm* | 1 + 3 | off-white, one blue accent, resume sheet front and centre, tool-like |
| **V2** | *Friendly Pathway* | 4 + 5 | warm white, teal + yellow highlighter, rounded cards, step-by-step journey |
| **V3** | *Editorial Bilingual* | 2 + 6 | charcoal/off-white, big confident headings, EN+BM side by side, highlight block |
