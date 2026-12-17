import Misreg from './Misreg'
import Duo from './Duo'
import Reveal from './Reveal'
import { WORK, WORK_H, WORK_ROT } from '../data'

export default function Work() {
  return (
    <section id="work" className="sec">
      <div className="wrap">
        <Misreg text="FRESH OFF THE DRUM" className="h2r text-pink" />
        <div className="mt-12 columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
          {WORK.map((client, i) => (
            <Reveal key={client} i={i} drop rot={WORK_ROT[i]} className="group relative mb-3 break-inside-avoid border-2 border-ink md:mb-5">
              <Duo i={i + 20} label={client} style={{ height: WORK_H[i] }} />
              <em className="lbl pointer-events-none absolute bottom-2 left-2 z-10 border-2 border-ink bg-cream px-2 py-0.5 text-[11px] not-italic opacity-0 transition-opacity group-hover:opacity-100">{client}</em>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
