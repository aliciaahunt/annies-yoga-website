import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { siteUrl } from '@/lib/siteUrl'

type RetreatRoomsProps = {
  photo: { src: string; alt: string }
  description: string
  rates: Record<string, string>
  paymentTerms: string
  onBook: () => void
  children?: ReactNode
}

export default function RetreatRooms({ photo, description, rates, paymentTerms, onBook, children }: RetreatRoomsProps) {
  return (
    <section className="retreat-detail-booking" id="rooms" aria-labelledby="rooms-heading">
      <div className="retreat-detail-rooms-layout section-shell">
        <img className="retreat-detail-room-photo" src={siteUrl(photo.src)} alt={photo.alt} loading="lazy" />
        <div>
          <header>
            <h2 id="rooms-heading">Rooms &amp; prices</h2>
            <p>{description}</p>
          </header>
          <dl className="retreat-room-prices">
            {Object.entries(rates).map(([title, price]) => (
              <div key={title}><dt>{title}</dt><dd>{price}</dd></div>
            ))}
          </dl>
          <p className="retreat-price-note">Prices per person for the retreat.</p>
          <div className="retreat-detail-booking-action">
            <p>{paymentTerms}</p>
            <button className="button button-dark" type="button" onClick={onBook}>Book with Annie <ArrowRight size={17} /></button>
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
