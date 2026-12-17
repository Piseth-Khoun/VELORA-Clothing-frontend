import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV, MAIL } from '../data'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <nav className="sticky top-0 z-50 h-20 border-b-2 border-ink bg-paper">
        <div className="wrap flex h-full items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-display text-[26px] uppercase no-underline">
            <i className="block h-4 w-4 rounded-full bg-pink" />Offset Club
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {NAV.map(([n, h]) => <a key={h} href={h} className="text-sm font-bold no-underline hover:text-pink">{n}</a>)}
            <a className="btn" href={`mailto:${MAIL}?subject=Quote`}>Get a quote</a>
          </div>
          <button className="btn flex items-center gap-2 md:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
            {open ? <X size={16} /> : <Menu size={16} />}{open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>
      {open && (
        <div id="menu" className="fixed inset-0 z-40 flex flex-col justify-center gap-1.5 bg-paper p-8 pt-24">
          {NAV.map(([n, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="font-display text-[14vw] uppercase leading-none text-pink no-underline">{n}</a>
          ))}
        </div>
      )}
    </>
  )
}
