import { useState, type CSSProperties } from 'react'
import clsx from 'clsx'
import { art } from '../data'

type Props = { i?: number; src?: string; label?: string; className?: string; style?: CSSProperties }

/** Effect 3 — pink/blue duotone; hover (or tap on touch) reveals the original. */
export default function Duo({ i = 0, src, label, className, style }: Props) {
  const [on, setOn] = useState(false)
  return (
    <div role="img" aria-label={label ?? 'Print photo'} style={style}
      onClick={() => matchMedia('(hover: none)').matches && setOn(v => !v)}
      className={clsx('duo relative cursor-pointer overflow-hidden bg-blue', on && 'on', className)}>
      {src ? <img src={src} alt="" className="ph h-full w-full object-cover" />
           : <div className="ph h-full w-full" style={{ background: art(i) }} />}
    </div>
  )
}
