'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/experience', label: 'Experience' },
  { href: '/beach-spots', label: 'Beach spots' },
  { href: '/prices', label: 'Rates' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
]

const ACCOUNT_LINK = { href: '/account', label: 'My bookings' }
const LOGIN_LINK = { href: '/account/login', label: 'Log in' }

function currentFor(href: string, pathname: string): 'page' | 'true' | undefined {
  if (pathname === href) return 'page'
  if (href === '/') return undefined
  if (pathname.startsWith(`${href}/`)) return 'true'
  return undefined
}

export function MainNav({
  account = false,
  loggedIn = false,
}: {
  account?: boolean
  loggedIn?: boolean
}) {
  const pathname = usePathname() ?? ''
  const links = account ? [...LINKS, loggedIn ? ACCOUNT_LINK : LOGIN_LINK] : LINKS
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex size-11 items-center justify-center text-ink lg:hidden"
      >
        <svg
          viewBox="0 0 32 32"
          className="size-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {menuOpen ? <path d="M7 7 L25 25 M25 7 L7 25" /> : <path d="M4 10 H28 M4 21 H28" />}
        </svg>
      </button>

      <nav
        id="main-navigation"
        aria-label="Main"
        className={cn(
          'w-full basis-full border-t border-ink/15 pt-5 pb-4',
          'lg:block lg:w-auto lg:basis-auto lg:border-0 lg:p-0',
          menuOpen ? 'block' : 'hidden',
        )}
      >
        <ul className="grid lg:flex lg:flex-wrap lg:items-center lg:gap-x-6 lg:gap-y-2">
          {links.map(({ href, label }) => {
            const current = currentFor(href, pathname)

            return (
              <li key={href} className="border-b border-ink/10 lg:border-0">
                <Link
                  href={href}
                  aria-current={current}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'relative flex min-h-14 items-center justify-between font-serif text-2xl text-ink no-underline',
                    'lg:min-h-11 lg:whitespace-nowrap lg:px-1 lg:font-sans lg:text-sm lg:font-medium lg:tracking-wide',
                    'lg:after:absolute lg:after:inset-x-1 lg:after:bottom-1 lg:after:h-px lg:after:bg-current lg:after:transition-transform lg:after:duration-200',
                    current
                      ? 'lg:after:scale-x-100'
                      : 'lg:after:scale-x-0 lg:hover:after:scale-x-100',
                  )}
                >
                  {label}
                  <span aria-hidden="true" className="font-sans text-sm lg:hidden">
                    →
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
