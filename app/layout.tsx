import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { cn } from '@/lib/utils'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const title = 'PingCheck — Know Before They Tell You.'
const description =
  'Monitor websites and APIs continuously, detect failures early, and know when something needs your attention. Uptime and application health monitoring for developers, freelancers, agencies and small teams.'

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'PingCheck',
  keywords: [
    'uptime monitoring',
    'API monitoring',
    'website monitoring',
    'SSL monitoring',
    'incident alerts',
    'developer tools',
  ],
  openGraph: {
    title,
    description,
    siteName: 'PingCheck',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(geistSans.variable, geistMono.variable, 'bg-background')}
    >
      <body className="antialiased">{children}</body>
    </html>
  )
}
