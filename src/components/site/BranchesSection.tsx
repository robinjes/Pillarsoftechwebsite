import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { PageShell, SectionHeading } from '@/components/site/FamilyPrimitives'

export default function BranchesSection() {
  return (
    <section className="branches-section section" id="branches" aria-labelledby="branches-heading">
      <PageShell>
        <SectionHeading
          className="branches-heading"
          light
          title="See where Pillars of Tech is active."
          id="branches-heading"
        />

        <div className="branch-grid">
          <article className="branch-card branch-card--california">
            <div>
              <p className="branch-kicker">Our first community</p>
              <h3 className="family-heading">California</h3>
              <p className="branch-description">Explore hands-on STEM events, student-led activities, and clear family details from our current California chapter.</p>
            </div>
            <Link href="/events" className="focus-ring">
              See Current Events <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Link>
          </article>

          <article className="branch-card branch-card--georgia" data-branch="ga">
            <div>
              <h3 className="family-heading">Georgia</h3>
              <p className="branch-description">Explore hands-on STEM workshops and community events in Milton, Georgia.</p>
            </div>
            <Link href="/georgia" className="focus-ring">
              See Georgia Events <ArrowUpRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Link>
          </article>
        </div>
      </PageShell>
    </section>
  )
}
