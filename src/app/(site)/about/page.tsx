import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import { findPage, pageMetadata } from '@/lib/pages'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('about'))
}

export default async function AboutPage() {
  const payload = await getPayload({ config })

  const picture = (
    await payload.find({
      collection: 'media',
      where: {
        filename: { contains: 'rafael-hoyos-weht' },
      },
      limit: 1,
    })
  ).docs[0]

  return (
    <article>
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <header className="mx-auto max-w-4xl pb-16 pt-16 text-center sm:pb-24 sm:pt-24">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
            About us · Knokke-Heist
          </p>

          <h1 className="font-serif text-[clamp(3rem,7vw,6.5rem)] font-normal leading-[1.05] text-ink">
            At home by the sea.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            A beach club inspired by life on the Belgian coast.
          </p>

          <div className="mx-auto mt-8 h-px w-12 bg-ink/40" />
        </header>

        <section className="grid items-center gap-12 pb-24 md:grid-cols-[1.15fr_0.85fr] lg:gap-24 lg:pb-32">
          <div className="aspect-[4/5] overflow-hidden bg-sand">
            {picture?.url && (
              <img
                src={picture.url}
                alt={picture.alt ?? 'Woven rattan bar stools at a coastal beach bar'}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="max-w-lg py-4">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
              The story behind DUNE
            </p>

            <h2 className="font-serif text-[clamp(2.5rem,4.5vw,4.5rem)] font-normal leading-[1.1] text-ink">
              A place to spend the day.
            </h2>

            <div className="my-8 h-px w-12 bg-ink/40" />

            <p className="text-base leading-[1.9] text-ink/80">
              DUNE Beach Club brings together everything we love about the Belgian coast. The dunes,
              the sea and long summer days in Knokke-Heist.
            </p>

            <p className="mt-5 text-base leading-[1.9] text-ink/80">
              From a sunbed for one to a private cabana with friends, DUNE is designed around the
              simple pleasure of spending a day at the beach.
            </p>

            <Link
              href="/beach-spots"
              className="mt-10 inline-flex items-center gap-8 border-b border-ink pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-opacity hover:opacity-60"
            >
              Discover our beach spots
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>

      <section className="bg-ink px-6 py-20 text-center text-white sm:px-10 lg:py-28">
        <p className="mb-7 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
          Our coast
        </p>

        <h2 className="font-serif text-[clamp(3rem,6vw,5.5rem)] font-normal leading-tight">
          Knokke-Heist.
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-[1.9] text-white/80">
          Wide sandy beaches, natural dunes and the North Sea. The Belgian coast is at the heart of
          DUNE.
        </p>

        <Link
          href="/contact"
          className="mt-10 inline-flex min-h-[56px] items-center justify-between gap-10 border border-white bg-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-colors duration-300 hover:bg-transparent hover:text-white"
        >
          Contact us
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
          Behind the project
        </p>

        <p className="text-sm leading-relaxed text-ink/70">
          DUNE Beach Club is a fictional university project created for the course Creating Value
          with Websites. It does not operate as a real commercial beach club.
        </p>

        <div className="mt-12 border-t border-ink/15 pt-10">
          <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink">
            Photography credits
          </h3>

          <p className="mb-6 text-xs leading-relaxed text-ink/60">
            Photography sourced from Unsplash.
          </p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-ink/70">
            {[
              {
                name: 'Petr Vysohlid',
                url: 'https://unsplash.com/photos/9fqwGqGLUxc',
              },
              {
                name: 'Hesham Al Mohisni',
                url: 'https://unsplash.com/photos/zBBGiEjWYmw',
              },
              {
                name: 'Nathana Rebouças',
                url: 'https://unsplash.com/photos/4SSD35z9ZhM',
              },
              {
                name: 'Evgenii Dzhivelikian',
                url: 'https://unsplash.com/photos/VPZaDgTO1-E',
              },
              {
                name: 'Danielle Suijkerbuijk',
                url: 'https://unsplash.com/photos/jteCobegtzo',
              },
              {
                name: 'Rafael Hoyos Weht',
                url: 'https://unsplash.com/photos/xTfpx7ppjTs',
              },
              {
                name: 'Hakan Cinar',
                url: 'https://unsplash.com/photos/opmrT513QmY',
              },
              {
                name: 'Olha Tatdot',
                url: 'https://unsplash.com/photos/lko3geEFuJw',
              },
            ].map((credit) => (
              <a
                key={credit.name}
                href={credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink/25 underline-offset-4 transition-colors hover:text-ink"
              >
                {credit.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
