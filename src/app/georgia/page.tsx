import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, CalendarDays, MapPin } from 'lucide-react'

import { ButtonLink, PageShell } from '@/components/site/FamilyPrimitives'
import type { PublicEvent } from '@/lib/content-contracts'
import { listPublicEvents } from '@/lib/content-repository'
import { eventMediaSource, resolveEventImageAlt } from '@/lib/event-media'
import { publicEventPath } from '@/lib/event-path'

const intro = 'Pillars of Tech brings hands-on STEM learning to young people in Georgia. Our work in Milton began with an Arduino workshop for families and a STEM toy drive benefiting Foster Care Support Foundation.'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Pillars of Tech Georgia',
  description: intro,
  alternates: { canonical: '/georgia' },
}

function GeorgiaEventCard({ event }: { event: PublicEvent }) {
  const gallery = (event.gallery ?? event.media.gallery ?? [])
    .map((source) => eventMediaSource(source))
    .filter((source): source is string => source !== null)
  const poster = eventMediaSource(event.image) || eventMediaSource(event.heroImage)
  const cover = poster?.endsWith('.svg') ? gallery[0] ?? poster : poster ?? gallery[0]
  const photos = [...new Set(gallery)].filter((source) => source !== cover).slice(0, 4)
  const date = event.startLabel || event.date
  const time = event.endLabel || event.time
  const href = publicEventPath(event)
  const linkLabel = event.status === 'completed' ? 'Read the recap' : 'View event details'

  return (
    <article className={`overflow-hidden rounded-3xl border border-[var(--ink)]/15 bg-[var(--paper)] shadow-sm ${cover ? 'grid md:grid-cols-2' : ''}`}>
      {cover ? (
        <div className="min-w-0 overflow-hidden bg-[var(--midnight)]">
          <div className={`relative w-full ${photos.length ? 'aspect-[4/3]' : 'aspect-video md:h-full'}`}>
            <Image
              src={cover}
              alt={resolveEventImageAlt(event, 'image', cover)}
              fill
              sizes="(min-width: 1280px) 580px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          {photos.length > 0 ? (
            <div className="grid grid-cols-4 gap-1 p-1">
              {photos.map((source) => (
                <div key={source} className="relative aspect-square overflow-hidden">
                  <Image
                    src={source}
                    alt={resolveEventImageAlt(event, 'gallery', source)}
                    fill
                    sizes="(min-width: 1280px) 145px, (min-width: 768px) 13vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
        <h3 className="family-heading text-3xl leading-tight text-[var(--midnight)] lg:text-4xl">{event.title}</h3>
        {event.summary ? <p className="mt-4 max-w-prose leading-relaxed">{event.summary}</p> : null}

        {(date || event.location) ? (
          <dl className="mt-6 grid gap-4 border-t border-[var(--ink)]/15 pt-5 text-sm lg:grid-cols-2">
            {date ? (
              <div>
                <dt className="flex items-center gap-2 font-bold"><CalendarDays aria-hidden="true" className="size-4" /> Date</dt>
                <dd className="mt-1.5 leading-relaxed">
                  {date}
                  {time ? <span className="block">{time}</span> : null}
                </dd>
              </div>
            ) : null}
            {event.location ? (
              <div>
                <dt className="flex items-center gap-2 font-bold"><MapPin aria-hidden="true" className="size-4" /> Location</dt>
                <dd className="mt-1.5 leading-relaxed">{event.location}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        <Link href={href} aria-label={`${linkLabel}: ${event.title}`} className="button button--navy focus-ring mt-7 w-fit gap-2">
          {linkLabel} <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  )
}

export default async function GeorgiaPage() {
  const events = await listPublicEvents('ga')

  return (
    <main className="bg-[var(--cream)] text-[var(--ink)]">
      <header className="border-b border-white/15 bg-[var(--midnight)] py-14 text-[var(--white)] sm:py-20">
        <PageShell>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.04] font-semibold tracking-tight sm:text-7xl">Pillars of Tech Georgia</h1>
          <p className="mt-5 max-w-2xl border-l-2 border-[var(--sky)] pl-5 text-lg leading-relaxed text-[var(--white)]/90 sm:mt-7 sm:text-xl">{intro}</p>
        </PageShell>
      </header>

      <section className="py-10 sm:py-14" aria-labelledby="georgia-events-heading">
        <PageShell>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 sm:mb-8">
            <h2 id="georgia-events-heading" className="family-heading text-4xl text-[var(--midnight)] sm:text-5xl">Events</h2>
            <Link href="/events" className="focus-ring inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
              Browse All Events <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          {events.length > 0 ? (
            <div className="grid gap-6 sm:gap-8">
              {events.map((event) => <GeorgiaEventCard key={event.id} event={event} />)}
            </div>
          ) : <p>There are no Georgia events listed right now.</p>}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ink)]/20 pt-6 sm:mt-12">
            <h2 className="family-heading text-2xl text-[var(--midnight)]">Questions about Georgia events?</h2>
            <ButtonLink href="/contact" variant="outline">Contact Us</ButtonLink>
          </div>
        </PageShell>
      </section>
    </main>
  )
}
