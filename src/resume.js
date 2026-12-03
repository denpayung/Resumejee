import { useEffect, useState } from 'react'

// How each section is edited and stored.
export const KIND = {
  summary: 'text', references: 'text',
  experience: 'entries', education: 'entries',
  skills: 'lines', languages: 'lines', activities: 'lines',
}
export const REQUIRED = { personal: true, education: true }

// style: which resume convention. photo/particulars: which Malaysian fields the template prints.
export const TEMPLATES = [
  { id: 'my-classic', style: 'my', photo: true, particulars: true, layout: 'single',
    order: ['summary', 'experience', 'education', 'skills', 'languages', 'activities', 'references'] },
  { id: 'my-grad', style: 'my', photo: true, particulars: true, layout: 'single',
    order: ['summary', 'education', 'activities', 'experience', 'skills', 'languages', 'references'] },
  { id: 'intl', style: 'intl', photo: false, particulars: false, layout: 'single',
    order: ['summary', 'experience', 'education', 'skills', 'languages', 'activities'] },
  { id: 'modern', style: 'both', photo: true, particulars: false, layout: 'two',
    order: ['summary', 'experience', 'education', 'activities'], side: ['skills', 'languages'] },
]
export const getTemplate = (id) => TEMPLATES.find((t) => t.id === id) || TEMPLATES[0]
export const stepsFor = (tpl) => ['personal', ...tpl.order, ...(tpl.side || [])]

const PERSONAL = ['name', 'headline', 'email', 'phone', 'location', 'photo', 'ic', 'nationality', 'dob', 'salary']
export const emptyEntry = () => ({ title: '', org: '', start: '', end: '', details: '' })

export const emptyResume = () => ({
  personal: Object.fromEntries(PERSONAL.map((k) => [k, ''])),
  summary: '', experience: [], education: [], skills: '', languages: '', activities: '', references: '',
  skipped: {},
})

// Coerce anything (localStorage, an imported backup file) into a valid resume. Trust boundary.
export function normalize(raw) {
  const e = emptyResume()
  if (!raw || typeof raw !== 'object') return e
  const str = (v) => (typeof v === 'string' ? v.slice(0, 5000) : '')
  const entries = (v) => (Array.isArray(v) ? v.slice(0, 30).map((x) => ({
    title: str(x?.title), org: str(x?.org), start: str(x?.start), end: str(x?.end), details: str(x?.details),
  })) : [])
  const p = raw.personal && typeof raw.personal === 'object' ? raw.personal : {}
  const personal = Object.fromEntries(PERSONAL.map((k) => [k, str(p[k])]))
  const photo = typeof p.photo === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(p.photo) ? p.photo : ''
  personal.photo = photo.length < 1_000_000 ? photo : ''
  const skipped = raw.skipped && typeof raw.skipped === 'object'
    ? Object.fromEntries(Object.keys(KIND).filter((k) => raw.skipped[k]).map((k) => [k, true])) : {}
  return {
    personal, skipped,
    summary: str(raw.summary), references: str(raw.references),
    experience: entries(raw.experience), education: entries(raw.education),
    skills: str(raw.skills), languages: str(raw.languages), activities: str(raw.activities),
  }
}

export const lines = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean)
export const filledEntries = (list) => list.filter((x) => x.title.trim() || x.org.trim())

export function hasContent(r, key) {
  const kind = KIND[key]
  if (kind === 'entries') return filledEntries(r[key]).length > 0
  return !!r[key]?.trim()
}
export const shows = (r, key) => !r.skipped[key] && hasContent(r, key)

// useState mirrored to localStorage. `ok` turns false if the browser refuses to save (e.g. quota).
export function useStored(key, init, parse = (x) => x) {
  const [value, setValue] = useState(() => {
    try {
      const s = localStorage.getItem(key)
      return s == null ? init : parse(JSON.parse(s))
    } catch { return init }
  })
  const [ok, setOk] = useState(true)
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); setOk(true) } catch { setOk(false) }
  }, [key, value])
  return [value, setValue, ok]
}

// Shrink a chosen photo so it fits comfortably in localStorage and the PDF.
export function readPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file?.type?.startsWith('image/')) return reject(new Error('not an image'))
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, 480 / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * scale)
      c.height = Math.round(img.height * scale)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(img.src)
      resolve(c.toDataURL('image/jpeg', 0.85))
    }
    img.onerror = () => { URL.revokeObjectURL(img.src); reject(new Error('bad image')) }
    img.src = URL.createObjectURL(file)
  })
}

// Demo content for the landing page and template thumbnails only.
export const SAMPLE = {
  ...emptyResume(),
  personal: {
    ...emptyResume().personal,
    name: 'Nur Aisyah binti Rahman', headline: 'Junior Accountant', email: 'aisyah.rahman@email.com',
    phone: '012-345 6789', location: 'Shah Alam, Selangor', nationality: 'Malaysian',
  },
  summary: 'Accounting diploma graduate with six months of audit internship experience. Looking for a junior accounting role in the Klang Valley.',
  experience: [{ title: 'Audit Intern', org: 'ABC & Co', start: 'Mar 2025', end: 'Aug 2025', details: 'Checked invoices and bank statements for monthly client audits.' }],
  education: [{ title: 'Diploma in Accountancy', org: 'UiTM Shah Alam', start: '2022', end: '2025', details: 'CGPA 3.45' }],
  skills: 'Microsoft Excel\nSQL Accounting\nCustomer service',
  languages: 'Bahasa Melayu (fluent)\nEnglish (good)',
  activities: 'Treasurer, Accounting Club (2023 – 2024)',
}
