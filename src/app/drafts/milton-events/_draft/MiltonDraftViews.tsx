import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, Mail, MapPin, Ticket } from 'lucide-react'

import HolographicEventCard from '@/components/HolographicEventCard'
import {
  FULTON_ROOM_DISCLAIMER,
  GEORGIA_QUESTIONS_EMAIL,
} from '@/data/milton-events'
import {
  type MiltonDraftEntry,
  type WorkshopDraftEntry,
} from './milton-events'

export const DRAFT_PREVIEW_PATH = '/drafts/milton-events'

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cobalt)]'

export function draftDetailPath(slug: string): string {
  return `${DRAFT_PREVIEW_PATH}/${slug}`
}

function labelTone(entry: MiltonDraftEntry): string {
  // Evergreen for the workshop and the site's red accent for the drive.
  return entry.kind === 'workshop' ? 'bg-[var(--green)]' : 'bg-[var(--coral)]'
}

function WorkshopRegistrationLink({ entry }: { entry: WorkshopDraftEntry }) {
  return (
    <a href={entry.record.resources.registrationLink} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--midnight)] px-4 py-2 text-sm font-bold text-[var(--cream)] hover:bg-[var(--cobalt)] ${focusRing}`}>
      Register on Luma <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  )
}

export function MiltonDraftCard({ entry }: { entry: MiltonDraftEntry }) {
  const { record } = entry
  const href = draftDetailPath(record.slug)

  return (
    <HolographicEventCard id={record.id}>
      <Link href={href} className="group block" tabIndex={-1} aria-hidden="true">
        <Image src={record.media.image} alt="" width={1200} height={630} className="block aspect-[1200/630] w-full bg-[var(--paper)] object-cover" />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="text-sm font-semibold">
          <span className={`rounded-full border-2 border-[var(--midnight)] px-3 py-1 text-[var(--midnight)] ${labelTone(entry)}`}>{entry.label}</span>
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
          {entry.kind === 'workshop' ? <WorkshopRegistrationLink entry={entry} /> : null}
          <Link href={href} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[var(--midnight)] px-4 py-2 text-sm font-bold text-[var(--midnight)] transition-colors hover:bg-[var(--midnight)] hover:text-[var(--cream)] ${focusRing}`}>
            {entry.detailLinkLabel}<span className="sr-only">: {record.title}</span> <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {entry.kind === 'workshop'
            ? <p className="pt-1 text-xs leading-5 text-[var(--ink)]/70">{FULTON_ROOM_DISCLAIMER}</p>
            : <p className="px-1 text-sm font-semibold leading-6 text-[var(--ink)]/75">{entry.dropOffStatus}</p>}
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
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to events
            </Link>
            <p className="mt-8 text-sm font-semibold text-[var(--sky)]">{entry.label}</p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[0.98] tracking-[-0.04em] sm:text-5xl">{record.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--cream)]/80 sm:text-lg sm:leading-8">{entry.headline}</p>
          </div>
        </div>
        <figure className="relative order-1 overflow-hidden border-b border-[var(--sky)] bg-[var(--paper)] lg:order-2 lg:border-b-0 lg:border-l">
          <Image src={record.media.image} alt={record.media.imageAlt} width={1200} height={630} className="block h-full w-full object-cover" />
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
          <Ticket className="h-5 w-5 text-[var(--cobalt)]" aria-hidden="true" />
          <p className="mt-3 text-sm font-semibold text-[var(--cobalt)]">{entry.kind === 'workshop' ? 'Registration' : 'Sign-up'}</p>
          <div className="mt-1">
            {entry.kind === 'workshop' ? <WorkshopRegistrationLink entry={entry} /> : <p className="font-semibold">{entry.dropOffStatus}</p>}
          </div>
        </div>
      </section>

      <div className="grid gap-12 border-b border-[var(--ink)]/35 py-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
        <article className="max-w-3xl">
          <h2 className="font-display text-4xl leading-[1.02] tracking-[-0.03em] text-[var(--midnight)]">{entry.overviewHeading}</h2>
          <div className="mt-7 space-y-6 text-base leading-8 text-[var(--ink)]/85">
            <p className="text-lg leading-8 text-[var(--midnight)]">{entry.overview}</p>
            <p>{entry.kind === 'workshop' ? entry.signup : entry.notAccepted}</p>
            <p className="border-t border-[var(--ink)]/25 pt-5 text-sm leading-6 text-[var(--ink)]/75">{FULTON_ROOM_DISCLAIMER}</p>
          </div>
        </article>

        <aside className="h-fit border-t border-[var(--ink)] pt-5 lg:border-l lg:border-t-0 lg:pl-6" aria-labelledby="draft-related-heading">
          <p id="draft-related-heading" className="text-sm font-semibold text-[var(--cobalt)]">Also at Milton</p>
          {entry.crossReference.note ? <p className="mt-2 text-sm leading-6">{entry.crossReference.note}</p> : null}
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
