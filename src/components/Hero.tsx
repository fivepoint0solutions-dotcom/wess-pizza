import { TEL, PHONE, IMG } from '../data'
import Reveal from './Reveal'
import Wave from './Wave'
export default function Hero() {
  return (
    <div className="hero-bg">
    <section className="hero">
      <Reveal className="hero-copy">
        <h1><Wave text="WES'S" /> <em><Wave text="PIZZA" className="grad" /></em></h1>
        <p className="tag"><Wave text="Where fresh is always better" /></p>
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
