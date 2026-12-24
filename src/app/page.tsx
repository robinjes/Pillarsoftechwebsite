import type { PublicEvent, PublicImpactMetric } from '@/lib/content-contracts'
import { previewImpactSnapshot } from '@/data/impact-snapshot'
import { miltonDriveRecord, miltonWorkshopRecord } from '@/data/milton-events'
import { listPublicEvents, listPublicImpact } from '@/lib/content-repository'
import { selectNextEvent } from '@/lib/next-event'
import TimelapseHero from '@/components/site/TimelapseHero'
import TrustStrip from '@/components/site/TrustStrip'
import FamiliesIntro from '@/components/site/FamiliesIntro'
import NextEventSection, { MoreEventsSection } from '@/components/site/NextEventSection'
import EventProof from '@/components/site/EventProof'
import MissionSection from '@/components/site/MissionSection'
import ImpactSection from '@/components/site/ImpactSection'
import BranchesSection from '@/components/site/BranchesSection'
import FinanceSection from '@/components/site/FinanceSection'
import ContactCta from '@/components/site/ContactCta'

// Evaluate the schedule on each request rather than freezing it at build time.
export const dynamic = 'force-dynamic'

// These two homepage figures are maintained in src/data/impact-snapshot.ts.
const homepageImpactOverrides = previewImpactSnapshot.filter(
  ({ key }) => key === 'students_reached' || key === 'volunteer_hours',
)

export default async function Home() {
  const [events, storedImpactMetrics] = await Promise.all([
    listPublicEvents().catch(() => [] as PublicEvent[]),
    listPublicImpact().catch(() => [] as PublicImpactMetric[]),
  ])
  const impactMetrics = [
    ...storedImpactMetrics.filter(({ key }) => !homepageImpactOverrides.some((metric) => metric.key === key)),
    ...homepageImpactOverrides,
  ].sort((first, second) => first.displayOrder - second.displayOrder)
  const now = Date.now()
  const nextEvent = selectNextEvent(events, now)
  const moreEvents = events.filter((event) => {
    if (event.id === nextEvent?.id || !['upcoming', 'ongoing'].includes(event.status)) return false
    if (event.id === miltonWorkshopRecord.id) return selectNextEvent([event], now) !== null
    // Keep the drive featured through its final calendar day in Milton.
    return event.id === miltonDriveRecord.id && now < Date.parse('2026-12-24T00:00:00-05:00')
  })

  return (
    <main className="home-page">
      <TimelapseHero />
      <TrustStrip />
      <FamiliesIntro />
      <NextEventSection event={nextEvent} />
      {moreEvents.length > 0 ? <MoreEventsSection events={moreEvents} /> : null}
      <EventProof />
      <MissionSection />
      <ImpactSection metrics={impactMetrics} />
      <BranchesSection />
      <ContactCta />
      <FinanceSection />
    </main>
  )
}
