import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import { useState } from 'react'
import { decemberWorkshop as workshop, isWorkshopOpen, workshopDate } from './workshopsData'
import ClassReservationDialog, { type SelectedClass } from '@/components/ClassReservationDialog'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import { siteUrl } from '@/lib/siteUrl'

const eventStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: workshop.name,
  startDate: '2026-12-30T09:00:00Z',
  endDate: '2026-12-30T15:00:00Z',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  description: workshop.description,
  location: {
    '@type': 'Place',
    name: workshop.place,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Strabane',
      addressCountry: 'GB',
    },
  },
  organizer: { '@type': 'Organization', name: "Annie's Yoga", url: 'https://anniesyoga.uk/' },
  performer: [
    { '@type': 'Person', name: 'Annie McGowan' },
  ],
  offers: {
    '@type': 'Offer',
    url: 'https://anniesyoga.uk/workshops',
    price: workshop.price,
    priceCurrency: 'GBP',
    availability: 'https://schema.org/InStock',
  },
}

export default function WorkshopsPage() {
  const [selectedClass, setSelectedClass] = useState<SelectedClass | null>(null)

  const open = isWorkshopOpen()
  const requestPlace = () => setSelectedClass({ ...workshop, date: workshopDate(workshop) })

  return (
    <div className="workshops-page">
      <SiteHeader />

      <main>
        <section className="retreats-hero workshops-hero" aria-label="Yoga workshops introduction">
          <img
            src={siteUrl('/images/wall-yoga-class.jpg')}
            alt="An Iyengar yoga class turning toward the studio wall"
            fetchPriority="high"
          />
          <div className="retreats-hero-shade" aria-hidden="true" />
          <div className="retreats-hero-copy">
            <h1>Yoga <em>workshops</em></h1>
          </div>
        </section>

        <section className="retreat-rhythm" aria-labelledby="workshop-rhythm-heading">
          <div className="section-shell retreat-rhythm-inner">
            <h2 id="workshop-rhythm-heading">A day to deepen your practice</h2>
            <p>Workshops offer more time than a weekly class to explore poses in detail, ask questions and receive thoughtful, individual guidance.</p>
          </div>
        </section>

        <section className="retreats-upcoming workshops-upcoming" aria-labelledby="upcoming-workshops-heading">
          <div className="section-shell">
            <header className="retreats-section-heading">
              <div>
                <h2 id="upcoming-workshops-heading">Upcoming <em>workshops.</em></h2>
              </div>
            </header>

            {open ? (
              <div className="retreat-cards workshop-cards">
                <article className="retreat-card lift-card workshop-card workshop-card-featured">
                  <button className="retreat-card-image" type="button" onClick={requestPlace} aria-label={`View details for ${workshop.name}`}>
                    <img src={siteUrl('/images/class-yoga-props.jpg')} alt="Yoga props ready for practice" loading="lazy" />
                    <span>View workshop <ArrowRight size={16} aria-hidden="true" /></span>
                  </button>
                  <div className="retreat-card-topline"><span>Bookings open</span></div>
                  <div className="workshop-card-content">
                    <div className="retreat-card-body">
                      <p className="workshop-teacher-qualification">Five hours of yoga</p>
                      <h3>{workshop.name}</h3>
                      <p className="retreat-card-description">{workshop.description}</p>
                      <div className="retreat-card-meta">
                        <p className="retreat-card-date"><CalendarDays size={17} aria-hidden="true" /><time dateTime={workshop.eventDate}>{workshop.displayDate} · {workshop.time}</time></p>
                        <p className="retreat-card-location"><MapPin size={17} aria-hidden="true" />{workshop.place}</p>
                      </div>
                      <ul className="retreat-card-details">
                        {workshop.sessions.map(({ label, time }) => <li key={label}>{label} · {time}</li>)}
                        <li>£{workshop.price} per person</li>
                      </ul>
                    </div>
                    <button className="button button-dark" type="button" onClick={requestPlace}>
                      Request a place <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </div>
            ) : <p>New workshop dates will be announced here.</p>}
          </div>
        </section>

        <section className="retreat-journals" aria-labelledby="past-workshops-heading">
          <div className="section-shell">
            <header className="retreats-section-heading">
              <h2 id="past-workshops-heading">Past <em>Workshops</em></h2>
            </header>
            <div className="retreat-journal-cards">
              {!open && (
                <PastWorkshop image="class-yoga-props" name={workshop.name} date={workshop.displayDate}>
                  Five hours of yoga with Annie in Strabane, with a break for lunch between sessions.
                </PastWorkshop>
              )}
              <PastWorkshop image="aisling-guirke-workshop" name="Iyengar Yoga with Aisling Guirke" date="Saturday 24 October 2026">
                Aisling Guirke, a Level 3 Iyengar Yoga teacher, joined Annie at Christ Church in Strabane for a day of practice for all abilities.
              </PastWorkshop>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      {open && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventStructuredData) }} />}
      {selectedClass && <ClassReservationDialog selectedClass={selectedClass} onClose={() => setSelectedClass(null)} />}
    </div>
  )
}

function PastWorkshop({ image, name, date, children }: {
  image: string
  name: string
  date: string
  children: string
}) {
  return (
    <article className="retreat-journal-card">
      <div className="retreat-journal-card-image">
        <img src={siteUrl(`/images/${image}.jpg`)} alt="" loading="lazy" />
      </div>
      <div className="retreat-journal-card-copy">
        <h3>{name}</h3>
        <div className="retreat-journal-card-details">
          <span><CalendarDays size={17} aria-hidden="true" />{date}</span>
          <p>{children}</p>
        </div>
      </div>
    </article>
  )
}
