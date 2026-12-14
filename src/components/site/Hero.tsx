import Image from 'next/image'
import type { ReactNode } from 'react'

const TAGLINE = 'Knokke-Heist · Belgian Coast · Team 3'

type HeroProps = {
  title: string
  text?: string | null
  actions?: ReactNode
  image?: {
    src: string
    alt: string
    width: number
    height: number
  } | null
}

export function Hero({ title, text, actions, image }: HeroProps) {
  return (
    <section className="relative left-1/2 isolate flex min-h-[85svh] w-[100cqw] -translate-x-1/2 items-center justify-center overflow-hidden bg-ink px-6 py-24 text-white">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
      )}

      <div className="absolute inset-0 -z-10 bg-black/30" />

      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/90">{TAGLINE}</p>

        <h1 className="font-[family-name:var(--font-cormorant)] text-6xl font-normal leading-[0.95] tracking-wide text-white sm:text-8xl lg:text-9xl">
          {title}
        </h1>

        {text && (
          <p className="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">{text}</p>
        )}

        {actions && <div className="mt-4 flex flex-wrap justify-center gap-4">{actions}</div>}
      </div>
    </section>
  )
}
