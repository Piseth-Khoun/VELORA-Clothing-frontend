import Misreg from './Misreg'
import Duo from './Duo'
import Reveal from './Reveal'
import { PRODUCTS } from '../data'

export default function Products() {
  return (
    <section id="print" className="sec pt-0">
      <div className="wrap">
        <Misreg text="WHAT WE PRINT" className="h2r text-pink" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {PRODUCTS.map(([name, spec, price], i) => (
            <Reveal key={name} i={i} className="border-2 border-ink bg-cream">
              <Duo i={i + 10} className="aspect-[4/3] border-b-2 border-ink" label={name} />
              <div className="px-[18px] pb-5 pt-4">
                <h3 className="font-display text-3xl uppercase leading-none">{name}</h3>
                <p className="mb-3 mt-2 text-[13px] text-muted">{spec}</p>
                <span className="lbl">from {price} each</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
