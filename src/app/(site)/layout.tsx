import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Hanken_Grotesk, Cormorant_Garamond } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { SITE_TITLE } from '@/content/campus-cycle'
import './globals.css'

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hanken-grotesk',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: SITE_TITLE,
  description:
    'DUNE Beach Club: discover and reserve sunbeds, Bali beds and private cabanas in Knokke-Heist. A fictional example site for the course Creating Value with Websites.',
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${hanken.variable} ${cormorant.variable}`}>
      <body className="flex min-h-screen flex-col [container-type:inline-size]">
        <Header />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-page flex-1 px-gutter focus:outline-none"
        >
          {children}
        </main>
        <Footer />
        {process.env.NEXT_PUBLIC_ANALYTICS === 'vercel' && <Analytics />}
      </body>
    </html>
  )
}
