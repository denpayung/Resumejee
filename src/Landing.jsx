import Preview from './Preview'
import { SAMPLE } from './resume'
import { Brand, LangToggle, Check } from './ui'

export default function Landing({ lang, setLang, t }) {
  const started = !!localStorage.getItem('rj:resume')
  return (
    <div className="page">
      <header className="top wrap">
        <Brand />
        <LangToggle lang={lang} setLang={setLang} />
      </header>

      <main className="wrap hero">
        <section className="hero-copy">
          <p className="eyebrow">{t.langs}</p>
          <h1>{t.heroTitle}</h1>
          <p className="lead">{t.heroSub}</p>
          <div className="actions">
            <a className="btn primary lg" href={started ? '#/build' : '#/templates'}>{started ? t.continue : t.start}</a>
            <a className="btn lg" href="#/templates">{t.seeTemplates}</a>
          </div>
          <ul className="points">
            {t.points.map((x) => <li key={x}><Check />{x}</li>)}
          </ul>
        </section>
        <section className="hero-sheet">
          <Preview resume={SAMPLE} templateId="intl" lang={lang} maxPages={1} label={t.previewLabel} delay={0} />
        </section>
      </main>

      <footer className="wrap foot">{t.footer}</footer>
    </div>
  )
}
