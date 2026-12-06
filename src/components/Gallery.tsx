import { CSSProperties } from 'react'
import { GALLERY, bySlug, altText, IMG } from '../data'
import Reveal from './Reveal'
import { useReveal } from '../hooks'

function Card({ slug, i, onOpen }: { slug: string; i: number; onOpen: (s: string) => void }) {
  const m = bySlug[slug]; const ref = useReveal<HTMLButtonElement>()
  return (
    <button ref={ref} className={`card${i === 0 ? ' big' : ''}`} style={{ '--d': `${(i % 4) * 0.07}s` } as CSSProperties} onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`) }} onClick={() => onOpen(slug)} aria-label={`Enlarge ${m.name}`}>
      <img src={`${IMG}${slug}.jpg`} width={1000} height={800} loading={i < 4 ? 'eager' : 'lazy'} alt={altText(m)} />
      <span className="mag">⤢</span>
      <span className="cap">{m.name}<small>{m.desc}</small></span>
    </button>
  )
}
export default function Gallery({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section className="gallery-sec" id="gallery">
      <div className="wrap">
        <Reveal className="head"><h2>Fresh From the Oven</h2><p>Every one is on the menu, and every pizza is 2 for 1. <b>Tap a photo to see it bigger.</b></p></Reveal>
        <div className="grid">{GALLERY.map((s, i) => <Card key={s} slug={s} i={i} onOpen={onOpen} />)}</div>
      </div>
    </section>
  )
}
