import { TEL, PHONE, IMG } from '../data'
import { useOpenStatus } from '../hooks'
import Reveal from './Reveal'
export default function Hero() {
  const s = useOpenStatus()
  return (
    <div className="hero-bg">
      {[1,2,3,4,5,6,7].map(n => <i key={n} className={`pep p${n}`} aria-hidden="true" />)}
    <section className="hero">
      <Reveal className="hero-copy">
        <p className={`status ${s ? (s.open ? 'open' : 'closed') : ''}`}><i /><span>{s?.text ?? 'Takeout pizza in Cold Lake'}</span></p>
        <h1>WES'S <em>PIZZA</em></h1>
        <p className="tag">Where fresh is always better</p>
        <p className="lead">Takeout pizzas loaded the way they should be — from a classic Cheese or Pepperoni to Wes's Special and the fully Loaded. Buy one, get one free. Every night.</p>
        <div className="cta">
          <a className="btn btn-red" href={TEL}>Call {PHONE}</a>
          <a className="btn btn-line" href="#menu">See the Menu</a>
        </div>
        <p className="where">In the Back Alley · 5111 50 Ave, Cold Lake</p>
      </Reveal>
      <Reveal className="hero-logo" delay={0.15}>
        <img src={`${IMG}logo.jpg`} width={1080} height={1077} alt="Wes's Pizza logo: a smiling chef in a black hat holding a pepperoni pizza. Where fresh is always better. In the Back Alley. 780-661-2088" />
      </Reveal>
    </section>
    </div>
  )
}
