export const Brand = () => (
  <a href="#/" className="brand">Resume<span>jee</span></a>
)

// Segmented toggle: options = [[value, label], ...]
export function Seg({ label, value, options, onChange, round }) {
  return (
    <div role="group" aria-label={label} className={'seg' + (round ? ' round' : '')}>
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}>{text}</button>
      ))}
    </div>
  )
}

export const LangToggle = ({ lang, setLang }) => (
  <Seg round label="Language / Bahasa" value={lang} onChange={setLang} options={[['en', 'EN'], ['ms', 'BM']]} />
)

export const Check = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
)
