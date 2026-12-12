// One facility, /facilities/<slug>: the other side of the many-to-many.
// It lists every beach spot that has it, read through the join on facilities.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

// cache(): the page and its browser-tab title ask for the same record once per visit.
const findFacility = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'facilities',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: { beachSpots: { limit: 100 } },
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const facility = await findFacility((await params).slug)
  return facility ? { title: facility.name } : {}
}

export default async function FacilityPage({ params }: Props) {
  const facility = await findFacility((await params).slug)
  if (!facility) notFound()

  const beachSpots = (facility.beachSpots?.docs ?? []).filter((spot) => typeof spot === 'object')

  return (
    <div className="grid gap-block pb-6">
      <PageTitle title={facility.name} intro={facility.description} />
      <section aria-labelledby="beach-spots" className="grid gap-3 px-6 sm:px-10 lg:px-14">
        <h2 id="beach-spots" className="text-2xl">
          {beachSpots.length === 0
            ? 'No beach spot has this yet'
            : `Beach spots with ${facility.name}`}
        </h2>
        <ul className="grid gap-1">
          {beachSpots.map((spot) => (
            <li key={spot.id}>
              <Link href={`/beach-spots/${spot.slug}`}>{spot.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
