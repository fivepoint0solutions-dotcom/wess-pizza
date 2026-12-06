import { CSSProperties, ReactNode } from 'react'
import { useReveal } from '../hooks'
export default function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: any }) {
  const ref = useReveal<HTMLElement>()
  return <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}s` } as CSSProperties}>{children}</Tag>
}
