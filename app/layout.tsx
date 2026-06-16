import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Online Exam Portal',
  description: 'Timed online examination demo with proctoring features',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-mark-white.savg',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-mark-colour.svg',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon-mark-colour.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/icon-mark-white.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
