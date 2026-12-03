// Run: npm run check
import assert from 'node:assert/strict'
import { DICT } from '../src/i18n.js'
import { normalize, emptyResume, shows, stepsFor, TEMPLATES } from '../src/resume.js'

// EN and BM must have exactly the same keys (arrays: same length).
const shape = (o) => Array.isArray(o) ? o.map(shape)
  : o && typeof o === 'object' ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, shape(o[k])])) : typeof o
assert.deepEqual(shape(DICT.ms), shape(DICT.en), 'EN and BM strings have different keys')

// Every template step has a label in both languages.
for (const tpl of TEMPLATES) for (const k of stepsFor(tpl)) for (const l of ['en', 'ms']) assert.ok(DICT[l].sections[k], `${l}.sections.${k}`)
for (const tpl of TEMPLATES) for (const l of ['en', 'ms']) assert.ok(DICT[l].tpl[tpl.id], `${l}.tpl.${tpl.id}`)

// normalize() sanitises untrusted input.
assert.deepEqual(normalize(null), emptyResume())
assert.deepEqual(normalize('junk'), emptyResume())
const n = normalize({
  personal: { name: 'Aisyah', photo: 'javascript:alert(1)', extra: 'x' },
  experience: [{ title: 5, org: 'ABC' }, null],
  skipped: { skills: 1, personal: true, bogus: true },
})
assert.equal(n.personal.name, 'Aisyah')
assert.equal(n.personal.photo, '')
assert.equal('extra' in n.personal, false)
assert.deepEqual(n.experience[0], { title: '', org: 'ABC', start: '', end: '', details: '' })
assert.deepEqual(n.skipped, { skills: true })
assert.equal(normalize({ personal: { photo: 'data:image/jpeg;base64,AAAA' } }).personal.photo, 'data:image/jpeg;base64,AAAA')

// shows(): skipped or empty sections stay off the resume.
const r = normalize({ skills: 'Excel', summary: '  ', education: [{ title: '', org: '' }] })
assert.equal(shows(r, 'skills'), true)
assert.equal(shows(r, 'summary'), false)
assert.equal(shows(r, 'education'), false)
assert.equal(shows({ ...r, skipped: { skills: true } }, 'skills'), false)

console.log('check ok')
