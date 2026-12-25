import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'

import { FULTON_ROOM_DISCLAIMER, miltonDriveRecord, miltonWorkshopRecord } from '@/data/milton-events'

const review = JSON.parse(readFileSync(join(process.cwd(), 'docs/milton-workshop-photo-review.json'), 'utf8')) as {
  records: Array<{ eventId: string; outputPath: string; outputSha256: string; permissionStatus: string }>
}

describe('Milton workshop recap', () => {
  it('describes both events in the past and keeps the library disclaimer', () => {
    for (const { summary, description } of [miltonWorkshopRecord, miltonDriveRecord]) {
      expect(`${summary} ${description}`).not.toMatch(/there are 10 spots|request one free spot|bring a new|drop-off starts/i)
      expect(description).toContain(FULTON_ROOM_DISCLAIMER)
    }
    expect(miltonWorkshopRecord.outcomes).toEqual({})
  })

  it('publishes only reviewed photos, with alt text and no embedded metadata', async () => {
    const { image, gallery, galleryAlts } = miltonWorkshopRecord.media
    expect(gallery).toEqual(review.records.map((record) => record.outputPath))
    expect(gallery).toContain(image)
    expect(galleryAlts).toHaveLength(gallery.length)
    expect(galleryAlts.every(Boolean)).toBe(true)
    for (const record of review.records) {
      const file = readFileSync(join(process.cwd(), 'public', record.outputPath))
      const metadata = await sharp(file).metadata()
      expect(record.eventId).toBe(miltonWorkshopRecord.id)
      expect(['no-recognizable-child-or-parent', 'children-without-release-blurred']).toContain(record.permissionStatus)
      expect(createHash('sha256').update(file).digest('hex')).toBe(record.outputSha256)
      expect(metadata.exif).toBeUndefined()
      expect(metadata.xmp).toBeUndefined()
    }
  })
})
