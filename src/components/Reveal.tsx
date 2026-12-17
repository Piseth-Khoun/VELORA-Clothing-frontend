import { useId, useRef, type ReactNode } from 'react'
import { motion } from 'motion/react'

type Props = { i?: number; className?: string; children: ReactNode; drop?: boolean; rot?: number }

/** Fade up with a random rotation that settles to 0; `drop` falls in from above and settles to `rot`. */
export default function Reveal({ i = 0, className, children, drop, rot = 0 }: Props) {
  const id = useId()
  const seed = Array.from(id).reduce((value, char) => (value * 31 + char.charCodeAt(0)) >>> 0, 0)
  const r = useRef((seed % 600) / 100 - 3)
  return (
    <motion.div className={className}
      initial={{ opacity: 0, y: drop ? -20 : 20, rotate: drop ? rot : r.current }}
      whileInView={{ opacity: 1, y: 0, rotate: drop ? rot : 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: i * (drop ? 0.05 : 0.06), duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}
