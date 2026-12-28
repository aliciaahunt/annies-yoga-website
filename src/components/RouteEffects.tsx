import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/retreats/blue-haven': "The Blue Haven Yoga Retreat · 5–7 February 2027 | Annie's Yoga",
  '/retreats/italy': "Italy Yoga Retreat · 17–23 July 2027 | Annie's Yoga",
  '/': "Annie's Yoga | Yoga, Pilates & Retreats",
  '/schedule': "Classes | Annie's Yoga",
  '/retreats': "Retreats | Annie's Yoga",
  '/workshops': "Yoga Workshops | Annie's Yoga",
  '/private-classes': "Private Classes | Annie's Yoga",
  '/contact': "Contact | Annie's Yoga",
}

const pageDescriptions: Record<string, string> = {
  '/retreats/blue-haven': "Join Annie for a weekend of yoga at The Blue Haven in Kilcar, Co. Donegal, 5–7 February 2027. See the weekend programme, room prices and booking details.",
  '/retreats/italy': "Join Annie at Locanda, Italy, from 17–23 July 2027. Explore the setting, room options, meals and booking details for this summer yoga retreat.",
  '/': "Welcoming yoga and Pilates classes, private sessions and retreats with Annie in Strabane and Castlederg, Northern Ireland.",
  '/schedule': "View Annie's weekly yoga and Pilates class timetable in Strabane and Castlederg.",
  '/retreats': "Explore restorative yoga and Pilates retreats with Annie.",
  '/workshops': "Explore upcoming Iyengar yoga workshops with Annie and guest teachers in Strabane.",
  '/private-classes': "Explore one-to-one and private group yoga sessions shaped around your needs.",
  '/contact': "Contact Annie about yoga and Pilates classes, private sessions and retreats.",
}

export default function RouteEffects() {
  const pathname = useLocation().pathname.replace(/\/$/, '') || '/'
  const navigationType = useNavigationType()

  useEffect(() => {
    document.title = pageTitles[pathname] ?? "Page not found | Annie's Yoga"
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = pageDescriptions[pathname] ?? "Annie's Yoga in Strabane and Castlederg, Northern Ireland."
    if (navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [navigationType, pathname])

  return null
}
