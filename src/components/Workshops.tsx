import Misreg from './Misreg'
import Reveal from './Reveal'
import { WORKSHOPS, MAIL } from '../data'

export default function Workshops() {
  return (
    <section id="workshops" className="sec border-y-2 border-ink bg-pink text-cream">
      <div className="wrap">
        <Misreg text="LEARN TO RISO" className="h2r text-cream" />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {WORKSHOPS.map(([title, meta, copy], i) => (
            <Reveal key={title} i={i} className="border-2 border-cream p-7">
              <h3 className="font-display text-[34px] uppercase leading-none">{title}</h3>
              <div className="lbl mb-2 mt-3.5">{meta}</div>
              <p className="mb-5 mt-0">{copy}</p>
              <a className="btn !bg-cream !text-ink" href={`mailto:${MAIL}?subject=Book: ${title}`}>Book</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
