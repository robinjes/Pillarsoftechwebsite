import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DraftNotice, MiltonDraftDetail } from '../_draft/MiltonDraftViews'
import { findMiltonDraft } from '../_draft/milton-events'

// Development-only route: `.dev.tsx` pages are not compiled by `next build`.
export const metadata: Metadata = {
  title: 'Milton draft preview | Pillars of Tech',
  robots: { index: false, follow: false },
}

export default async function MiltonDraftDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = findMiltonDraft(slug)
  if (!entry) notFound()

  return (
    <main className="min-h-screen bg-[var(--cream)] px-4 pb-20 pt-6 text-[var(--ink)] sm:px-6 sm:pt-8 lg:px-8">
      <DraftNotice notes={entry.reviewNotes} />
      <MiltonDraftDetail entry={entry} />
    </main>
  )
}
