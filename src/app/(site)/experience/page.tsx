import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { findPage, pageMetadata } from '@/lib/pages'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('experience'))
}

export default async function ExperiencePage() {
  const page = await findPage('experience')
  if (!page) notFound()

  const payload = await getPayload({ config })

  const getPhoto = async (filename: string) => {
    const result = await payload.find({
      collection: 'media',
      where: { filename: { contains: filename } },
      limit: 1,
    })

    return result.docs[0]
  }

  const [dunes, cocktail, margarita, cabana] = await Promise.all([
    getPhoto('danielle-suijkerbuijk'),
    getPhoto('hakan-cinar'),
    getPhoto('olha-tatdot'),
    getPhoto('evgenii-dzhivelikian'),
  ])

  return (
    <article>
      {/* HERO */}
      <section className="relative isolate flex min-h-[480px] items-center justify-center overflow-hidden bg-ink px-6 py-24 text-center text-white sm:min-h-[580px] lg:min-h-[70vh]">
        {dunes?.url && (
          <img
            src={dunes.url}
            alt={dunes.alt || 'Sand dunes on the Belgian coast'}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
        )}

        <div className="absolute inset-0 -z-10 bg-black/35" />

        <div className="max-w-5xl">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.35em]">
            Summer on the Belgian coast
          </p>

          <h1 className="font-serif text-[clamp(3.5rem,9vw,8rem)] font-normal leading-[0.95]">
            The DUNE
            <br />
            Experience.
          </h1>

          <p className="mt-8 text-base leading-relaxed text-white/90 sm:text-lg">
            From the first rays to the last swim.
          </p>
        </div>

        <span aria-hidden="true" className="absolute bottom-8 left-1/2 h-12 w-px bg-white/70" />
      </section>

      {/* THE BEACH BAR */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-14 lg:py-36">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div className="aspect-[2/3] overflow-hidden bg-ink/10">
            {cocktail?.url && (
              <img
                src={cocktail.url}
                alt={cocktail.alt || 'An orange cocktail in the sunshine'}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            )}
          </div>

          <div className="md:py-10">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
              The beach bar
            </p>

            <h2 className="font-serif text-[clamp(3rem,6vw,5.5rem)] font-normal leading-[1.05] text-ink">
              A taste of
              <br />
              summer.
            </h2>

            <p className="mt-7 max-w-md text-lg leading-relaxed text-ink/75">
              Fresh cocktails, chilled drinks and long afternoons in the sun.
            </p>

            <div className="mt-10 h-px w-12 bg-ink/40" />

            <div className="mt-10 aspect-[4/5] w-[75%] max-w-[320px] overflow-hidden bg-ink/10 md:ml-auto">
              {margarita?.url && (
                <img
                  src={margarita.url}
                  alt={margarita.alt || 'A woman holding a margarita'}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* YOUR SPACE */}
      <section className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 sm:pb-28 lg:px-14 lg:pb-36">
        <div className="grid items-center gap-10 border-t border-ink/20 pt-16 md:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:pt-24">
          <div className="md:py-12">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
              Your space by the sea
            </p>

            <h2 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] font-normal leading-[1.05] text-ink">
              Make yourself comfortable.
            </h2>

            <p className="mt-7 max-w-md text-base leading-relaxed text-ink/75">
              A sunbed for yourself, a Bali bed for two or a private cabana to share with friends.
              Choose your spot and make it yours for the day.
            </p>

            <Link
              href="/beach-spots"
              className="mt-8 inline-flex items-center gap-8 border-b border-ink pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-opacity hover:opacity-60"
            >
              Explore our beach spots
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="aspect-[4/5] overflow-hidden bg-ink/10">
            {cabana?.url && (
              <img
                src={cabana.url}
                alt={cabana.alt || 'A private cabana by the sea'}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            )}
          </div>
        </div>
      </section>

      {/* RESERVATIONS */}
      <section className="bg-ink px-6 py-20 text-center text-white sm:py-28">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
          May — September
        </p>

        <h2 className="font-serif text-[clamp(3rem,7vw,6rem)] font-normal leading-tight">
          See you on the beach.
        </h2>

        <p className="mt-6 text-sm leading-relaxed text-white/75">
          10:00 — 18:00 · Weather permitting
        </p>

        <Link
          href="/beach-spots"
          className="mt-10 inline-flex min-h-[56px] items-center justify-between gap-10 border border-sand bg-sand px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-colors duration-300 hover:bg-transparent hover:text-white"
        >
          Find your beach spot
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </article>
  )
}
