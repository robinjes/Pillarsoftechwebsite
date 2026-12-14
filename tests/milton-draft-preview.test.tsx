import { readdirSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, relative, sep } from 'node:path'

import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import MiltonDraftCardsPage from '@/app/drafts/milton-events/page.dev'
import MiltonDraftDetailPage from '@/app/drafts/milton-events/[slug]/page.dev'
import { miltonDriveDraft, miltonDrafts, miltonWorkshopDraft } from '@/app/drafts/milton-events/_draft/milton-events'
import {
  FULTON_ROOM_DISCLAIMER,
  miltonDriveRecord,
  miltonWorkshopRecord,
} from '@/data/milton-events'
import { eventRecordSchema } from '@/lib/content-contracts'
import { getPublicEventSnapshot, toPublicEvent } from '@/lib/event-snapshot'

const root = process.cwd()
const draftRoot = join(root, 'src/app/drafts')
const read = (relativePath: string) => readFileSync(join(root, relativePath), 'utf8')

function filesUnder(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name)
    return statSync(path).isDirectory() ? filesUnder(path) : [path]
  })
}

afterEach(cleanup)

const internalCopy = /\b(?:private draft|draft preview|review note|not published|cleared for release)\b/i
const workshopRegistrationUrl = 'https://luma.com/event/evt-5QW05CUQZuS4dA2'
describe('Milton public event records', () => {
  it('publishes both events for Georgia through the public event mapper', () => {
    for (const record of [miltonWorkshopRecord, miltonDriveRecord]) {
      expect(eventRecordSchema.safeParse(record).success).toBe(true)
      expect(record.status).toBe('upcoming')
      expect(record.publicationState).toBe('published')
      expect(record.branch).toBe('ga')
      expect(getPublicEventSnapshot().find((event) => event.id === record.id)).toEqual(toPublicEvent(record))
    }
  })

  it('keeps the workshop at Dec. 21, 12:30–1:30 p.m. Eastern', () => {
    const eastern = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    })
    expect(eastern.format(new Date(miltonWorkshopRecord.startsAt!))).toBe('12/21/2026, 12:30')
    expect(eastern.format(new Date(miltonWorkshopRecord.endsAt!))).toBe('12/21/2026, 13:30')
    expect(miltonWorkshopRecord.timezone).toBe('America/New_York')
    expect(miltonWorkshopRecord.endLabel).toBe('12:30–1:30 p.m. ET')
    expect(miltonWorkshopRecord.participantCapacity).toBe(10)
  })

  it('opens participant registration on Luma for the workshop only', () => {
    expect(miltonWorkshopRecord.resources.registrationLink).toBe(workshopRegistrationUrl)
    expect(miltonWorkshopRecord.participantRegistrationState).toBe('closed')
    expect(toPublicEvent(miltonDriveRecord)?.registrationLink).toBeUndefined()
    expect(miltonDriveRecord.participantRegistrationState).toBe('closed')
  })

  it('never gives the drive an RSVP, checkout, or fundraising field', () => {
    expect(miltonDriveDraft).not.toHaveProperty('registrationEmbed')
    expect(miltonDriveDraft).not.toHaveProperty('signup')
    expect(miltonDriveDraft.dropOffStatus).toBe('No RSVP needed')
    expect(JSON.stringify(miltonDriveDraft)).not.toMatch(/6 p\.m\.|donate now|checkout/i)
  })
})

describe('Milton draft guard', () => {
  it('only treats .dev.tsx files as routes under next dev', () => {
    const require = createRequire(import.meta.url)
    const configPath = join(root, 'next.config.js')
    const load = (nodeEnv: string) => {
      vi.stubEnv('NODE_ENV', nodeEnv)
      delete require.cache[require.resolve(configPath)]
      const config = require(configPath) as { pageExtensions: string[] }
      vi.unstubAllEnvs()
      return config.pageExtensions
    }
    expect(load('development')).toContain('dev.tsx')
    expect(load('production')).not.toContain('dev.tsx')
    expect(load('production')).toEqual(['tsx', 'ts', 'jsx', 'js'])
  })

  it('has no route file under src/app/drafts that a production build would compile', () => {
    const special = /^(page|layout|route|template|default|loading|error|not-found|global-error|opengraph-image|twitter-image|icon|apple-icon|sitemap|robots|manifest)\./
    const routeFiles = filesUnder(draftRoot).filter((file) => special.test(file.split(sep).pop() ?? ''))
    expect(routeFiles.length).toBeGreaterThan(0)
    for (const file of routeFiles) expect(relative(root, file)).toMatch(/\.dev\.tsx$/)
  })

  it('is not imported or linked from any public source', () => {
    const publicSources = filesUnder(join(root, 'src')).filter((file) => /\.(tsx?|json)$/.test(file) && !file.startsWith(draftRoot + sep))
    for (const file of publicSources) {
      const source = readFileSync(file, 'utf8')
      expect(source, relative(root, file)).not.toMatch(/drafts\/milton-events|_draft\//)
    }
    expect(read('src/app/sitemap.ts')).not.toContain('/drafts')
  })

  it('serves the approved artwork from public/', () => {
    for (const event of [miltonWorkshopRecord, miltonDriveRecord]) {
      expect(read(`public${event.media.image}`)).toContain('<svg')
    }
  })
})

describe('Milton draft preview pages', () => {
  it('links to workshop registration and shows that the drive needs no RSVP', () => {
    render(<MiltonDraftCardsPage />)
    expect(screen.getByRole('main')).not.toHaveTextContent(internalCopy)
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(2)

    const [workshop, drive] = cards
    expect(within(workshop).getByRole('heading', { level: 3 })).toHaveTextContent('Christmas Maker Kit Workshop')
    expect(workshop).toHaveTextContent('Free workshop · Milton, GA')
    expect(workshop).toHaveTextContent('Mon., Dec. 21, 2026')
    expect(workshop).toHaveTextContent('12:30–1:30 p.m. ET')
    const registrationLink = within(workshop).getByRole('link', { name: 'Register on Luma' })
    expect(registrationLink).toHaveAttribute('href', workshopRegistrationUrl)
    expect(workshop).toHaveTextContent(FULTON_ROOM_DISCLAIMER)
    expect(within(workshop).getByRole('link', { name: /Workshop details: Christmas Maker Kit Workshop/ })).toHaveAttribute('href', '/drafts/milton-events/milton-christmas-maker-kit-workshop')

    expect(within(drive).getByRole('heading', { level: 3 })).toHaveTextContent('STEM Toy Drive')
    expect(drive).toHaveTextContent('Drop-off drive · Milton, GA')
    expect(within(drive).getByText('No RSVP needed').tagName).toBe('P')
    expect(within(drive).queryByRole('link', { name: 'Register on Luma' })).toBeNull()
    expect(within(drive).getByRole('link', { name: /What to donate: STEM Toy Drive/ })).toHaveAttribute('href', '/drafts/milton-events/milton-stem-toy-drive')

    for (const link of screen.getAllByRole('link').filter((link) => link !== registrationLink)) {
      expect(link.getAttribute('href')).toMatch(/^\/drafts\/milton-events\//)
    }
    expect(document.querySelector('button, form, input, iframe')).toBeNull()
  })

  it('renders the workshop logistics, disclaimer, and toy drive link', async () => {
    render(await MiltonDraftDetailPage({ params: Promise.resolve({ slug: miltonWorkshopRecord.slug }) }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Christmas Maker Kit Workshop')
    const main = screen.getByRole('main')
    expect(main).toHaveTextContent('Monday, Dec. 21, 2026')
    expect(main).toHaveTextContent('12:30–1:30 p.m. ET')
    expect(main).toHaveTextContent('855 Mayfield Rd., Milton, GA 30009')
    expect(main).toHaveTextContent('Free workshop')
    expect(main).toHaveTextContent('There are 10 spots.')
    expect(main).toHaveTextContent('request one free spot per child')
    expect(screen.getByRole('link', { name: 'Register on Luma' })).toHaveAttribute('href', workshopRegistrationUrl)
    expect(main).not.toHaveTextContent('Registration not open')
    expect(main).toHaveTextContent(FULTON_ROOM_DISCLAIMER)
    expect(main).not.toHaveTextContent(internalCopy)
    expect(screen.getByRole('link', { name: 'Email Pillars of Tech Georgia' })).toHaveAttribute('href', 'mailto:pillarsoftechgeorgia@gmail.com')
    expect(screen.getByRole('link', { name: /About the STEM Toy Drive/ })).toHaveAttribute('href', '/drafts/milton-events/milton-stem-toy-drive')
    expect(main.textContent).not.toMatch(/take home|take-home|room \d|years old|ages? \d|wheelchair|co-host/i)
    expect(document.querySelector('button, form, iframe')).toBeNull()
  })

  it('renders the drive detail as a drop-off with no RSVP and no final cutoff', async () => {
    render(await MiltonDraftDetailPage({ params: Promise.resolve({ slug: miltonDriveRecord.slug }) }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('STEM Toy Drive')
    const main = screen.getByRole('main')
    expect(main).toHaveTextContent('new STEM toy or sealed maker kit')
    expect(main).toHaveTextContent('used electronics, loose parts, opened kits or cash')
    expect(main).toHaveTextContent('Dec. 21–23, 2026')
    expect(main).toHaveTextContent('During library hours, starting after Monday’s workshop')
    expect(screen.getAllByText('No RSVP needed')).toHaveLength(1)
    expect(main).toHaveTextContent(FULTON_ROOM_DISCLAIMER)
    expect(main).not.toHaveTextContent(internalCopy)
    expect(screen.getByRole('link', { name: 'About the Christmas Maker Kit Workshop' })).toHaveAttribute('href', '/drafts/milton-events/milton-christmas-maker-kit-workshop')
    expect(main.textContent).not.toMatch(/6 p\.m\.|Dec\. 10–31|Register|Request a free spot/i)
    expect(main.querySelector('iframe, a[href^="http"]')).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Parent FAQ' })).toBeNull()
  })

  it('has exactly one detail page per draft entry', async () => {
    expect(miltonDrafts.map((entry) => entry.record.slug)).toEqual([miltonWorkshopDraft.record.slug, miltonDriveDraft.record.slug])
    await expect(MiltonDraftDetailPage({ params: Promise.resolve({ slug: 'not-a-draft' }) })).rejects.toThrow()
  })
})
