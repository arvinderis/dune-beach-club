import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { findPage, pageMetadata } from '@/lib/pages'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('prices'))
}

const RATES = [
  {
    name: 'Sunbed',
    slug: 'sunbed',
    price: 15,
    image: 'hesham-almohisni',
    description: 'A comfortable sunbed for a day in the sun.',
    features: ['1 guest', 'Parasol included'],
  },
  {
    name: 'Bali bed',
    slug: 'bali-bed',
    price: 45,
    image: 'nathana-reboucas',
    description: 'A spacious double bed for two by the sea.',
    features: ['2 guests', 'Parasol included', 'Beach towels included'],
  },
  {
    name: 'Private cabana',
    slug: 'private-cabana',
    price: 125,
    image: 'evgenii-dzhivelikian',
    description: 'Your own private space to enjoy the beach together.',
    features: ['Up to 6 guests', 'Parasol included', 'Beach towels included'],
  },
]

export default async function PricesPage() {
  const payload = await getPayload({ config })
  const page = await findPage('prices')

  const rates = await Promise.all(
    RATES.map(async (rate) => {
      const picture = (
        await payload.find({
          collection: 'media',
          where: {
            filename: { contains: rate.image },
          },
          limit: 1,
        })
      ).docs[0]

      return { ...rate, picture }
    }),
  )

  return (
    <article className="mx-auto w-full max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14">
      <header className="mx-auto max-w-3xl pb-16 pt-16 text-center sm:pb-20 sm:pt-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
          Beach spots & rates
        </p>

        <h1 className="font-serif text-[clamp(3rem,6vw,5.5rem)] font-normal leading-tight text-ink">
          {page?.title ?? 'Your day at DUNE'}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink/75">
          {page?.intro ?? 'Find your spot by the sea.'}
        </p>

        <div className="mx-auto mt-8 h-px w-12 bg-ink/40" />
      </header>

      <section
        aria-label="Beach spot rates"
        className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6"
      >
        {rates.map((rate) => (
          <article key={rate.slug} className="group flex flex-col border border-ink/20">
            <div className="aspect-[4/3] overflow-hidden bg-sand">
              {rate.picture?.url && (
                <img
                  src={rate.picture.url}
                  alt={rate.picture.alt ?? rate.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}
            </div>

            <div className="flex flex-1 flex-col p-7 lg:p-9">
              <h2 className="font-serif text-[2rem] font-normal leading-tight text-ink">
                {rate.name}
              </h2>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-serif text-[3.5rem] font-normal leading-none text-ink">
                  €{rate.price}
                </span>
                <span className="text-sm text-ink-soft">/ day</span>
              </div>

              <p className="mt-6 min-h-[3.5rem] text-sm leading-relaxed text-ink/80">
                {rate.description}
              </p>

              <div className="my-7 h-px bg-ink/15" />

              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
                Included
              </p>

              <ul className="mb-10 grid gap-4">
                {rate.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-ink">
                    <span aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={`/beach-spots/${rate.slug}`}
                className="mt-auto inline-flex min-h-[56px] items-center justify-between gap-4 border border-ink bg-ink px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white no-underline transition-colors duration-300 hover:bg-transparent hover:text-ink"
              >
                Reserve your spot
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="mt-20 border-t border-ink/20 pt-14 text-center">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
          Good to know
        </p>

        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-normal text-ink">
          Plan your beach day
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink/80">
          All prices are per beach spot, per day, from 10:00 to 18:00. Reservations are subject to
          availability.
        </p>

        <p className="mx-auto mt-8 max-w-xl text-xs leading-relaxed text-ink-soft">
          DUNE Beach Club is a fictional university project. Prices are illustrative and no payments
          are collected.
        </p>
      </section>
    </article>
  )
}
