import 'server-only'

import {
  driveNotAccepted,
  driveOverview,
  miltonDriveRecord,
  miltonWorkshopRecord,
  VENUE_ADDRESS,
  VENUE_NAME,
  workshopOverview,
  workshopSignup,
} from '@/data/milton-events'

type DraftEntryBase = {
  label: string
  headline: string
  detailLinkLabel: string
  card: { date: string; time: string; location: string }
  schedule: { label: string; value: string }[]
  overviewHeading: string
  overview: string
  crossReference: { linkLabel: string; slug: string; note?: string }
}

export type WorkshopDraftEntry = DraftEntryBase & {
  kind: 'workshop'
  record: typeof miltonWorkshopRecord
  signup: string
}

// The drive has no registration, checkout, or fundraising fields at all.
export type DriveDraftEntry = DraftEntryBase & {
  kind: 'drive'
  record: typeof miltonDriveRecord
  dropOffStatus: 'No RSVP needed'
  notAccepted: string
}

export type MiltonDraftEntry = WorkshopDraftEntry | DriveDraftEntry

export const miltonWorkshopDraft: WorkshopDraftEntry = {
  kind: 'workshop',
  record: miltonWorkshopRecord,
  label: 'Free workshop · Milton, GA',
  headline: 'A hands-on Arduino workshop for kids.',
  detailLinkLabel: 'Workshop details',
  card: { date: 'Mon., Dec. 21, 2026', time: '12:30–1:30 p.m. ET', location: `${VENUE_NAME} · ${VENUE_ADDRESS}` },
  schedule: [
    { label: 'Date', value: 'Monday, Dec. 21, 2026' },
    { label: 'Time', value: '12:30–1:30 p.m. ET' },
    { label: 'Location', value: `${VENUE_NAME}, ${VENUE_ADDRESS}` },
  ],
  overviewHeading: 'What to expect',
  overview: workshopOverview,
  signup: workshopSignup,
  crossReference: {
    linkLabel: 'About the STEM Toy Drive',
    slug: 'milton-stem-toy-drive',
    note: 'Donations are optional for workshop participants.',
  },
}

export const miltonDriveDraft: DriveDraftEntry = {
  kind: 'drive',
  record: miltonDriveRecord,
  label: 'Drop-off drive · Milton, GA',
  headline: 'Benefiting Foster Care Support Foundation.',
  detailLinkLabel: 'What to donate',
  card: { date: 'Dec. 21–23, 2026', time: 'Begins after Monday’s workshop', location: `${VENUE_NAME} · ${VENUE_ADDRESS}` },
  schedule: [
    { label: 'Dates', value: 'Dec. 21–23, 2026' },
    { label: 'Hours', value: 'During library hours, starting after Monday’s workshop' },
    { label: 'Location', value: `${VENUE_NAME}, ${VENUE_ADDRESS}` },
  ],
  overviewHeading: 'How to donate',
  overview: driveOverview,
  dropOffStatus: 'No RSVP needed',
  notAccepted: driveNotAccepted,
  crossReference: {
    linkLabel: 'About the Christmas Maker Kit Workshop',
    slug: 'milton-christmas-maker-kit-workshop',
  },
}

export const miltonDrafts: MiltonDraftEntry[] = [miltonWorkshopDraft, miltonDriveDraft]

export function findMiltonDraft(slug: string): MiltonDraftEntry | null {
  return miltonDrafts.find((entry) => entry.record.slug === slug) ?? null
}
