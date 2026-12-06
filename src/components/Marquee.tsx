const BITS = ['2 for 1 pizza', 'Where fresh is always better', 'In the back alley', 'Takeout & Uber Eats', 'Call 780-661-2088']
export default function Marquee() {
  const row = [...BITS, ...BITS].map((b, i) => <span key={i}>{b}<i /></span>)
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">{row}{row}</div>
    </div>
  )
}
