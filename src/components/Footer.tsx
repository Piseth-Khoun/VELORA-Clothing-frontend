import Misreg from './Misreg'
import { NAV, MAIL } from '../data'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-blue pb-10 pt-[72px] text-cream">
      <div className="wrap">
        <Misreg text="OFFSET CLUB" layer="text-pink" className="whitespace-nowrap text-[15.2vw] leading-[.85] tracking-[-.04em] text-cream" />
        <div className="mt-10 flex flex-wrap gap-6">
          {[...NAV, ['File guide', `mailto:${MAIL}?subject=File guide`], ['Instagram', 'https://instagram.com']].map(([n, h]) => (
            <a key={n} href={h} className="font-bold no-underline hover:underline">{n}</a>
          ))}
        </div>
        <small className="mt-8 block">Printed on recycled paper with soy-based inks. © 2026</small>
      </div>
    </footer>
  )
}
