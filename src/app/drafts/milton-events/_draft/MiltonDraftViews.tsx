/* eslint-disable @next/next/no-img-element */

// Server-rendered preview views for the Milton drafts. They mirror the markup
// and tokens of the public /events card and /events/[id] detail page without
// changing either public page. Nothing here is a client component, so the
// draft copy is never part of a client bundle.

import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, Mail, MapPin } from 'lucide-react'

import HolographicEventCard from '@/components/HolographicEventCard'
import {
  FULTON_ROOM_DISCLAIMER,
  GEORGIA_QUESTIONS_EMAIL,
  type MiltonDraftEntry,
} from './milton-events'

export const DRAFT_PREVIEW_PATH = '/drafts/milton-events'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cobalt)]'

// The handoff illustrations are inlined as data URIs at render time, so no
// draft asset is ever emitted to a served directory.
const DRAFT_ART_DIRECTORY = join(process.cwd(), 'src/app/drafts/milton-events/_draft')
const artCache = new Map<MiltonDraftEntry['art'], string>()

function artSource(art: MiltonDraftEntry['art']): string {
  const cached = artCache.get(art)
  if (cached) return cached
  const svg = readFileSync(join(DRAFT_ART_DIRECTORY, `${art}.svg`))
  const source = `data:image/svg+xml;base64,${svg.toString('base64')}`
  artCache.set(art, source)
  return source
}

export function draftDetailPath(slug: string): string {
  return `${DRAFT_PREVIEW_PATH}/${slug}`
}

function labelTone(entry: MiltonDraftEntry): string {
  // Evergreen for the workshop and the site's red accent for the drive.
  return entry.kind === 'workshop' ? 'bg-[var(--green)]' : 'bg-[var(--coral)]'
}

function statusText(entry: MiltonDraftEntry): string {
  return entry.kind === 'workshop' ? entry.registrationStatus : entry.dropOffStatus
}

function ReviewNote({ children }: { children: string }) {
  return (
    <p className="mt-3 rounded-lg border-2 border-dashed border-[var(--ink)]/45 bg-[var(--paper)] px-3 py-2 text-sm leading-6 text-[var(--ink)]/80">
      <span className="font-bold">Review note:</span> {children}
    </p>
  )
}

export function DraftNotice({ notes }: { notes: string[] }) {
  return (
    <aside aria-label="Draft preview notice" className="mx-auto mb-8 max-w-7xl rounded-2xl border-2 border-dashed border-[var(--ink)]/50 bg-[var(--paper)] p-4 text-sm leading-6 sm:p-5">
      <p className="font-bold text-[var(--midnight)]">Private draft · local development only · not published</p>
      <p className="mt-1">This page exists only under <code>next dev</code>. It shows planned details, not a confirmed announcement or open registration.</p>
      {notes.length > 0 ? <ul className="mt-2 list-disc space-y-1 pl-5">{notes.map((note) => <li key={note}>{note}</li>)}</ul> : null}
    </aside>
  )
}

export function MiltonDraftCard({ entry }: { entry: MiltonDraftEntry }) {
  const { record } = entry
  const href = draftDetailPath(record.slug)

  return (
    <HolographicEventCard id={record.id}>
      <Link href={href} className="group block" tabIndex={-1} aria-hidden="true">
        <img src={artSource(entry.art)} alt="" width={1200} height={630} className="block aspect-[1200/630] w-full bg-[var(--paper)] object-cover" />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          <span className={`rounded-full border-2 border-[var(--midnight)] px-3 py-1 text-[var(--midnight)] ${labelTone(entry)}`}>{entry.label}</span>
          <span className="rounded-full border-2 border-dashed border-[var(--ink)]/45 px-3 py-1 text-xs font-semibold text-[var(--ink)]/75">Draft</span>
        </div>
        <h3 className="mt-3 font-display text-xl leading-tight text-[var(--midnight)] sm:text-2xl">
          <Link href={href} className={`underline-offset-4 hover:underline focus-visible:underline ${focusRing}`}>{record.title}</Link>
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--ink)]/80">{record.summary}</p>

        <dl className="mt-4 grid gap-3 border-t border-[var(--ink)]/30 pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="flex items-center gap-2 text-sm font-semibold text-[var(--cobalt)]"><CalendarDays className="h-4 w-4" aria-hidden="true" /> {entry.kind === 'drive' ? 'Dates' : 'Date'}</dt>
            <dd className="mt-1 font-semibold">{entry.card.date}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-sm font-semibold text-[var(--cobalt)]"><Clock3 className="h-4 w-4" aria-hidden="true" /> {entry.kind === 'drive' ? 'When' : 'Time'}</dt>
            <dd className="mt-1 font-semibold">{entry.card.time}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-sm font-semibold text-[var(--cobalt)]"><MapPin className="h-4 w-4" aria-hidden="true" /> Location</dt>
            <dd className="mt-1 font-semibold">{entry.card.location}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-2 pt-4">
          <Link href={href} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[var(--midnight)] px-4 py-2 text-sm font-bold text-[var(--midnight)] transition-colors hover:bg-[var(--midnight)] hover:text-[var(--cream)] ${focusRing}`}>
            {entry.detailLinkLabel}<span className="sr-only">: {record.title}</span> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="px-1 text-sm font-semibold leading-6 text-[var(--ink)]/75">{statusText(entry)}</p>
          {entry.kind === 'workshop' ? <p className="pt-1 text-xs leading-5 text-[var(--ink)]/70">{FULTON_ROOM_DISCLAIMER}</p> : null}
        </div>
      </div>
    </HolographicEventCard>
  )
}

export function MiltonDraftDetail({ entry }: { entry: MiltonDraftEntry }) {
  const { record } = entry

  return (
    <div className="mx-auto max-w-7xl">
      <header className="grid gap-0 overflow-hidden rounded-[2rem] border-y border-[var(--ink)] bg-[var(--midnight)] text-[var(--cream)] lg:grid-cols-[0.86fr_1.14fr]">
        <div className="order-2 flex flex-col justify-between px-6 py-9 sm:px-10 sm:py-12 lg:order-1 lg:py-14">
          <div>
            <Link href={DRAFT_PREVIEW_PATH} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--sky)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sky)]">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to draft events
            </Link>
            <p className="mt-8 text-sm font-semibold text-[var(--sky)]">{entry.label}</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[0.98] tracking-[-0.04em] sm:text-5xl">{record.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--cream)]/80 sm:text-lg sm:leading-8">{entry.headline}</p>
          </div>
          <div className="mt-9 flex flex-wrap gap-2 text-sm font-semibold">
            <span className="border border-dashed border-[var(--sky)] px-3 py-2">Draft · not published</span>
            <span className="border border-[var(--cream)]/60 px-3 py-2">{statusText(entry)}</span>
          </div>
        </div>
        <figure className="relative order-1 overflow-hidden border-b border-[var(--sky)] bg-[var(--paper)] lg:order-2 lg:border-b-0 lg:border-l">
          <img src={artSource(entry.art)} alt={entry.artAlt} width={1200} height={630} className="block h-full w-full object-cover" />
        </figure>
      </header>

      <section className="grid border-b border-[var(--ink)]/35 lg:grid-cols-4" aria-labelledby="draft-schedule-heading">
        <h2 id="draft-schedule-heading" className="sr-only">{entry.kind === 'workshop' ? 'Schedule and registration' : 'Drop-off details'}</h2>
        {entry.schedule.map((item, index) => {
          const Icon = index === 0 ? CalendarDays : index === 1 ? Clock3 : MapPin
          return (
            <div key={item.label} className="border-b border-[var(--ink)]/30 p-5 lg:border-b-0 lg:border-r">
              <Icon className="h-5 w-5 text-[var(--cobalt)]" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-[var(--cobalt)]">{item.label}</p>
              <p className="mt-1 font-semibold">{item.value}</p>
            </div>
          )
        })}
        <div className="p-5">
          <p className="text-sm font-semibold text-[var(--cobalt)]">{entry.kind === 'workshop' ? 'Registration' : 'Sign-up'}</p>
          <p className="mt-3 inline-flex border border-[var(--ink)] bg-[var(--paper)] px-3 py-2 text-sm font-bold text-[var(--ink)]/75">{statusText(entry)}</p>
        </div>
      </section>

      <div className="grid gap-12 border-b border-[var(--ink)]/35 py-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
        <article className="max-w-3xl">
          <p className="text-sm font-semibold text-[var(--cobalt)]">Event overview</p>
          <h2 className="mt-3 font-display text-4xl leading-[1.02] tracking-[-0.03em] text-[var(--midnight)]">{entry.overviewHeading}</h2>
          <div className="mt-7 space-y-6 text-base leading-8 text-[var(--ink)]/85">
            {entry.overview.map((paragraph, index) => <p key={paragraph} className={index === 0 ? 'text-lg leading-8 text-[var(--midnight)]' : undefined}>{paragraph}</p>)}
            <ul className="space-y-2 rounded-xl border border-[var(--ink)]/30 bg-[var(--paper)] p-5">
              {entry.facts.map((fact) => <li key={fact.label}><strong className="text-[var(--midnight)]">{fact.label}:</strong> {fact.value}</li>)}
            </ul>
            {entry.kind === 'workshop' ? <p>{entry.signup}</p> : <p className="font-semibold text-[var(--midnight)]">{entry.notAccepted}</p>}
            <div>
              <p>{entry.crossReference.lead}</p>
              {entry.crossReference.reviewNote ? <ReviewNote>{entry.crossReference.reviewNote}</ReviewNote> : null}
            </div>
            <p>
              Questions? Email{' '}
              <a href={`mailto:${GEORGIA_QUESTIONS_EMAIL}`} className={`font-semibold text-[var(--cobalt)] underline underline-offset-4 ${focusRing}`}>Pillars of Tech Georgia</a>.
            </p>
            <p className="border-t border-[var(--ink)]/25 pt-5 text-sm leading-6 text-[var(--ink)]/75">{FULTON_ROOM_DISCLAIMER}</p>
          </div>

          {entry.faq.length > 0 ? (
            <section className="mt-12" aria-labelledby="draft-faq-heading">
              <h2 id="draft-faq-heading" className="font-display text-2xl leading-tight text-[var(--midnight)] sm:text-3xl">Parent FAQ</h2>
              <dl className="mt-5 space-y-6 text-base leading-8 text-[var(--ink)]/85">
                {entry.faq.map((item) => <div key={item.question}><dt className="font-bold text-[var(--midnight)]">{item.question}</dt><dd className="mt-1">{item.answer}</dd></div>)}
              </dl>
            </section>
          ) : null}
        </article>

        <aside className="h-fit border-t border-[var(--ink)] pt-5 lg:border-l lg:border-t-0 lg:pl-6" aria-labelledby="draft-related-heading">
          <p id="draft-related-heading" className="text-sm font-semibold text-[var(--cobalt)]">Also at Milton</p>
          <div className="mt-5 space-y-3">
            <Link href={draftDetailPath(entry.crossReference.slug)} className={`flex min-h-11 items-center justify-between gap-3 border border-[var(--cobalt)] px-4 py-3 text-sm font-bold text-[var(--cobalt)] hover:bg-[var(--sky)] ${focusRing}`}>
              {entry.crossReference.linkLabel} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={`mailto:${GEORGIA_QUESTIONS_EMAIL}`} className={`flex min-h-11 items-center justify-between gap-3 border border-[var(--ink)] px-4 py-3 text-sm font-bold hover:bg-[var(--paper)] ${focusRing}`}>
              Email Pillars of Tech Georgia <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
