import 'server-only'

import type { EventRecord } from '@/lib/content-contracts'

// Private staging fixture for the Milton workshop and STEM toy drive.
//
// Only the development-only preview in src/app/drafts/milton-events imports
// this module, and `next build` does not compile that preview (see
// pageExtensions in next.config.js). The records use the site's existing
// draft state (status 'draft', publicationState 'unpublished'), which
// toPublicEvent() already refuses to expose.
//
// There is deliberately no registration URL here. The Luma attendee link is
// added to the admin event record only after release is approved and the
// signed-out registration flow has been checked.

export const FULTON_ROOM_DISCLAIMER = 'This program content is neither sponsored, nor endorsed, nor approved by the Fulton County Library System or Fulton County Government.'
export const GEORGIA_QUESTIONS_EMAIL = 'pillarsoftechgeorgia@gmail.com'

const VENUE_NAME = 'Milton Branch Library'
const VENUE_ADDRESS = '855 Mayfield Rd., Milton, GA 30009'

export const miltonWorkshopRecord: EventRecord = {
  id: 'milton-christmas-maker-kit-workshop',
  slug: 'milton-christmas-maker-kit-workshop',
  branch: 'ga',
  title: 'Christmas Maker Kit Workshop',
  summary: 'Make a snowman out of pixels. Draw a winter picture and use an Arduino to put it on a small LCD screen. Free for kids; no coding experience needed.',
  description: [
    'Kids will work in pairs to draw a snowman or their own winter design on a small grid. Then they’ll use an Arduino to display it on an LCD screen. Our volunteers will walk them through it, and we’ll provide the materials. No coding experience needed.',
    'A parent or guardian should request one free spot per child. Space is limited. Wait for your Luma confirmation before assuming your spot is reserved.',
    FULTON_ROOM_DISCLAIMER,
  ].join('\n\n'),
  startsAt: '2026-12-21T12:30:00-05:00',
  endsAt: '2026-12-21T13:30:00-05:00',
  timezone: 'America/New_York',
  startLabel: 'Monday, Dec. 21, 2026',
  endLabel: '12:30–1:30 p.m. ET',
  location: `${VENUE_NAME}, ${VENUE_ADDRESS}`,
  programCategory: 'workshop',
  status: 'draft',
  media: {},
  resources: { registrationNote: 'Registration not open' },
  participantRegistrationState: 'closed',
  volunteerRegistrationState: 'closed',
  participantCapacity: 10,
  volunteerCapacity: null,
  outcomes: {},
  publicationState: 'unpublished',
}

export const miltonDriveRecord: EventRecord = {
  id: 'milton-stem-toy-drive',
  slug: 'milton-stem-toy-drive',
  branch: 'ga',
  title: 'STEM Toy Drive',
  summary: 'Bring a new STEM toy or sealed maker kit for Foster Care Support Foundation. Drop off at Milton Branch Library during the drive. No RSVP needed.',
  description: [
    'Pillars of Tech Georgia is collecting new STEM toys and sealed maker kits for Foster Care Support Foundation. Bring your donation to the collection bin at Milton Branch Library. You can drop something off even if you’re not attending the workshop.',
    'No used electronics, loose parts, opened kits or cash for this collection. This drive is separate from the free workshop. No donation is required to attend the workshop.',
  ].join('\n\n'),
  // The public drop-off window is not final (start follows the workshop; the
  // Wednesday cutoff is unconfirmed), so no machine-readable dates yet.
  startsAt: null,
  endsAt: null,
  timezone: 'America/New_York',
  startLabel: 'Dec. 21–23, 2026',
  endLabel: 'During library hours',
  location: `${VENUE_NAME}, ${VENUE_ADDRESS}`,
  programCategory: 'toy-drive',
  status: 'draft',
  media: {},
  resources: { registrationNote: 'No RSVP needed' },
  participantRegistrationState: 'closed',
  volunteerRegistrationState: 'closed',
  participantCapacity: null,
  volunteerCapacity: null,
  outcomes: {},
  publicationState: 'unpublished',
}

export type DraftFact = { label: string; value: string }
export type DraftFaq = { question: string; answer: string }

type DraftEntryBase = {
  record: EventRecord
  label: string
  headline: string
  detailLinkLabel: string
  art: 'lcd-snowman' | 'stem-kit-drive'
  artAlt: string
  card: { date: string; time: string; location: string }
  schedule: DraftFact[]
  overviewHeading: string
  overview: string[]
  facts: DraftFact[]
  faq: DraftFaq[]
  crossReference: { lead: string; linkLabel: string; slug: string; reviewNote?: string }
  reviewNotes: string[]
}

// The workshop is the only entry that can ever carry an RSVP. While it is a
// draft, that is plain status text with no link or QR.
export type WorkshopDraftEntry = DraftEntryBase & {
  kind: 'workshop'
  registrationStatus: 'Registration not open'
  signup: string
}

// The drive has no registration, checkout, or fundraising fields at all.
export type DriveDraftEntry = DraftEntryBase & {
  kind: 'drive'
  dropOffStatus: 'No RSVP needed'
  notAccepted: string
}

export type MiltonDraftEntry = WorkshopDraftEntry | DriveDraftEntry

export const miltonWorkshopDraft: WorkshopDraftEntry = {
  kind: 'workshop',
  record: miltonWorkshopRecord,
  label: 'Free workshop · Milton, GA',
  headline: 'Make a winter picture, one pixel at a time.',
  detailLinkLabel: 'Workshop details',
  art: 'lcd-snowman',
  artAlt: 'Pixel snowman on a green LCD-style display.',
  card: { date: 'Mon., Dec. 21, 2026', time: '12:30–1:30 p.m. ET', location: `${VENUE_NAME} · ${VENUE_ADDRESS}` },
  schedule: [
    { label: 'Date', value: 'Monday, Dec. 21, 2026' },
    { label: 'Time', value: '12:30–1:30 p.m. ET' },
    { label: 'Location', value: `${VENUE_NAME}, ${VENUE_ADDRESS}` },
  ],
  overviewHeading: 'What to expect',
  overview: [
    'Kids will work in pairs to draw a snowman or their own winter design on a small grid. Then they’ll use an Arduino to display it on an LCD screen. Our volunteers will walk them through it, and we’ll provide the materials. No coding experience needed.',
  ],
  facts: [
    { label: 'When', value: 'Monday, Dec. 21, 2026, 12:30–1:30 p.m. ET' },
    { label: 'Where', value: `${VENUE_NAME}, ${VENUE_ADDRESS}` },
    { label: 'Cost', value: 'Free' },
    { label: 'Spots', value: '10 participating children' },
    { label: 'Organizer', value: 'Pillars of Tech Georgia' },
  ],
  registrationStatus: 'Registration not open',
  signup: 'A parent or guardian should request one free spot per child. Space is limited. Wait for your Luma confirmation before assuming your spot is reserved.',
  faq: [
    { question: 'Do kids need to know how to code?', answer: 'No. We start with a pixel grid and walk through getting a design onto the screen.' },
    { question: 'Do I need to bring anything?', answer: 'We provide the workshop materials. A donation for the separate toy drive is optional.' },
    { question: 'Can I reserve for siblings?', answer: 'Request one free spot per child.' },
  ],
  crossReference: {
    lead: 'We’re also collecting new STEM toys and sealed maker kits for Foster Care Support Foundation. Bringing something is optional. No donation is needed to attend.',
    linkLabel: 'About the STEM Toy Drive',
    slug: 'milton-stem-toy-drive',
    reviewNote: 'Shown only if the toy drive is cleared for release too.',
  },
  reviewNotes: [
    'Room, exact schedule, and permission to announce are not confirmed.',
    'Luma was last verified closed (Dec. 10). No registration link or QR is included.',
    'The sibling answer stays short until the signed-out group-ticket flow is checked.',
  ],
}

export const miltonDriveDraft: DriveDraftEntry = {
  kind: 'drive',
  record: miltonDriveRecord,
  label: 'Drop-off drive · No RSVP',
  headline: 'Give another kid something to build.',
  detailLinkLabel: 'What to donate',
  art: 'stem-kit-drive',
  artAlt: 'A collection box with toy building blocks and a gear.',
  card: { date: 'Dec. 21–23, 2026', time: 'Begins after Monday’s workshop', location: `${VENUE_NAME} · ${VENUE_ADDRESS}` },
  schedule: [
    { label: 'Dates', value: 'Dec. 21–23, 2026' },
    { label: 'Hours', value: 'After Monday’s workshop through Wednesday, during library hours' },
    { label: 'Location', value: `${VENUE_NAME}, ${VENUE_ADDRESS}` },
  ],
  overviewHeading: 'How to donate',
  overview: [
    'Pillars of Tech Georgia is collecting new STEM toys and sealed maker kits for Foster Care Support Foundation. Bring your donation to the collection bin at Milton Branch Library. You can drop something off even if you’re not attending the workshop.',
  ],
  facts: [
    { label: 'What to bring', value: 'New STEM toys or sealed maker kits.' },
    { label: 'Where', value: `${VENUE_NAME}, ${VENUE_ADDRESS}` },
    { label: 'When', value: 'After Monday’s workshop through Wednesday, Dec. 23, during library hours while the bin is available.' },
    { label: 'Do I need to sign up?', value: 'No. Just drop off an eligible item during the collection window.' },
  ],
  dropOffStatus: 'No RSVP needed',
  notAccepted: 'No used electronics, loose parts, opened kits or cash for this collection. This drive is separate from the free workshop. No donation is required to attend the workshop.',
  faq: [],
  crossReference: {
    lead: 'On Monday, Dec. 21, we’re also running a free maker workshop for kids at the same library.',
    linkLabel: 'About the Christmas Maker Kit Workshop',
    slug: 'milton-christmas-maker-kit-workshop',
    reviewNote: 'Shown only if the workshop is cleared for release too.',
  },
  reviewNotes: [
    'The final Wednesday drop-off time is not confirmed. Bin placement is added only after the branch verifies it.',
    'If the workshop moves, pause this announcement until the branch reconfirms the bin start.',
  ],
}

export const miltonDrafts: MiltonDraftEntry[] = [miltonWorkshopDraft, miltonDriveDraft]

export function findMiltonDraft(slug: string): MiltonDraftEntry | null {
  return miltonDrafts.find((entry) => entry.record.slug === slug) ?? null
}
