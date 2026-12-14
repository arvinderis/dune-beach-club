import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { getPayload } from 'payload'
import type { ReactNode } from 'react'
import type { Page } from '@/payload-types'
import { cn } from '@/lib/utils'
import { imageFrom } from '@/lib/format'
import config from '@/payload.config'
import { PageTitle } from './PageTitle'

const INSET = 'px-6 sm:px-10 lg:px-14'

export async function PlainPage({ page, children }: { page: Page; children?: ReactNode }) {
  const isExperience = page.slug === 'experience'

  let picture = null

  if (isExperience) {
    const payload = await getPayload({ config })

    picture = (
      await payload.find({
        collection: 'media',
        where: {
          filename: { contains: 'danielle-suijkerbuijk' },
        },
        limit: 1,
      })
    ).docs[0]
  }

  return (
    <article className="pb-6">
      <PageTitle
        title={page.title}
        intro={page.intro}
        image={picture ? imageFrom(picture) : undefined}
      />

      {children && <div className={INSET}>{children}</div>}

      {page.body && (
        <div
          className={cn(
            'rich-text',
            INSET,
            '[&_h2]:font-serif',
            '[&_h2]:text-3xl',
            '[&_h2]:font-normal',
            '[&_h2]:leading-tight',
            '[&_p]:leading-relaxed',
            children && 'mt-block',
          )}
        >
          <RichText data={page.body} disableContainer />
        </div>
      )}

      {isExperience && (
        <section className="mx-6 mt-16 bg-sand px-8 py-14 text-center sm:mx-10 lg:mx-14 lg:py-20">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
            DUNE Beach Club
          </p>

          <h2 className="font-serif text-4xl font-normal text-ink sm:text-5xl">
            Your day by the sea.
          </h2>

          <Link
            href="/beach-spots"
            className="mt-8 inline-flex min-h-14 items-center justify-center gap-6 bg-ink px-8 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-sand no-underline transition-opacity hover:opacity-80"
          >
            Explore the beach spots
            <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
    </article>
  )
}
