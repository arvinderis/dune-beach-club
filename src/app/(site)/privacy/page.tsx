import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { findPage, pageMetadata } from '@/lib/pages'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata(await findPage('privacy'))
}

export default async function PrivacyPage() {
  const page = await findPage('privacy')
  if (!page) notFound()

  return (
    <article className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-14 lg:pb-32">
      <header className="mx-auto max-w-3xl py-16 text-center sm:py-24">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
          DUNE Beach Club
        </p>

        <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] font-normal leading-[1.05] text-ink">
          {page.title}
        </h1>

        {page.intro && (
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{page.intro}</p>
        )}

        <div className="mx-auto mt-8 h-px w-12 bg-ink/40" />
      </header>

      {page.body && (
        <div className="mx-auto max-w-3xl border-t border-ink/20 pt-12 sm:pt-16">
          <div
            className="
              text-base leading-[1.9] text-ink/80
              [&_h2]:mb-4
              [&_h2]:mt-12
              [&_h2]:font-serif
              [&_h2]:text-3xl
              [&_h2]:font-normal
              [&_h2]:leading-tight
              [&_h2]:text-ink
              [&_h2:first-child]:mt-0
              [&_p]:mb-5
              [&_a]:underline
            "
          >
            <RichText data={page.body} disableContainer />
          </div>
        </div>
      )}
    </article>
  )
}
