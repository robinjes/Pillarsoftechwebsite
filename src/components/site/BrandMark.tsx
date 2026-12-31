import Image from 'next/image'
import Link from 'next/link'

export default function BrandMark({ priority = false }: { priority?: boolean }) {
  return (
    <Link
      href="/"
      className="focus-ring inline-flex min-h-11 w-[220px] min-w-0 max-w-full items-center transition-opacity hover:opacity-85 sm:w-[300px]"
      aria-label="Pillars of Tech home"
    >
      <Image
        src="/images/home/PoT%20Logo%20With%20Slogan%20White.png"
        alt=""
        width={1400}
        height={250}
        sizes="(min-width: 640px) 300px, 220px"
        className="h-auto w-full"
        priority={priority}
      />
    </Link>
  )
}
