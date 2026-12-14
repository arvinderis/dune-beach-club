import { getPayload } from 'payload'
import Link from 'next/link'
import { Hero } from '@/components/site/Hero'
import { SITE_NAME } from '@/content/campus-cycle'
import { imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const HOME_IMAGE = 'petr-vysohlid-9fqwGqGLUxc-unsplash'
const EXPERIENCE_IMAGE = 'danielle-suijkerbuijk'
const BEACH_SPOTS = [
  {
    title: 'Sunbeds',
    image: 'hesham-almohisni',
    description: 'A comfortable sunbed for a day in the sun.',
  },
  {
    title: 'Bali beds',
    image: 'nathana-reboucas',
    description: 'A spacious double bed for two by the sea.',
  },
  {
    title: 'Private cabanas',
    image: 'evgenii-dzhivelikian',
    description: 'Your own private space to enjoy the beach together.',
  },
]

export default async function HomePage() {
  const payload = await getPayload({ config })

  const home = (
    await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'home' } },
      limit: 1,
    })
  ).docs[0]

  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: HOME_IMAGE } },
      limit: 1,
    })
  ).docs[0]

  const clinic = (
    await payload.find({
      collection: 'clinics',
      sort: '-createdAt',
      depth: 0,
      limit: 1,
    })
  ).docs[0]

  const facts = await payload.findGlobal({
    slug: 'site-facts',
    depth: 0,
  })
  const experiencePicture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: EXPERIENCE_IMAGE } },
      limit: 1,
    })
  ).docs[0]
  const beachSpots = await Promise.all(
    BEACH_SPOTS.map(async (spot) => {
      const media = (
        await payload.find({
          collection: 'media',
          where: { filename: { contains: spot.image } },
          limit: 1,
        })
      ).docs[0]

      return {
        ...spot,
        picture: media,
      }
    }),
  )

  return (
    <div className="flex min-w-0 flex-col gap-section">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <Link
            href={clinic ? `/beach-spots/${clinic.slug}` : '/beach-spots'}
            className="inline-flex min-h-[56px] items-center justify-center gap-6 border border-sand bg-sand px-10 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-colors duration-300 hover:bg-ink hover:text-white focus-visible:outline-white"
          >
            Reserve your spot
            <span aria-hidden="true">→</span>
          </Link>
        }
      />

      <section
        aria-labelledby="beach-club"
        className="mx-auto w-full max-w-[1440px] px-6 pb-12 pt-6 sm:px-10 lg:px-14"
      >
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
            The Beach Club
          </p>

          <h2
            id="beach-club"
            className="font-serif text-[clamp(2.8rem,5vw,4.5rem)] font-normal leading-[1.1] text-ink"
          >
            Your day by the sea
          </h2>

          <div className="mx-auto mt-7 h-px w-12 bg-ink/40" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7">
          {beachSpots.map((spot) => (
            <article key={spot.title} className="group">
              <Link
                href="/beach-spots"
                className="block overflow-hidden no-underline"
                aria-label={`Discover ${spot.title}`}
              >
                <div className="aspect-[3/4] overflow-hidden bg-sand">
                  {spot.picture?.url && (
                    <img
                      src={spot.picture.url}
                      alt={spot.picture.alt ?? spot.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                </div>
              </Link>

              <div className="pt-7">
                <h3 className="font-serif text-[clamp(1.75rem,2.5vw,2.5rem)] font-normal leading-tight text-ink">
                  {spot.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink/80">{spot.description}</p>
                <Link
                  href="/beach-spots"
                  className="mt-6 inline-flex items-center gap-4 border-b border-ink pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-opacity hover:opacity-60"
                >
                  Discover more
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {facts.pricingRule && (
          <div className="mt-16 border-t border-ink/15 pt-8 text-center">
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-ink/75">
              {facts.pricingRule}
            </p>

            <Link
              href="/prices"
              className="mt-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink underline underline-offset-8"
            >
              View rates
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </section>

      <section
        aria-labelledby="experience"
        className="grid items-center gap-10 bg-[#e8dfd1] p-6 md:grid-cols-2 lg:gap-20 lg:p-16"
      >
        <div className="aspect-[4/5] overflow-hidden">
          {experiencePicture?.url && (
            <img
              src={experiencePicture.url}
              alt={experiencePicture.alt ?? 'Coastal dunes'}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="py-8 lg:pr-12">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
            The Dune Experience
          </p>

          <h2
            id="experience"
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-tight text-ink"
          >
            Life by the coast.
          </h2>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/80">
            Spend the day by the sea, with your feet in the sand and nowhere else to be.
          </p>

          <Link
            href="/experience"
            className="mt-8 inline-flex items-center gap-5 border-b border-ink pb-3 text-xs font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-opacity hover:opacity-60"
          >
            Explore the experience
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
