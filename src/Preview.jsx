import { useEffect, useRef, useState } from 'react'
import * as pdfjs from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { toBlob } from './pdf'

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

// Renders the real PDF (same bytes as the download) onto canvases, so preview == download.
// PDF iframes don't display inline on most phones; canvases do.
export default function Preview({ resume, templateId, lang, maxPages = 5, label, delay = 350 }) {
  const box = useRef(null)
  const [busy, setBusy] = useState(true)

  useEffect(() => {
    let cancelled = false
    const timer = setTimeout(async () => {
      setBusy(true)
      try {
        const blob = await toBlob({ resume, templateId, lang })
        if (cancelled) return
        const task = pdfjs.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) })
        const doc = await task.promise
        const canvases = []
        for (let i = 1; i <= Math.min(doc.numPages, maxPages) && !cancelled; i++) {
          const page = await doc.getPage(i)
          const viewport = page.getViewport({ scale: 2 })
          const canvas = document.createElement('canvas')
          canvas.width = viewport.width
          canvas.height = viewport.height
          canvas.className = 'sheet'
          await page.render({ canvas, viewport }).promise
          canvases.push(canvas)
        }
        task.destroy()
        if (!cancelled) box.current?.replaceChildren(...canvases)
      } catch (err) {
        console.error('preview failed', err)
      } finally {
        if (!cancelled) setBusy(false)
      }
    }, delay)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [resume, templateId, lang, maxPages, delay])

  return <div ref={box} className="pages" role="img" aria-label={label} aria-busy={busy} />
}
