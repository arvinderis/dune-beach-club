import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { findPage, pageMetadata } from '@/lib/pages'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('contact'))
}

export default async function ContactPage() {
  const page = await findPage('contact')
  if (!page) notFound()

  const payload = await getPayload({ config })
  const facts = await payload.findGlobal({
    slug: 'site-facts',
    depth: 0,
  })

  return (
    <article className="mx-auto w-full max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14">
      <header className="mx-auto max-w-3xl pb-16 pt-16 text-center sm:pb-24 sm:pt-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
          Get in touch
        </p>

        <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] font-normal leading-tight text-ink">
          Contact DUNE.
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-ink/75">Find us on the Belgian coast.</p>

        <div className="mx-auto mt-8 h-px w-12 bg-ink/40" />
      </header>

      <section className="grid items-start gap-12 border-t border-ink/20 pt-14 md:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="min-w-0">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
            Contact details
          </p>

          <h2 className="font-serif text-[clamp(2rem,4vw,3.5rem)] font-normal leading-tight text-ink">
            See you by the sea.
          </h2>

          <dl className="mt-10">
            <div className="border-b border-ink/20 pb-7">
              <dt className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink/65">
                Location
              </dt>

              <dd className="font-serif text-2xl text-ink">DUNE Beach Club</dd>

              <dd className="mt-2 text-base leading-relaxed text-ink/80">
                Albertstrand
                <br />
                {facts.place || '8300 Knokke-Heist, Belgium'}
              </dd>
            </div>

            <div className="border-b border-ink/20 py-7">
              <dt className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink/65">
                Summer season
              </dt>

              <dd className="font-serif text-2xl text-ink">May — September</dd>
            </div>

            <div className="border-b border-ink/20 py-7">
              <dt className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink/65">
                Beach hours
              </dt>

              <dd className="font-serif text-2xl text-ink">10:00 — 18:00</dd>

              <dd className="mt-2 text-sm italic leading-relaxed text-ink/70">
                Open daily, weather permitting.
              </dd>
            </div>

            {facts.email && (
              <div className="border-b border-ink/20 py-7">
                <dt className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink/65">
                  E-mail
                </dt>

                <dd className="text-base text-ink [overflow-wrap:anywhere]">{facts.email}</dd>

                <dd className="mt-2 text-xs leading-relaxed text-ink/65">
                  Demonstration address only.
                </dd>
              </div>
            )}
          </dl>

          <Link
            href="/faq"
            className="mt-8 inline-flex items-center gap-8 border-b border-ink pb-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink no-underline transition-opacity hover:opacity-60"
          >
            Frequently asked questions
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="min-w-0">
          <iframe
            title="Map of Albertstrand, Knokke-Heist"
            src="https://www.openstreetmap.org/export/embed.html?bbox=3.258%2C51.339%2C3.287%2C51.359&layer=mapnik&marker=51.3492%2C3.2738"
            loading="lazy"
            className="h-[360px] w-full border border-ink/20 lg:h-[640px]"
          />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs leading-relaxed text-ink/65">
              Indicative location — fictional beach club.
            </p>

            <a
              href="https://www.openstreetmap.org/?mlat=51.3492&mlon=3.2738#map=16/51.3492/3.2738"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-xs font-semibold text-ink underline underline-offset-4"
            >
              Open in OpenStreetMap
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mt-20 border border-ink/20 px-6 py-14 text-center sm:mt-28 sm:px-10 sm:py-20">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
          Reservations
        </p>

        <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-normal leading-tight text-ink">
          Planning your beach day?
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/75">
          Explore our sunbeds, Bali beds and private cabanas.
        </p>

        <Link
          href="/beach-spots"
          className="mt-8 inline-flex min-h-[56px] items-center justify-between gap-8 border border-ink bg-ink px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white no-underline transition-colors duration-300 hover:bg-transparent hover:text-ink"
        >
          Explore our beach spots
          <span aria-hidden="true">→</span>
        </Link>
      </section>

      <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-relaxed text-ink/60">
        DUNE Beach Club is a fictional university project created by Team 3 for the course Creating
        Value with Websites. All contact details and locations are for demonstration purposes only.
      </p>
    </article>
  )
}
