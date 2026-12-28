import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowLeft } from 'lucide-react'
import { blueHavenEnquiry, blueHavenPhotos, blueHavenRates } from '@/app/blueHavenRetreatData'
import EnquiryDialog, { type EnquiryDialogHandle } from '@/components/EnquiryDialog'
import RetreatRooms from '@/components/RetreatRooms'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import { siteUrl } from '@/lib/siteUrl'

const programme = [
  {
    date: 'Friday 5 February',
    photo: blueHavenPhotos.cottages,
    events: [
      ['6pm', 'Arrival, tea and sandwiches'],
      ['7–9pm', 'Yoga'],
    ],
  },
  {
    date: 'Saturday 6 February',
    photo: blueHavenPhotos.coast,
    events: [
      ['7–9am', 'Breakfast'],
      ['10am–1pm', 'Yoga'],
      ['1–2pm', 'Lunch'],
      ['2–4pm', 'Free time'],
      ['4–6pm', 'Restorative yoga'],
      ['7pm', 'Dinner'],
    ],
  },
  {
    date: 'Sunday 7 February',
    photo: blueHavenPhotos.diningRoom,
    events: [
      ['7–9am', 'Breakfast'],
      ['10am–1pm', 'Yoga'],
      ['1pm', 'Carvery dinner'],
    ],
  },
]

export default function BlueHavenRetreatPage() {
  const enquiry = useRef<EnquiryDialogHandle>(null)

  return (
    <div className="retreat-detail-page">
      <SiteHeader />
      <main>
        <EnquiryDialog ref={enquiry} />
        <section className="retreat-detail-hero">
          <img src={siteUrl(blueHavenPhotos.bay.src)} alt={blueHavenPhotos.bay.alt} fetchPriority="high" />
          <div className="retreat-detail-hero-content section-shell">
            <Link className="retreat-detail-back" to="/retreats"><ArrowLeft size={16} /> All retreats</Link>
            <p className="retreat-detail-eyebrow">5–7 February 2027 · Kilcar, Co. Donegal</p>
            <h1>A weekend at<br /><em>The Blue Haven</em></h1>
            <a className="button button-light" href="#programme">Weekend programme <ArrowDown size={16} /></a>
          </div>
        </section>

        <section className="retreat-detail-stay section-shell" id="programme" aria-labelledby="programme-heading">
          <header>
            <p className="retreat-detail-eyebrow">10 hours of yoga with Annie</p>
            <h2 id="programme-heading">Weekend <em>programme</em></h2>
          </header>
          <div className="retreat-detail-stay-grid retreat-programme">
            {programme.map(({ date, photo, events }) => (
              <article key={date}>
                <img src={siteUrl(photo.src)} alt={photo.alt} loading="lazy" />
                <h3>{date}</h3>
                <ul aria-label={date}>
                  {events.map(([time, activity]) => (
                    <li key={time}><span>{time}</span> {activity}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <RetreatRooms
          photo={blueHavenPhotos.bedroom}
          description="Both room options include all meals throughout the weekend."
          rates={blueHavenRates}
          paymentTerms="A non-refundable deposit of €100 is due when you book. The balance is due 24 hours before arrival."
          onBook={() => enquiry.current?.open(blueHavenEnquiry)}
        />
      </main>
      <SiteFooter />
    </div>
  )
}
