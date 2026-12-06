import { TEL, PHONE } from '../data'
import { useOpenStatus } from '../hooks'
export default function Header() {
  const s = useOpenStatus()
  return (
    <header className="top">
      <div className="top-in">
        <a href="#top" className="brand">WES'S <span>PIZZA</span><small>Takeout</small></a>
        <p className={`status ${s ? (s.open ? 'open' : 'closed') : ''}`}>{s?.text ?? 'Takeout pizza in Cold Lake'}</p>
        <nav>
          <a href="#menu">Menu</a><a href="#gallery">Photos</a><a href="#visit">Hours</a>
          <a className="btn btn-white" href={TEL}>Call to Order {PHONE}</a>
        </nav>
      </div>
      <div className="checker" />
    </header>
  )
}
