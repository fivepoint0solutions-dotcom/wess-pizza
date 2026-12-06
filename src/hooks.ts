import { useEffect, useRef, useState } from 'react'
import { HOURS } from './data'

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
    io.observe(el); return () => io.disconnect()
  }, [])
  return ref
}

const fmt = (h: number) => `${h % 12 || 12}:00 ${h < 12 ? 'am' : 'pm'}`
export function useOpenStatus() {
  const [s, set] = useState<{ day: number; open: boolean; text: string } | null>(null)
  useEffect(() => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Edmonton', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]))
    const d = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), t = (+p.hour % 24) + +p.minute / 60, [o, c] = HOURS[d]
    if (t >= o && t < c) set({ day: d, open: true, text: `Open now — taking orders until ${fmt(c)} today` })
    else set({ day: d, open: false, text: `Closed right now — we open ${t < o ? `today at ${fmt(o)}` : `tomorrow at ${fmt(HOURS[(d + 1) % 7][0])}`}` })
  }, [])
  return s
}

export function useScrolled(px: number) {
  const [v, set] = useState(false)
  useEffect(() => { const f = () => set(scrollY > px); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [px])
  return v
}
