import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PageTitleProps = {
  title: string
  intro?: string | null
  tone?: 'mint' | 'blue' | 'purple' | 'yellow'
  image?: { src: string; alt: string } | null
  imageAccent?: 'coral' | 'purple'
  children?: ReactNode
  className?: string
}

export function PageTitle({ title, intro, image, children, className }: PageTitleProps) {
  return (
    <header
      className={cn(
        'mt-8 mb-12 grid items-center gap-10 border-b border-ink/15 px-6 pb-12 pt-8 sm:px-10 lg:mt-12 lg:gap-16 lg:px-14 lg:pb-16 lg:pt-12',
        image && 'md:grid-cols-[1.2fr_1fr]',
        className,
      )}
    >
      <div>
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-ink">
          DUNE Beach Club
        </p>

        <h1 className="max-w-[18ch] font-serif text-[clamp(2.8rem,5.5vw,5rem)] font-normal leading-[1.08] text-ink">
          {title}
        </h1>

        {intro && <p className="mt-6 max-w-[55ch] text-lg leading-relaxed text-ink/80">{intro}</p>}

        {children && <div className="mt-6">{children}</div>}
      </div>

      {image && (
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
    </header>
  )
}
