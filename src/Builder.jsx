import { useState } from 'react'
import Preview from './Preview'
import { downloadPdf } from './pdf'
import {
  KIND, REQUIRED, TEMPLATES, getTemplate, stepsFor, emptyResume, emptyEntry, normalize, useStored, readPhoto,
} from './resume'
import { Brand, LangToggle, Seg, Check } from './ui'

function Field({ id, label, value, onChange, type = 'text', autoComplete }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={value} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

function Guide({ t, k, htmlFor }) {
  return (
    <>
      <label className="question" htmlFor={htmlFor}>{t.q[k]}</label>
      <div className="example">
        <span>{t.example}</span>
        <p>{t.ex[k]}</p>
      </div>
    </>
  )
}

function PersonalForm({ t, tpl, p, set }) {
  const [photoErr, setPhotoErr] = useState(false)
  const onPhoto = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try { set('photo', await readPhoto(file)); setPhotoErr(false) } catch { setPhotoErr(true) }
  }
  const f = (k, type, ac) => <Field key={k} id={'p-' + k} label={t.fields[k]} value={p[k]} type={type} autoComplete={ac} onChange={(v) => set(k, v)} />
  return (
    <div className="stack">
      {tpl.photo && (
        <div className="photo-row">
          {p.photo ? <img src={p.photo} alt="" className="photo" /> : <div className="photo empty" aria-hidden="true" />}
          <div className="grow">
            <strong>{t.photo}</strong>
            <span className="hint">{t.photoHint}</span>
            {photoErr && <span className="error" role="alert">{t.photoError}</span>}
          </div>
          <label className="btn">
            {p.photo ? t.changePhoto : t.addPhoto}
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={onPhoto} />
          </label>
          {p.photo && <button type="button" className="btn" onClick={() => set('photo', '')}>{t.removePhoto}</button>}
        </div>
      )}
      {f('name', 'text', 'name')}
      {f('headline', 'text', 'organization-title')}
      {f('email', 'email', 'email')}
      {f('phone', 'tel', 'tel')}
      {f('location', 'text', 'address-level2')}
      {tpl.particulars && (
        <fieldset className="stack">
          <legend className="hint">{t.particularsNote}</legend>
          {f('ic', 'text', 'off')}
          {f('nationality', 'text', 'country-name')}
          {f('dob', 'text', 'bday')}
          {f('salary', 'text', 'off')}
        </fieldset>
      )}
    </div>
  )
}

function EntriesForm({ t, k, list, setResume }) {
  const edit = (i, field, v) => setResume((r) => ({ ...r, [k]: r[k].map((e, j) => (j === i ? { ...e, [field]: v } : e)) }))
  const add = () => setResume((r) => ({ ...r, [k]: [...r[k], emptyEntry()] }))
  const remove = (i) => setResume((r) => ({ ...r, [k]: r[k].filter((_, j) => j !== i) }))
  return (
    <div className="stack">
      <Guide t={t} k={k} htmlFor={list.length ? `${k}-0-title` : undefined} />
      {list.map((e, i) => (
        <div className="entry" key={i}>
          <Field id={`${k}-${i}-title`} label={t.entryTitle[k]} value={e.title} onChange={(v) => edit(i, 'title', v)} />
          <Field id={`${k}-${i}-org`} label={t.entryOrg[k]} value={e.org} onChange={(v) => edit(i, 'org', v)} />
          <div className="two">
            <Field id={`${k}-${i}-start`} label={t.entryStart} value={e.start} onChange={(v) => edit(i, 'start', v)} />
            <Field id={`${k}-${i}-end`} label={t.entryEnd} value={e.end} onChange={(v) => edit(i, 'end', v)} />
          </div>
          <div className="field">
            <label htmlFor={`${k}-${i}-details`}>{t.entryDetails}</label>
            <textarea id={`${k}-${i}-details`} rows={3} value={e.details} onChange={(ev) => edit(i, 'details', ev.target.value)} />
          </div>
          <button type="button" className="link" onClick={() => remove(i)}>{t.remove}</button>
        </div>
      ))}
      <button type="button" className="btn add" onClick={add}>+ {t.add[k]}</button>
    </div>
  )
}

function TextForm({ t, k, value, onChange }) {
  return (
    <div className="stack">
      <Guide t={t} k={k} htmlFor={'s-' + k} />
      {KIND[k] === 'lines' && <span className="hint">{t.onePerLine}</span>}
      <textarea id={'s-' + k} rows={KIND[k] === 'lines' ? 6 : 5} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

export default function Builder({ lang, setLang, t }) {
  const [resume, setResume, saved] = useStored('rj:resume', emptyResume(), normalize)
  const [templateId, setTemplateId] = useStored('rj:template', 'my-classic')
  const [resumeLang, setResumeLang] = useStored('rj:resumeLang', lang)
  const [step, setStep] = useStored('rj:step', 0)
  const [tab, setTab] = useState('fill')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const tpl = getTemplate(templateId)
  const keys = stepsFor(tpl)
  const i = Math.min(Math.max(0, step | 0), keys.length - 1)
  const k = keys[i]
  const skipped = !!resume.skipped[k]
  const go = (n) => { setStep(n); window.scrollTo({ top: 0 }) }
  const setPersonal = (field, v) => setResume((r) => ({ ...r, personal: { ...r.personal, [field]: v } }))
  const toggleSkip = () => setResume((r) => ({ ...r, skipped: { ...r.skipped, [k]: !r.skipped[k] } }))

  async function download() {
    setBusy(true); setError('')
    try { await downloadPdf({ resume, templateId, lang: resumeLang }) } catch (e) { console.error(e); setError(t.downloadError) }
    setBusy(false)
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify({ app: 'resumejee', v: 1, templateId, resume }, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'resumejee-backup.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
  }

  async function importJson(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (data?.app !== 'resumejee') throw new Error('not ours')
      setResume(normalize(data.resume))
      if (TEMPLATES.some((x) => x.id === data.templateId)) setTemplateId(data.templateId)
      setError('')
    } catch { setError(t.importError) }
  }

  function clearAll() {
    if (window.confirm(t.confirmClear)) { setResume(emptyResume()); go(0) }
  }

  let form
  if (k === 'personal') form = <PersonalForm t={t} tpl={tpl} p={resume.personal} set={setPersonal} />
  else if (skipped) form = (
    <div className="skipped">
      <p>{t.skippedNote}</p>
      <button type="button" className="btn" onClick={toggleSkip}>{t.unskip}</button>
    </div>
  )
  else if (KIND[k] === 'entries') form = <EntriesForm t={t} k={k} list={resume[k]} setResume={setResume} />
  else form = <TextForm t={t} k={k} value={resume[k]} onChange={(v) => setResume((r) => ({ ...r, [k]: v }))} />

  return (
    <div className="page builder-page">
      <header className="bar">
        <div className="bar-inner">
          <div className="bar-left">
            <Brand />
            <span className={'status' + (saved ? '' : ' warn')} role="status">{saved ? <><Check />{t.saved}</> : t.notSaved}</span>
          </div>
          <div className="bar-right">
            <label className="select">
              <span className="sr-only">{t.template}</span>
              <select value={templateId} onChange={(e) => setTemplateId(e.target.value)}>
                {TEMPLATES.map((x) => <option key={x.id} value={x.id}>{t.tpl[x.id].name}</option>)}
              </select>
            </label>
            <LangToggle lang={lang} setLang={setLang} />
            <button type="button" className="btn primary" onClick={download} disabled={busy}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>
              {busy ? t.preparing : t.download}
            </button>
          </div>
        </div>
        <div className="tabs" role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'fill'} onClick={() => setTab('fill')}>{t.fill}</button>
          <button type="button" role="tab" aria-selected={tab === 'preview'} onClick={() => setTab('preview')}>{t.preview}</button>
        </div>
      </header>

      {error && <p className="error banner" role="alert">{error}</p>}

      <div className="builder" data-tab={tab}>
        <nav className="steps" aria-label={t.sectionsLabel}>
          {keys.map((key, n) => (
            <button key={key} type="button" className="step" aria-current={n === i ? 'step' : undefined} data-skipped={!!resume.skipped[key]} onClick={() => go(n)}>
              <span className="num">{n + 1}</span>
              <span className="step-text">
                <span>{t.sections[key]}</span>
                <small>{resume.skipped[key] ? t.skippedTag : REQUIRED[key] ? t.required : t.optional}</small>
              </span>
            </button>
          ))}
          <div className="tools">
            <button type="button" className="link" onClick={exportJson}>{t.exportJson}</button>
            <label className="link">
              {t.importJson}
              <input type="file" accept="application/json,.json" className="sr-only" onChange={importJson} />
            </label>
            <button type="button" className="link danger" onClick={clearAll}>{t.clear}</button>
          </div>
        </nav>

        <main className="form">
          <div className="form-head">
            <span className="hint">{t.stepOf.replace('{n}', i + 1).replace('{total}', keys.length)}</span>
            <h1>{t.sections[k]}</h1>
          </div>
          {form}
          {!REQUIRED[k] && !skipped && <button type="button" className="link" onClick={toggleSkip}>{t.skip}</button>}
          <div className="nav">
            <button type="button" className="btn" onClick={() => go(i - 1)} disabled={i === 0}>{t.back}</button>
            {i < keys.length - 1
              ? <button type="button" className="btn dark" onClick={() => go(i + 1)}>{t.next}</button>
              : <button type="button" className="btn primary" onClick={download} disabled={busy}>{busy ? t.preparing : t.download}</button>}
          </div>
        </main>

        <section className="preview-panel" aria-label={t.preview}>
          <div className="preview-head">
            <span>{t.preview} · A4</span>
            <Seg round label={t.resumeLang} value={resumeLang} onChange={setResumeLang} options={[['en', 'EN'], ['ms', 'BM']]} />
          </div>
          <Preview resume={resume} templateId={templateId} lang={resumeLang} label={t.previewLabel} />
          <button type="button" className="btn primary lg phone-only" onClick={download} disabled={busy}>{busy ? t.preparing : t.download}</button>
        </section>
      </div>
    </div>
  )
}
