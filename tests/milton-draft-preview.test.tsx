import { readdirSync, readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, relative, sep } from 'node:path'

import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))

import MiltonDraftCardsPage from '@/app/drafts/milton-events/page.dev'
import MiltonDraftDetailPage from '@/app/drafts/milton-events/[slug]/page.dev'
import {
  FULTON_ROOM_DISCLAIMER,
  miltonDriveDraft,
  miltonDriveRecord,
  miltonDrafts,
  miltonWorkshopDraft,
  miltonWorkshopRecord,
} from '@/app/drafts/milton-events/_draft/milton-events'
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

describe('Milton draft fixture', () => {
  it('uses the existing draft state, which the public event mapper refuses to expose', () => {
    for (const record of [miltonWorkshopRecord, miltonDriveRecord]) {
      expect(eventRecordSchema.safeParse(record).success).toBe(true)
      expect(record.status).toBe('draft')
      expect(record.publicationState).toBe('unpublished')
      expect(record.branch).toBe('ga')
      expect(toPublicEvent(record)).toBeNull()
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

  it('carries no registration link, QR, or outside URL', () => {
    for (const record of [miltonWorkshopRecord, miltonDriveRecord]) {
      expect(record.resources.registrationLink).toBeUndefined()
      expect(record.participantRegistrationState).toBe('closed')
    }
    for (const file of filesUnder(draftRoot).filter((path) => /\.tsx?$/.test(path))) {
      const source = readFileSync(file, 'utf8')
      expect(source, relative(root, file)).not.toMatch(/https?:\/\//i)
      expect(source, relative(root, file)).not.toMatch(/qrcode|luma\.com|lu\.ma\/|forms\.gle/i)
    }
  })

  it('never gives the drive an RSVP, checkout, or fundraising field', () => {
    expect(miltonDriveDraft).not.toHaveProperty('registrationStatus')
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
      expect(source, relative(root, file)).not.toMatch(/milton/i)
    }
    expect(read('src/app/sitemap.ts')).not.toContain('/drafts')
    expect(getPublicEventSnapshot().some((event) => /milton/i.test(`${event.id} ${event.title} ${event.location}`))).toBe(false)
  })

  it('serves no draft asset from public/', () => {
    const publicFiles = filesUnder(join(root, 'public')).map((file) => relative(root, file))
    expect(publicFiles.filter((file) => /lcd-snowman|stem-kit-drive|milton/i.test(file))).toEqual([])
  })
})

describe('Milton draft preview pages', () => {
  it('shows both cards with status text instead of any RSVP control', () => {
    render(<MiltonDraftCardsPage />)
    expect(screen.getByRole('complementary', { name: 'Draft preview notice' })).toHaveTextContent('Private draft · local development only · not published')
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(2)

    const [workshop, drive] = cards
    expect(within(workshop).getByRole('heading', { level: 3 })).toHaveTextContent('Christmas Maker Kit Workshop')
    expect(workshop).toHaveTextContent('Free workshop · Milton, GA')
    expect(workshop).toHaveTextContent('Mon., Dec. 21, 2026')
    expect(workshop).toHaveTextContent('12:30–1:30 p.m. ET')
    expect(within(workshop).getByText('Registration not open').tagName).toBe('P')
    expect(workshop).toHaveTextContent(FULTON_ROOM_DISCLAIMER)
    expect(within(workshop).getByRole('link', { name: /Workshop details: Christmas Maker Kit Workshop/ })).toHaveAttribute('href', '/drafts/milton-events/milton-christmas-maker-kit-workshop')

    expect(within(drive).getByRole('heading', { level: 3 })).toHaveTextContent('STEM Toy Drive')
    expect(drive).toHaveTextContent('Drop-off drive · No RSVP')
    expect(within(drive).getByText('No RSVP needed').tagName).toBe('P')
    expect(within(drive).getByRole('link', { name: /What to donate: STEM Toy Drive/ })).toHaveAttribute('href', '/drafts/milton-events/milton-stem-toy-drive')

    for (const link of screen.getAllByRole('link')) {
      expect(link.getAttribute('href')).toMatch(/^\/drafts\/milton-events\//)
    }
    expect(document.querySelector('button, form, input, iframe')).toBeNull()
  })

  it('renders the workshop detail with the exact disclaimer and a gated drive cross-reference', async () => {
    render(await MiltonDraftDetailPage({ params: Promise.resolve({ slug: miltonWorkshopRecord.slug }) }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Christmas Maker Kit Workshop')
    const main = screen.getByRole('main')
    for (const fact of ['When:', 'Where:', 'Cost:', 'Spots:', 'Organizer:']) expect(main).toHaveTextContent(fact)
    expect(main).toHaveTextContent('855 Mayfield Rd., Milton, GA 30009')
    expect(main).toHaveTextContent(FULTON_ROOM_DISCLAIMER)
    expect(main).toHaveTextContent('Review note: Shown only if the toy drive is cleared for release too.')
    expect(screen.getByRole('link', { name: 'Pillars of Tech Georgia' })).toHaveAttribute('href', 'mailto:pillarsoftechgeorgia@gmail.com')
    expect(screen.getByRole('link', { name: /About the STEM Toy Drive/ })).toHaveAttribute('href', '/drafts/milton-events/milton-stem-toy-drive')
    expect(main.textContent).not.toMatch(/take home|take-home|room \d|years old|ages? \d|wheelchair|co-host/i)
    expect(document.querySelector('a[href^="http"], button, form, iframe')).toBeNull()
  })

  it('renders the drive detail as a drop-off with no RSVP and no final cutoff', async () => {
    render(await MiltonDraftDetailPage({ params: Promise.resolve({ slug: miltonDriveRecord.slug }) }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('STEM Toy Drive')
    const main = screen.getByRole('main')
    expect(main).toHaveTextContent('New STEM toys or sealed maker kits.')
    expect(main).toHaveTextContent('No used electronics, loose parts, opened kits or cash for this collection.')
    expect(main).toHaveTextContent('No RSVP needed')
    expect(main).toHaveTextContent(FULTON_ROOM_DISCLAIMER)
    expect(main).toHaveTextContent('Review note: Shown only if the workshop is cleared for release too.')
    expect(main.textContent).not.toMatch(/6 p\.m\.|Dec\. 10–31|Register|Request a free spot/i)
    expect(screen.queryByRole('heading', { name: 'Parent FAQ' })).toBeNull()
  })

  it('has exactly one detail page per draft entry', async () => {
    expect(miltonDrafts.map((entry) => entry.record.slug)).toEqual([miltonWorkshopDraft.record.slug, miltonDriveDraft.record.slug])
    await expect(MiltonDraftDetailPage({ params: Promise.resolve({ slug: 'not-a-draft' }) })).rejects.toThrow()
  })
})
