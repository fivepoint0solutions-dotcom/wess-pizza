import { TEL, PHONE, IMG } from '../data'
export default function Header() {
  return (
    <header className="top">
      <div className="top-in">
        <a href="#top" className="brand-logo" aria-label="Wes's Pizza, back to top">
          <img src={`${IMG}logo-mark.jpg`} width={63} height={63} alt="Wes's Pizza" />
        </a>
        <a href="#top" className="lockup">
          <b>Wes's Pizza</b>
          <span>Where fresh is always better</span>
        </a>
        <a className="btn btn-white btn-sm" href={TEL}>Call {PHONE}</a>
      </div>
      <div className="checker" />
    </header>
  )
}
