import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import { wedding } from './config'

export const metadata: Metadata = {
  metadataBase: new URL('https://akshay-athira.frameadsphotography.com'),
  title: 'Akshay & Athira | A Wedding Invitation',
  description: `${wedding.wording.invitation}`,
  openGraph: { title: `${wedding.couple.displayGroom} & ${wedding.couple.displayBride} | A Wedding Invitation`, description: `A traditional South Indian wedding celebration · ${wedding.ceremony.date}`, images: [wedding.images.hero.src], type: 'website' },
}
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
