import { useEffect, useState } from 'react'
import { GALLERY, TEL } from './data'
import { useScrolled } from './hooks'
import Header from './components/Header'
import Hero from './components/Hero'
import Deal from './components/Deal'
import Marquee from './components/Marquee'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Lightbox from './components/Lightbox'
import { Pierogi, Visit, Footer } from './components/Rest'

export default function App() {
  const [open, setOpen] = useState<string | null>(null)
  const show = useScrolled(420)
  useEffect(() => {
    const f = () => document.documentElement.style.setProperty('--sp', String(scrollY / Math.max(1, document.body.scrollHeight - innerHeight)))
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  const openPhoto = (s: string) => { if (GALLERY.includes(s)) setOpen(s) }
  return (
    <>
      <div className="progress" />
      <Header />
      <main id="top">
        <Hero /><Marquee /><Deal /><Menu onOpen={openPhoto} /><Gallery onOpen={openPhoto} /><Pierogi /><Visit />
      </main>
      <Footer />
      <div className={`sticky${show ? ' show' : ''}`} role="navigation" aria-label="Order">
        <a className="btn btn-red" href={TEL}>Call to Order</a>
        <a className="btn btn-dark" href="#menu">Menu</a>
      </div>
      <Lightbox slug={open} onClose={() => setOpen(null)} onChange={setOpen} />
    </>
  )
}
