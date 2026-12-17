import Misreg from './Misreg'
import Duo from './Duo'
import { MAIL } from '../data'

export default function Studio() {
  return (
    <section id="studio" className="sec">
      <div className="wrap grid items-center gap-14 md:grid-cols-2">
        <Duo i={7} className="aspect-square border-2 border-ink" label="Inside the studio" />
        <div>
          <Misreg text="COME AND SEE THE MACHINES" className="h2r text-pink" />
          <p className="my-5">We’re in a railway arch in the East End. Drop in to talk through a project, or to pick up paper samples.</p>
          <p className="lbl">Arch 14, 70 Bain Street, Glasgow G40 2LA<br />Tue – Sat 10am – 6pm<br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
        </div>
      </div>
    </section>
  )
}
