import { CSSProperties } from 'react'
import { MENU, TEL, PHONE } from '../data'
import Reveal from './Reveal'
import { useReveal } from '../hooks'

function Row({ i, onOpen }: { i: number; onOpen: (slug: string) => void }) {
  const m = MENU[i]; const ref = useReveal<HTMLLIElement>()
  return (
    <li ref={ref} tabIndex={0} style={{ '--d': `${(i % 2) * 0.06}s` } as CSSProperties}
      onClick={() => onOpen(m.slug)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen(m.slug) } }}>
      <b>{m.name}{m.tag && <small>{m.tag}</small>}</b><span className="pr">${m.price}</span><p>{m.desc}</p>
    </li>
  )
}
export default function Menu({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <section className="wrap" id="menu">
      <Reveal className="head"><h2>The Menu</h2><p>All prices are for <b>two pizzas</b>. Tap any item to see it.</p></Reveal>
      <ul className="menu">{MENU.map((_, i) => <Row key={i} i={i} onOpen={onOpen} />)}</ul>
      <Reveal className="after-menu">
        <div><h3>Hungry yet?</h3><p>Pick your two, call it in, and we'll have them hot when you walk up the alley.</p></div>
        <a className="btn btn-red btn-xl" href={TEL}>Call to Order {PHONE}</a>
      </Reveal>
    </section>
  )
}
