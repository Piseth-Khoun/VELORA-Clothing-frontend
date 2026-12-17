import { useState } from 'react'
import { motion } from 'motion/react'
import clsx from 'clsx'
import { useMobile } from '../lib/useMobile'

type Props = { text: string; as?: 'h1' | 'h2' | 'div'; className?: string; layer?: string; intro?: boolean }

/** Effect 1 — two ink layers, the top one multiplied and offset; hover snaps them into register. */
export default function Misreg({ text, as: Tag = 'h2', className, layer = 'text-blue', intro }: Props) {
  const mobile = useMobile()
  const [hover, setHover] = useState(false)
  const o = mobile ? 2 : 4
  const lines = text.split('|')
  const body = lines.map((l, i) => <span key={i} className="block">{l}</span>)
  return (
    <Tag className={clsx('relative block font-display uppercase', className)} aria-label={lines.join(' ')}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <span aria-hidden className="block">{body}</span>
      <motion.span aria-hidden className={clsx('absolute inset-0 mix-blend-multiply', layer)}
        initial={intro ? { x: 30, y: 30 } : false}
        animate={hover ? { x: 0, y: 0 } : { x: o, y: o * 0.75 }}
        transition={{ duration: intro && !hover ? 1.2 : 0.35, ease: [0.22, 1, 0.36, 1] }}>{body}</motion.span>
    </Tag>
  )
}
