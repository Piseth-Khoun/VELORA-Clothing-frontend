import { MARQUEE } from '../data'
export default function Marquee() {
  return (
    <div className="flex h-11 items-center overflow-hidden border-b-2 border-ink bg-yellow" aria-label="Offers">
      <div className="marquee flex whitespace-nowrap">
        {Array.from({ length: 8 }, (_, i) => <span key={i} className="lbl pr-6 text-[13px]">{MARQUEE}</span>)}
      </div>
    </div>
  )
}
