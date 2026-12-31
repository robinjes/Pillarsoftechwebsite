import { publicImpactMetricSchema, type PublicImpactMetric } from '@/lib/content-contracts'

/**
 * The homepage takes its student and volunteer figures from this file.
 * The repository also uses this snapshot when approved Supabase rows are unavailable.
 */
const previewImpactMetrics = [
  {
    key: 'students_reached',
    value: 2_000,
    unit: '+',
    publicLabel: 'Students reached',
    asOf: '2026-12-23',
    sourceUrl: 'https://www.pillarsoftech.org/',
    methodologyNote: 'Figure supplied for the December 2026 homepage update. It is unspecified whether the count represents unique students.',
    displayOrder: 1,
  },
  {
    key: 'hcb_revenue',
    value: 223,
    unit: 'USD',
    publicLabel: 'Total HCB revenue',
    asOf: '2026-08-18',
    sourceUrl: 'https://hcb.hackclub.com/pillars-of-tech/transactions',
    methodologyNote: 'Public HCB ledger total revenue observed on August 18, 2026. HCB remains the source of record for the amount shown here.',
    displayOrder: 2,
  },
  {
    key: 'volunteer_hours',
    value: 200,
    unit: '+',
    publicLabel: 'Volunteer hours',
    asOf: '2026-12-23',
    sourceUrl: 'https://www.pillarsoftech.org/',
    methodologyNote: 'Figure supplied for the December 2026 homepage update. The hour-calculation method is unspecified.',
    displayOrder: 3,
  },
] satisfies PublicImpactMetric[]

// Parse at module load so the preview cannot silently drift outside the same
// public contract used for approved Supabase content.
export const previewImpactSnapshot: PublicImpactMetric[] = previewImpactMetrics.map((metric) => publicImpactMetricSchema.parse(metric))
