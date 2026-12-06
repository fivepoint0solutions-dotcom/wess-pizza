import { TEL, PHONE } from '../data'
import Reveal from './Reveal'
export default function Deal() {
  return (
    <section className="deal">
      <div className="checker" />
      <Reveal className="deal-in">
        <span className="deal-badge">2 for 1</span>
        <div>
          <h2>Buy one pizza, get the second free.</h2>
          <p>Mix and match any pizzas on the menu. The cheaper pizza in each pair is on us — and the menu prices below are already for two.</p>
        </div>
        <a className="btn btn-white" href={TEL}>Call to Order {PHONE}</a>
      </Reveal>
      <div className="checker" />
    </section>
  )
}
