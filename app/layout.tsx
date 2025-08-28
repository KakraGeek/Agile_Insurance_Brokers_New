import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Agile Insurance Brokers Ltd',
  description: 'Professional insurance brokerage services in Ghana. Get expert advice on insurance products and find the best coverage for your needs.',
  keywords: 'insurance, brokers, Ghana, coverage, professional, advice',
  authors: [{ name: 'Agile Insurance Brokers Ltd' }],
  creator: 'Agile Insurance Brokers Ltd',
  publisher: 'Agile Insurance Brokers Ltd',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://agileinsurancebrokers.com'),
  openGraph: {
    title: 'Agile Insurance Brokers Ltd',
    description: 'Professional insurance brokerage services in Ghana',
    url: 'https://agileinsurancebrokers.com',
    siteName: 'Agile Insurance Brokers',
    locale: 'en_GH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agile Insurance Brokers Ltd',
    description: 'Professional insurance brokerage services in Ghana',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen bg-background font-body antialiased`}>
        <div className="relative flex min-h-screen flex-col">
          <Navigation />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
