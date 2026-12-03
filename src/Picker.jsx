import { useState } from 'react'
import Preview from './Preview'
import { SAMPLE, TEMPLATES, useStored } from './resume'
import { Brand, LangToggle, Seg } from './ui'

export default function Picker({ lang, setLang, t }) {
  const [filter, setFilter] = useState('all')
  const [, setTemplate] = useStored('rj:template', 'my-classic')
  const list = TEMPLATES.filter((x) => filter === 'all' || x.style === filter || x.style === 'both')

  const pick = (id) => {
    setTemplate(id)
    // let the stored value flush before the builder mounts and reads it
    setTimeout(() => { location.hash = '#/build' })
  }

  return (
    <div className="page">
      <header className="top wrap">
        <Brand />
        <LangToggle lang={lang} setLang={setLang} />
      </header>
      <main className="wrap picker">
        <div className="picker-head">
          <div>
            <h1>{t.chooseTitle}</h1>
            <p className="lead">{t.chooseSub}</p>
          </div>
          <Seg label={t.template} value={filter} onChange={setFilter}
            options={[['all', t.filter.all], ['my', t.filter.my], ['intl', t.filter.intl]]} />
        </div>
        <div className="cards">
          {list.map((x) => (
            <button key={x.id} type="button" className="card" onClick={() => pick(x.id)}>
              <div className="thumb" aria-hidden="true">
                <Preview resume={SAMPLE} templateId={x.id} lang={lang} maxPages={1} delay={0} />
              </div>
              <span className="card-title">
                <strong>{t.tpl[x.id].name}</strong>
                <span className="tag">{t.styleTag[x.style]}</span>
              </span>
              <span className="card-desc">{t.tpl[x.id].desc}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  )
}
