# Resumejee

A bilingual (English / Bahasa Melayu) resume builder for students, workers and career changers.
Users write every word themselves; Resumejee guides them with questions and examples, formats the resume in a Malaysian or international style, and exports a PDF.

## Features (v0.1 prototype)

- Guided sections; optional ones can be skipped and added back
- English and Bahasa Melayu interface, with a separate resume language (e.g. BM interface, English resume)
- 4 templates: Malaysian Classic, Malaysian Fresh Grad, International, Modern Two-Column
- Live A4 preview: the exact PDF that downloads
- One-click PDF download
- Guest use: everything saves in the browser (`localStorage`); export/import a JSON backup to move between devices

Not yet: accounts/cloud save, non-Latin fonts in the PDF (Chinese/Tamil names), a logo.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # EN/BM string parity + data sanitising checks
npm run build    # static site in dist/
```

The build is a static site (`base: './'`), so it can be hosted on GitHub Pages, Netlify or Vercel as-is.

## Where things live

| File | What |
|---|---|
| `src/i18n.js` | Every user-facing string, EN and BM. Add a key to both. |
| `src/resume.js` | Data model, template definitions, `normalize()` for untrusted input, localStorage hook |
| `src/pdf.jsx` | The resume templates, drawn with `@react-pdf/renderer` |
| `src/Preview.jsx` | Renders the generated PDF onto canvases with `pdfjs-dist` (works on phones) |
| `src/Landing.jsx`, `src/Picker.jsx`, `src/Builder.jsx` | The three screens |
| `src/styles.css` | Design tokens and all styles |
| `design/` | Inspiration board and design brief |

## Design

Minimal and calm: off-white `#F6F6F2`, ink `#1E2320`, sage accent `#3F6F5E`, Inter. See `design/BRIEF.md`.
