import Link from 'next/link'
import { SITE_NAME } from '@/content/campus-cycle'

const LINKS = [
  { href: '/experience', label: 'Experience' },
  { href: '/prices', label: 'Rates' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
]

export function Footer() {
  return (
    <footer className="mt-section bg-ink text-sand">
      <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-16 sm:px-10 lg:px-14 lg:pt-24">
        <div className="grid gap-14 pb-16 md:grid-cols-[1.5fr_1fr] lg:gap-24">
          <div>
            <Link href="/" className="inline-block text-sand no-underline">
              <p className="font-serif text-6xl font-normal leading-none tracking-[0.08em] lg:text-8xl">
                DUNE
              </p>
              <p className="mt-3 whitespace-nowrap text-xs font-medium uppercase tracking-[0.4em]">
                Beach Club
              </p>
            </Link>

            <p className="mt-8 max-w-sm text-base leading-relaxed text-sand/75">
              Sunbeds, Bali beds and private cabanas on the Belgian coast.
            </p>

            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-sand/60">
              Knokke-Heist · Belgium
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-8 text-xs font-semibold uppercase tracking-[0.3em] text-sand/60">
              Explore Dune
            </h2>

            <ul className="grid grid-cols-2 gap-x-8 gap-y-5">
              {LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-base text-sand no-underline transition-opacity duration-300 hover:opacity-60"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-sand/20 pt-6">
          <p className="text-xs leading-relaxed text-sand/60">
            {SITE_NAME} is a fictional example site for the course Creating Value with Websites.
            Team code: T03-5F5J.
          </p>
        </div>
      </div>
    </footer>
  )
}
