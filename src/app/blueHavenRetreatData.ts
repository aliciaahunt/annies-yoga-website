import type { RetreatPhotoGalleryData } from '@/components/RetreatPhotoGallery'

export const blueHavenEnquiry = { enquiryType: 'Retreats', subject: 'The Blue Haven weekend retreat, 5–7 February 2027' } as const
export const blueHavenRates = { 'Shared room': '€395', 'Single room': '€480' }

const blueHavenImagePath = '/images/retreats/upcoming/blue-haven'

export const blueHavenPhotos = {
  bay: { src: `${blueHavenImagePath}/donegal-bay-view.png`, alt: 'A sweeping view over the beach and Donegal Bay near The Blue Haven' },
  coast: { src: `${blueHavenImagePath}/donegal-coast.jpg`, alt: 'The Atlantic Ocean viewed from the green Donegal coast near The Blue Haven' },
  cottages: { src: `${blueHavenImagePath}/blue-haven-cottages.jpg`, alt: 'An aerial view of the thatched Blue Haven cottages beside the Donegal coast' },
  bedroom: { src: `${blueHavenImagePath}/sea-view-bedroom.jpg`, alt: 'A bright bedroom prepared for guests at The Blue Haven' },
  diningRoom: { src: `${blueHavenImagePath}/sea-view-dining-room.png`, alt: 'The sea-view dining room at The Blue Haven' },
}

export const blueHavenGallery: RetreatPhotoGalleryData = {
  title: 'The Blue Haven',
  meta: 'A coastal weekend retreat in South Donegal',
  photos: Object.values(blueHavenPhotos),
}
