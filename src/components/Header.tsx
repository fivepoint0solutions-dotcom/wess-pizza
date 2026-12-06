import { TEL, PHONE, IMG } from '../data'
export default function Header() {
  return (
    <header className="top">
      <div className="top-in">
        <a href="#top" className="brand-logo" aria-label="Wes's Pizza, back to top">
          <img src={`${IMG}logo-mark.jpg`} width={63} height={63} alt="Wes's Pizza" />
        </a>
        <a className="btn btn-white" href={TEL}>Call to Order {PHONE}</a>
      </div>
      <div className="checker" />
    </header>
  )
}
