import { HOURS, TEL, PHONE, IMG } from '../data'
import { useOpenStatus } from '../hooks'
import Reveal from './Reveal'

export function Pierogi() {
  return (
    <Reveal className="wrap pierogi">
      <div className="pier-art"><img src={`${IMG}pierogies.jpg`} width={1000} height={800} loading="lazy" alt="Pierogies on a patterned blue plate with a dollop of sour cream" /></div>
      <div>
        <h2>Frozen Pizza Pierogies</h2>
        <p className="price">$20 <small>for 12</small></p>
        <p>Pizza night, pierogi style. Grab a dozen frozen to cook at home, in three flavours:</p>
        <ul className="flav">
          <li><b>Cheese</b> Sauce, cheese</li><li><b>Pepperoni</b> Sauce, pepperoni, cheese</li><li><b>Hawaiian</b> Sauce, ham, pineapple, cheese</li>
        </ul>
      </div>
    </Reveal>
  )
}

export function Visit() {
  const s = useOpenStatus(); const row = s ? (s.day === 0 ? 2 : s.day === 6 ? 1 : 0) : -1
  const rows = [['Monday – Friday', '2:00 pm – 9:00 pm'], ['Saturday', '2:00 pm – 10:00 pm'], ['Sunday', '2:00 pm – 8:00 pm']]
  void HOURS
  return (
    <section className="visit" id="visit">
      <div className="checker" />
      <div className="wrap visit-in">
        <Reveal>
          <h2>Hours &amp; Ordering</h2>
          <p>Call ahead and your pizza will be hot when you get here — or have it delivered through Uber Eats.</p>
          <table className="hours"><tbody>{rows.map((r, i) => <tr key={i} className={i === row ? 'today' : ''}><td>{r[0]}</td><td>{r[1]}</td></tr>)}</tbody></table>
        </Reveal>
        <Reveal delay={0.1}>
          <h3>How to Order</h3>
          <p className="addr">In the Back Alley<br />5111 50 Ave, Cold Lake, Alberta</p>
          <p>Pick your pizzas from the menu, then call to place your order for pickup — or have it delivered through Uber Eats.</p>
          <div className="cta">
            <a className="btn btn-white" href={TEL}>Call to Order {PHONE}</a>
            <a className="btn btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=5111+50+Ave+Cold+Lake+Alberta">Get Directions</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <p><b>Thank you for supporting Wes's Pizza!</b></p>
      <p>5111 50 Ave, Cold Lake, Alberta · Takeout · Delivery through Uber Eats · In the Back Alley · <a href={TEL}>{PHONE}</a></p>
      <p className="credit">Design &amp; development by <a href="https://fivepoint0solutions.com" target="_blank" rel="noopener">Five Point O Solutions</a> · <a href="https://fivepoint0solutions.com" target="_blank" rel="noopener">fivepoint0solutions.com</a> · <a href="mailto:fivepoint0solutions@gmail.com">fivepoint0solutions@gmail.com</a></p>
    </footer>
  )
}
