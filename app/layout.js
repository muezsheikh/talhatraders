import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata = {
  title: 'TalhaTraders | Solar Panels, Batteries & Energy Solutions',
  description:
    'TalhaTraders provides solar panels, inverter systems, batteries, breakers, DVR and camera solutions with professional installation services in Lahore, Pakistan.',
  keywords: [
    'solar panels',
    'solar installation',
    'inverters',
    'batteries',
    'security cameras',
    'DVR systems',
    'TOMZN breakers',
    'lithium batteries',
    'tubular batteries',
    'Lahore solar',
    'Pakistan solar energy',
  ],
  openGraph: {
    title: 'TalhaTraders | Solar Panels, Batteries & Energy Solutions',
    description:
      'Premium solar products, batteries, inverters and security systems with professional installation services across Pakistan.',
    url: 'https://talhatraders.com',
    siteName: 'TalhaTraders',
    locale: 'en_PK',
    type: 'website',
    images: [
      {
        url: '/images/logo.png',
        width: 800,
        height: 600,
        alt: 'TalhaTraders Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TalhaTraders | Solar Panels, Batteries & Energy Solutions',
    description:
      'Premium solar products and professional installation services across Pakistan.',
    images: ['/images/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#07102D]">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}