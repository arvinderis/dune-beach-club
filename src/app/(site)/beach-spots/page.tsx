import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const BEACH_SPOTS_IMAGE = 'petr-vysohlid'

const SPOT_IMAGES: Record<string, string> = {
  sunbed: 'hesham-almohisni',
  'bali-bed': 'nathana-reboucas',
  'private-cabana': 'evgenii-dzhivelikian',
}

const SPOT_ORDER = ['sunbed', 'bali-bed', 'private-cabana']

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

  const spots = await Promise.all(
    beachSpots.map(async (spot) => {
      const filename = SPOT_IMAGES[spot.slug]

      const media = filename
        ? (
            await payload.find({
              collection: 'media',
              where: { filename: { contains: filename } },
              limit: 1,
            })
          ).docs[0]
        : undefined

      return {
        ...spot,
        picture: media ? imageFrom(media) : null,
      }
    }),
  )

  spots.sort((a, b) => {
    const first = SPOT_ORDER.indexOf(a.slug)
    const second = SPOT_ORDER.indexOf(b.slug)

    return (first === -1 ? 99 : first) - (second === -1 ? 99 : second)
  })

  return (
    <div className="pb-16 lg:pb-24">
      <PageTitle
        title="Beach spots"
        intro="From a sunbed in the sun to a private cabana by the sea. Find the perfect setting for your day at DUNE."
        image={imageFrom(picture)}
      />

      <section className="px-6 pt-6 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-8">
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

            <Button type="submit" className="rounded-none px-6">
              Show beach spots
            </Button>
          </form>

          <p role="status" className="text-sm text-ink/80">
            {chosen
              ? `Beach spots with ${chosen.name}: ${beachSpots.length}`
              : `All beach spots: ${beachSpots.length}`}
          </p>
        </div>

        {beachSpots.length === 0 && !chosen ? (
          <Notice tone="warning" label="Not open yet" className="max-w-3xl">
            <p className="font-heading text-xl font-extrabold">
              Beach reservations are not yet available
            </p>
            <p>
              Once reservations open, you can book a sunbed, Bali bed or private cabana for your day
              at the beach.
            </p>
                        <p>
              In the meantime, you can{' '}
              <Link href="/prices" className="underline">
                explore our rates
              </Link>.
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
          <ul className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-7">
            {spots.map((spot) => (
              <li key={spot.id} className="group flex flex-col">
                <Link
                  href={`/beach-spots/${spot.slug}`}
                  className="relative block aspect-[3/4] overflow-hidden bg-sand"
                  aria-label={`Discover ${spot.name}`}
                >
                  {spot.picture && (
                    <Image
                      src={spot.picture.src}
                      alt={spot.picture.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                </Link>

                <div className="flex flex-1 flex-col pt-7">
                  <h2 className="font-serif text-[clamp(1.75rem,2.5vw,2.5rem)] font-normal leading-tight text-ink">
                    <Link href={`/beach-spots/${spot.slug}`} className="text-ink no-underline">
                      {spot.name}
                    </Link>
                  </h2>

                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                    {formatWhen(spot)}
                  </p>

                  <p className="mb-7 mt-4 text-base leading-relaxed text-ink/80">{spot.summary}</p>

                  <Link
                    href={`/beach-spots/${spot.slug}`}
                    className="mt-auto inline-flex min-h-14 w-fit items-center justify-center gap-5 bg-ink px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white no-underline transition-opacity duration-300 hover:opacity-80"
                  >
                    Book a time slot
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
