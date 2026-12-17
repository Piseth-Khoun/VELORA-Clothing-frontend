import Misreg from './Misreg'
import Reveal from './Reveal'
import { INKS } from '../data'

export default function Inks() {
  return (
    <section id="inks" className="sec">
      <div className="wrap">
        <Misreg text="EIGHT INKS" className="h2r text-pink" />
        <p className="mt-4">Mix any two, three or four.</p>
        <div className="mt-10 flex gap-7 overflow-x-auto pb-3 md:justify-between md:overflow-visible">
          {INKS.map(([name, hex], i) => (
            <Reveal key={name} i={i} className="flex-none text-center">
              <div className="mx-auto mb-3 h-[84px] w-[84px] rounded-full border-2 border-ink transition-transform hover:scale-110 md:h-[110px] md:w-[110px]" style={{ background: hex }} />
              <span className="lbl">{name}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
