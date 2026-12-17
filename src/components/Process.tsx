import clsx from 'clsx'
import Misreg from './Misreg'
import Reveal from './Reveal'
import { STEPS } from '../data'

export default function Process() {
  return (
    <section className="sec">
      <div className="wrap">
        <Misreg text="HOW IT WORKS" className="h2r text-pink" />
        <div className="mt-14 grid gap-10">
          {STEPS.map(([title, copy], i) => (
            <Reveal key={title} className={clsx('max-w-[560px]', i % 2 === 1 && 'md:ml-auto')}>
              <Misreg as="div" text={String(i + 1)} className="text-[90px] leading-[.9] text-pink md:text-[120px]" />
              <h3 className="mb-0 mt-1.5 font-display text-[28px] uppercase leading-tight">{title}</h3>
              <p className="m-0">{copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
