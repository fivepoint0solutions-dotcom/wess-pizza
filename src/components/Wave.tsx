import { CSSProperties } from 'react'
// Splits text into letters that ripple like a flag in a light breeze.
export default function Wave({ text, className = '' }: { text: string; className?: string }) {
  let n = 0
  return (
    <span className={`wave ${className}`} aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <span key={wi} className="ww" aria-hidden="true">
          {[...word].map((c, ci) => <span key={ci} className="wv" style={{ '--i': n++ } as CSSProperties}>{c}</span>)}
        </span>
      ))}
    </span>
  )
}
