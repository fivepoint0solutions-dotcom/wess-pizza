import { TEL, PHONE } from '../data'
export default function Header() {
  return (
    <header className="top">
      <div className="top-in">
        <a href="#top" className="brand">WES'S <span>PIZZA</span><small>Takeout</small></a>
        <nav>
          <a href="#menu">Menu</a><a href="#gallery">Photos</a><a href="#visit">Hours</a>
          <a className="btn btn-white" href={TEL}>Call to Order {PHONE}</a>
        </nav>
      </div>
      <div className="checker" />
    </header>
  )
}
