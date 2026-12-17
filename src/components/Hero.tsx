import Misreg from './Misreg'
import Duo from './Duo'

export default function Hero() {
  return (
    <section id="top" className="pb-24 pt-14">
      <div className="wrap">
        <Misreg as="h1" intro text="PRINT|LOUD.|PRINT SMALL." className="h1r text-pink" />
        <div className="mt-12 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <p className="m-0 max-w-[440px]">Offset Club is a risograph and screen-print studio in Glasgow. We print zines, posters, art prints and merch for artists, bands and small brands, in runs from fifty to five thousand.</p>
          <div className="relative w-full flex-none border-2 border-ink bg-cream p-2.5 md:w-[340px] md:rotate-3">
            <span className="absolute -top-3.5 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-[4deg] bg-yellow/85" />
            <Duo i={3} className="aspect-[4/5]" label="Risograph printer mid-print with posters stacked beside it" />
          </div>
        </div>
      </div>
    </section>
  )
}
