import { useEffect, useState } from 'react'
import { tr } from './i18n'
import { useStored } from './resume'
import Landing from './Landing'
import Picker from './Picker'
import Builder from './Builder'

function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => { setHash(location.hash); window.scrollTo(0, 0) }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const [lang, setLang] = useStored('rj:lang', 'en')
  const t = tr(lang)
  useEffect(() => { document.documentElement.lang = lang === 'ms' ? 'ms' : 'en' }, [lang])

  const props = { lang, setLang, t }
  if (hash === '#/templates') return <Picker {...props} />
  if (hash === '#/build') return <Builder {...props} />
  return <Landing {...props} />
}
