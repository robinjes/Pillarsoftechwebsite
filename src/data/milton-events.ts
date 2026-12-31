import type { EventRecord } from '@/lib/content-contracts'

export const FULTON_ROOM_DISCLAIMER = 'This program content is neither sponsored, nor endorsed, nor approved by the Fulton County Library System or Fulton County Government.'
export const GEORGIA_QUESTIONS_EMAIL = 'pillarsoftechgeorgia@gmail.com'

export const VENUE_NAME = 'Milton Branch Library'
export const VENUE_ADDRESS = '855 Mayfield Rd., Milton, GA 30009'
const WORKSHOP_LUMA_EVENT_ID = 'evt-5QW05CUQZuS4dA2'

export const workshopOverview = 'Kids will work in pairs to draw a snowman or another winter design on a grid, then use an Arduino to show it on an LCD screen. Volunteers will guide them through each step. Materials are provided, and no coding experience is needed.'
export const workshopSignup = 'There are 10 spots. A parent or guardian should request one free spot per child and wait for confirmation.'
export const driveOverview = 'Bring a new STEM toy or sealed maker kit to the collection bin at Milton Branch Library. Pillars of Tech Georgia is collecting donations for Foster Care Support Foundation.'
export const driveNotAccepted = 'We can’t accept used electronics, loose parts, opened kits or cash.'

export const miltonWorkshopRecord = {
  id: 'milton-christmas-maker-kit-workshop',
  slug: 'milton-christmas-maker-kit-workshop',
  branch: 'ga',
  title: 'Christmas Maker Kit Workshop',
  summary: 'A free workshop for kids. Draw a winter picture and use an Arduino to display it on a small LCD screen. No coding experience needed.',
  description: [
    workshopOverview,
    workshopSignup,
    FULTON_ROOM_DISCLAIMER,
  ].join('\n\n'),
  startsAt: '2026-12-21T12:30:00-05:00',
  endsAt: '2026-12-21T13:30:00-05:00',
  timezone: 'America/New_York',
  startLabel: 'Monday, Dec. 21, 2026',
  endLabel: '12:30–1:30 p.m. ET',
  location: `${VENUE_NAME}, ${VENUE_ADDRESS}`,
  programCategory: 'workshop',
  status: 'upcoming',
  media: {
    image: '/images/events/milton/lcd-snowman.svg',
    imageAlt: 'Pixel snowman on a green LCD-style display.',
  },
  resources: { registrationLink: `https://luma.com/event/${WORKSHOP_LUMA_EVENT_ID}` },
  participantRegistrationState: 'closed',
  volunteerRegistrationState: 'closed',
  participantCapacity: 10,
  volunteerCapacity: null,
  outcomes: {},
  publicationState: 'published',
} satisfies EventRecord

export const miltonDriveRecord = {
  id: 'milton-stem-toy-drive',
  slug: 'milton-stem-toy-drive',
  branch: 'ga',
  title: 'STEM Toy Drive',
  summary: 'Bring a new STEM toy or sealed maker kit for Foster Care Support Foundation.',
  description: [driveOverview, driveNotAccepted, 'Monday drop-off starts after the workshop. For the final Wednesday drop-off time, check with Pillars of Tech Georgia.', FULTON_ROOM_DISCLAIMER].join('\n\n'),
  // Keep the exact drop-off times unset until they are confirmed.
  startsAt: null,
  endsAt: null,
  timezone: 'America/New_York',
  startLabel: 'Dec. 21–23, 2026',
  endLabel: 'During library hours',
  location: `${VENUE_NAME}, ${VENUE_ADDRESS}`,
  programCategory: 'toy-drive',
  status: 'upcoming',
  media: {
    image: '/images/events/milton/stem-kit-drive.svg',
    imageAlt: 'A collection box with toy building blocks and a gear.',
  },
  resources: { registrationNote: 'No RSVP needed' },
  participantRegistrationState: 'closed',
  volunteerRegistrationState: 'closed',
  participantCapacity: null,
  volunteerCapacity: null,
  outcomes: {},
  publicationState: 'published',
} satisfies EventRecord

const workshopGallery = [
  '/images/events/milton/workshop-01.webp',
  '/images/events/milton/workshop-02.webp',
  '/images/events/milton/workshop-03.webp',
  '/images/events/milton/workshop-04.webp',
  '/images/events/milton/workshop-05.webp',
]

const workshopGalleryAlts = [
  'Families seen from behind at a long table, facing a screen that shows an Arduino board and an LCD.',
  'A volunteer leans over a table of Arduino parts to help two children, who are seen from behind.',
  'A volunteer holds wires over an Arduino board while two children, seen from behind, follow along.',
  'A volunteer unpacks a parts box at a table where two participants are working. Their faces are blurred.',
  'Volunteers set up beside families and participants at two tables. Two participants’ faces are blurred.',
]

// Mirror the published recaps for environments without the live event records.
export const miltonEventRecords: readonly EventRecord[] = [
  {
    ...miltonWorkshopRecord,
    summary: 'Our first event in Georgia. Kids and parents worked with Arduino parts alongside student volunteers at Milton Branch Library.',
    description: [
      'On December 21, families joined us at Milton Branch Library for the first Pillars of Tech Georgia event.',
      'Kids and parents sat down together with Arduino boards, wires, and small electronic parts, and student volunteers helped them at the tables.',
      'We planned the workshop around a small LCD screen. Each character on it is a grid of dots, five across and eight down, and the code decides which dots light up. That’s enough to draw a snowman.',
      FULTON_ROOM_DISCLAIMER,
    ].join('\n\n'),
    status: 'completed',
    media: {
      image: workshopGallery[0],
      imageAlt: workshopGalleryAlts[0],
      gallery: workshopGallery,
      galleryAlts: workshopGalleryAlts,
    },
  },
  {
    ...miltonDriveRecord,
    summary: 'A collection of new STEM toys and sealed maker kits for Foster Care Support Foundation.',
    description: [
      'From December 21 to 23, Pillars of Tech Georgia had a collection bin at Milton Branch Library for new STEM toys and sealed maker kits, to benefit Foster Care Support Foundation.',
      'Donations are now closed.',
      FULTON_ROOM_DISCLAIMER,
    ].join('\n\n'),
    status: 'completed',
  },
]
