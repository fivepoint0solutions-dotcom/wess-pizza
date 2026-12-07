import { CSSProperties } from 'react'
import { MENU, TEL, PHONE, IMG, altText } from '../data'
import Reveal from './Reveal'
import { useReveal } from '../hooks'

function Item({ i, onOpen }: { i: number; onOpen: (slug: string) => void }) {
  const m = MENU[i]
  const ref = useReveal<HTMLButtonElement>()
  const wide = i === MENU.length - 1
  return (
    <button ref={ref} className={`mcard${wide ? ' wide' : ''}`} style={{ '--d': `${(i % 3) * 0.08}s` } as CSSProperties} onClick={() => onOpen(m.slug)} aria-label={`${m.name}, $${m.price}. Enlarge photo`}>
      <span className="ph">
        <img src={`${IMG}${m.slug}.jpg`} width={1000} height={800} loading={i < 3 ? 'eager' : 'lazy'} alt={altText(m)} />
        <span className="mag" aria-hidden="true">⤢</span>
        {m.tag && <span className="mtag">{m.tag}</span>}
      </span>
      <span className="info">
        <span className="row"><b>{m.name}</b><span className="pr">${m.price}</span></span>
        <span className="desc">{m.desc}</span>
      </span>
    </button>
  )
}

export default function Menu({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section className="wrap" id="menu">
      <Reveal className="head"><h2>The Menu</h2><p>All prices are for <b>two pizzas</b>. Every pizza is 2 for 1. <b>Tap a photo to see it bigger.</b></p></Reveal>
      <div className="mgrid">{MENU.map((_, i) => <Item key={i} i={i} onOpen={onOpen} />)}</div>
      <Reveal className="after-menu">
        <div><h3>Hungry yet?</h3><p>Pick your two, call it in, and we'll have them hot when you walk up the alley.</p></div>
        <a className="btn btn-red btn-xl" href={TEL}>Call to Order {PHONE}</a>
      </Reveal>
    </section>
  )
}
