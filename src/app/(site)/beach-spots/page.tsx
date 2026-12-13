import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const BEACH_SPOTS_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Beach spots',
  description:
    'Discover and reserve sunbeds, Bali beds and private cabanas at DUNE Beach Club in Knokke-Heist.',
}

type Props = {
  searchParams?: Promise<{ facility?: string }>
}

export default async function BeachSpotsPage({ searchParams }: Props = {}) {
  const { facility = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })

  const choices = (
    await payload.find({
      collection: 'facilities',
      sort: 'name',
      depth: 0,
      limit: 100,
    })
  ).docs

  const chosen = choices.find((item) => item.slug === facility)

  const beachSpots = (
    await payload.find({
      collection: 'clinics',
      where: chosen ? { facilities: { in: [chosen.id] } } : {},
      sort: '-createdAt',
      depth: 0,
      limit: 100,
    })
  ).docs

  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: BEACH_SPOTS_IMAGE } },
      limit: 1,
    })
  ).docs[0]

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title="Beach spots"
        intro="Find your perfect spot by the sea. Explore our sunbeds, Bali beds and private cabanas, and filter by the facilities you need."
        image={imageFrom(picture)}
      />

      <form method="get" className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="facility">Facilities</Label>
          <NativeSelect id="facility" name="facility" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">All facilities</NativeSelectOption>

            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <Button type="submit">Show beach spots</Button>
      </form>

      <p role="status" className="font-semibold">
        {chosen
          ? `Beach spots with ${chosen.name}: ${beachSpots.length}`
          : `All beach spots: ${beachSpots.length}`}
      </p>

      {beachSpots.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">
            Beach reservations are not yet available
          </p>
          <p>
            Once reservations open, you can book a sunbed, Bali bed or private cabana for your day
            at the beach.
          </p>
        </Notice>
      ) : beachSpots.length === 0 ? (
        <Notice tone="warning" label="No matching beach spots" className="max-w-3xl">
          <p>No beach spots match this filter. Try another facility.</p>
          <ButtonLink href="/beach-spots" variant="secondary" className="mt-2 w-fit">
            Show all beach spots
          </ButtonLink>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {beachSpots.map((spot) => (
            <li key={spot.id} className="grid">
              <FramedCard
                title={spot.name}
                href={`/beach-spots/${spot.slug}`}
                accent="coral"
                headingLevel="h2"
              >
                <p className="font-semibold">{formatWhen(spot)}</p>
                <p>{spot.summary}</p>
                <ButtonLink href={`/beach-spots/${spot.slug}`} className="w-fit">
                  Book a time slot
                </ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
