import { Document, Page, View, Text, Image, StyleSheet, pdf } from '@react-pdf/renderer'
import { tr } from './i18n'
import { KIND, getTemplate, shows, lines, filledEntries } from './resume'

// ponytail: built-in Helvetica covers Latin text only (EN/BM). Register a font with
// Chinese/Tamil glyphs (e.g. Noto Sans) if users need to type non-Latin script.
const C = { ink: '#1E2320', muted: '#5E6661', accent: '#3F6F5E', line: '#E3E3DC', tint: '#EEF3F0' }

const s = StyleSheet.create({
  page: { padding: 40, fontSize: 10, lineHeight: 1.5, fontFamily: 'Helvetica', color: C.ink },
  header: { flexDirection: 'row', paddingBottom: 12, marginBottom: 14, borderBottomWidth: 1, borderBottomColor: C.line },
  name: { fontSize: 20, fontFamily: 'Helvetica-Bold', lineHeight: 1.2 },
  headline: { fontSize: 11, color: C.accent, marginTop: 3 },
  muted: { color: C.muted },
  photo: { width: 64, height: 80, objectFit: 'cover', borderRadius: 3 },
  section: { marginBottom: 12 },
  // no letterSpacing: it splits headings into single letters for ATS text extraction
  h: { fontSize: 9, fontFamily: 'Helvetica-Bold', textTransform: 'uppercase', color: C.muted, marginBottom: 5 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  bold: { fontFamily: 'Helvetica-Bold' },
  entry: { marginBottom: 6 },
  side: { width: '34%', backgroundColor: C.tint, padding: 28 },
  main: { flex: 1, padding: 32 },
})

const dates = (e) => [e.start, e.end].filter(Boolean).join(' – ')

function Body({ r, k }) {
  const kind = KIND[k]
  if (kind === 'text') return <Text>{r[k].trim()}</Text>
  if (kind === 'lines') return lines(r[k]).map((l, i) => <Text key={i}>• {l}</Text>)
  return filledEntries(r[k]).map((e, i) => (
    <View key={i} style={s.entry} wrap={false}>
      <View style={s.row}>
        <Text style={[s.bold, { flex: 1, paddingRight: 8 }]}>{e.title}</Text>
        <Text style={s.muted}>{dates(e)}</Text>
      </View>
      {e.org ? <Text style={s.muted}>{e.org}</Text> : null}
      {e.details.trim() ? <Text>{e.details.trim()}</Text> : null}
    </View>
  ))
}

const Section = ({ title, children }) => (
  <View style={s.section}>
    <Text style={s.h}>{title}</Text>
    {children}
  </View>
)

export function ResumeDoc({ resume: r, templateId, lang }) {
  const tpl = getTemplate(templateId)
  const T = tr(lang)
  const p = r.personal
  const contact = [p.location, p.email, p.phone].filter((x) => x.trim())
  const particulars = tpl.particulars
    ? ['ic', 'nationality', 'dob', 'salary'].filter((k) => p[k].trim()).map((k) => `${T.fields[k]}: ${p[k].trim()}`)
    : []
  const photo = tpl.photo && p.photo
  const sec = (k) => <Section key={k} title={T.sections[k]}><Body r={r} k={k} /></Section>
  const doc = (page) => <Document title={p.name || 'Resume'} author={p.name} creator="Resumejee" producer="Resumejee">{page}</Document>

  if (tpl.layout === 'two') {
    return doc(
      <Page size="A4" style={[s.page, { padding: 0, flexDirection: 'row' }]}>
        <View style={s.side}>
          {photo ? <Image style={[s.photo, { marginBottom: 18 }]} src={p.photo} /> : null}
          {contact.length ? <Section title={T.contact}>{contact.map((c, i) => <Text key={i}>{c}</Text>)}</Section> : null}
          {tpl.side.filter((k) => shows(r, k)).map(sec)}
        </View>
        <View style={s.main}>
          <Text style={s.name}>{p.name}</Text>
          {p.headline ? <Text style={s.headline}>{p.headline}</Text> : null}
          <View style={{ marginTop: 18 }}>{tpl.order.filter((k) => shows(r, k)).map(sec)}</View>
        </View>
      </Page>,
    )
  }

  return doc(
    <Page size="A4" style={s.page}>
      <View style={s.header}>
        <View style={{ flex: 1, paddingRight: photo ? 16 : 0 }}>
          <Text style={s.name}>{p.name}</Text>
          {p.headline ? <Text style={s.headline}>{p.headline}</Text> : null}
          {contact.length ? <Text style={[s.muted, { marginTop: 4 }]}>{contact.join('  ·  ')}</Text> : null}
          {particulars.length ? <Text style={s.muted}>{particulars.join('  ·  ')}</Text> : null}
        </View>
        {photo ? <Image style={s.photo} src={p.photo} /> : null}
      </View>
      {tpl.order.filter((k) => shows(r, k)).map(sec)}
    </Page>,
  )
}

export const toBlob = (props) => pdf(<ResumeDoc {...props} />).toBlob()

export async function downloadPdf(props) {
  const url = URL.createObjectURL(await toBlob(props))
  const a = document.createElement('a')
  const name = props.resume.personal.name.trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')
  a.href = url
  a.download = `Resume${name ? '-' + name : ''}.pdf`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
