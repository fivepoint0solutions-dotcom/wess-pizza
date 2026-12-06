import { useEffect, useRef, useState, MouseEvent, TouchEvent } from 'react'
import { GALLERY, bySlug, altText, IMG } from '../data'

export default function Lightbox({ slug, onClose, onChange }: { slug: string | null; onClose: () => void; onChange: (s: string) => void }) {
  const [zoom, setZoom] = useState(false)
  const art = useRef<HTMLDivElement>(null)
  const tx = useRef(0)
  const idx = slug ? GALLERY.indexOf(slug) : -1
  const go = (d: number) => { onChange(GALLERY[(idx + d + GALLERY.length) % GALLERY.length]); setZoom(false) }
  useEffect(() => {
    if (!slug) return
    document.body.style.overflow = 'hidden'
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }
    addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  })
  if (!slug) return null
  const m = bySlug[slug]
  const origin = (e: MouseEvent) => { const r = art.current!.getBoundingClientRect(); art.current!.style.setProperty('--ox', `${(e.clientX - r.left) / r.width * 100}%`); art.current!.style.setProperty('--oy', `${(e.clientY - r.top) / r.height * 100}%`) }
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={e => { if (e.target === e.currentTarget) onClose() }}
      onTouchStart={(e: TouchEvent) => { tx.current = e.touches[0].clientX }} onTouchEnd={(e: TouchEvent) => { const d = e.changedTouches[0].clientX - tx.current; if (Math.abs(d) > 60) go(d < 0 ? 1 : -1) }}>
      <button className="lb-x" aria-label="Close" onClick={onClose} autoFocus>×</button>
      <button className="lb-n prev" aria-label="Previous" onClick={() => go(-1)}>‹</button>
      <figure>
        <div ref={art} className={`lb-art${zoom ? ' z' : ''}`} onClick={e => { origin(e); setZoom(z => !z) }} onMouseMove={e => zoom && origin(e)}>
          <img src={`${IMG}${slug}.jpg`} alt={altText(m)} />
        </div>
        <figcaption>{m.name} <span className="lbp">${m.price} for two</span><small>{m.note ?? m.desc}</small></figcaption>
      </figure>
      <button className="lb-n next" aria-label="Next" onClick={() => go(1)}>›</button>
    </div>
  )
}
