import type { Metadata } from 'next'

import { DraftNotice, MiltonDraftCard } from './_draft/MiltonDraftViews'
import { miltonDrafts } from './_draft/milton-events'

// Development-only route: `.dev.tsx` pages are not compiled by `next build`.
export const metadata: Metadata = {
  title: 'Milton draft preview | Pillars of Tech',
  robots: { index: false, follow: false },
}

export default function MiltonDraftCardsPage() {
  return (
    <main className="min-h-screen bg-[var(--cream)] px-4 pb-20 pt-6 text-[var(--ink)] sm:px-6 lg:px-8 lg:pt-8">
      <DraftNotice notes={[
        'The workshop and the drive have independent release states. Both are drafts.',
        'Cards mirror the public Events listing. Detail links stay inside this preview.',
      ]} />
      <header className="mx-auto max-w-7xl pb-8 pt-4 sm:pb-10 sm:pt-6">
        <h1 className="font-display text-4xl leading-tight text-[var(--midnight)] sm:text-5xl">Events</h1>
        <p className="mt-3 max-w-xl text-base leading-7 text-[var(--ink)]/75">Find your next STEM experience or explore what we’ve done together.</p>
      </header>
      <div className="mx-auto max-w-7xl">
        <section aria-labelledby="draft-upcoming-heading" className="border-t border-[var(--ink)]/25 pt-10">
          <div className="mb-6 sm:mb-8">
            <p className="text-sm font-semibold text-[var(--cobalt)]">Now / next</p>
            <h2 id="draft-upcoming-heading" className="mt-2 font-display text-4xl leading-[1.02] tracking-[-0.03em] text-[var(--midnight)]">Upcoming &amp; ongoing</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {miltonDrafts.map((entry) => <MiltonDraftCard key={entry.record.id} entry={entry} />)}
          </div>
        </section>
      </div>
    </main>
  )
}
