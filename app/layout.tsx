import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import { wedding } from './config'

export const metadata: Metadata = {
  metadataBase: new URL('https://akshay-athira.frameadsphotography.com'),
  title: 'Akshay & Athira | A Wedding Invitation',
  description: 'A Beautiful Beginning',
  openGraph: { title: `${wedding.couple.displayGroom} & ${wedding.couple.displayBride} | A Wedding Invitation`, description: 'A Beautiful Beginning', images: [wedding.images.hero.src], type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Akshay & Athira | A Wedding Invitation', description: 'A Beautiful Beginning', images: [wedding.images.hero.src] },
}
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
