import type { Metadata, Viewport } from 'next'
import { Heebo } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import RootTemplate from './template'
import { GoogleTagManagerScript, GoogleTagManagerNoScript } from './components/GoogleTagManager'

const heebo = Heebo({ 
  subsets: ['hebrew'],
  display: 'swap'
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
  description: 'שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון. זמינות 24/7 לקריאות חירום.',
  keywords: 'אינסטלציה, שירותי אינסטלציה, אינסטלטור בחיפה, תיקון נזילות, פתיחת סתימות, החלפת צנרת',
  authors: [{ name: 'אשף האינסטלציה' }],
  metadataBase: new URL('https://ashaf-d.com'),
  openGraph: {
    title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
    description: 'שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון. זמינות 24/7 לקריאות חירום.',
    type: 'website',
    locale: 'he_IL',
  },
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <GoogleTagManagerScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: metadata.other?.['schema-org'] || ''
          }}
        />
      </head>
      <body className={heebo.className}>
        <GoogleTagManagerNoScript />
        <div className="skip-links">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-2 bg-blue-600 text-white px-4 py-2 rounded-lg z-50">
            דלג לתוכן הראשי
          </a>
          <a href="#navigation" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-40 bg-blue-600 text-white px-4 py-2 rounded-lg z-50">
            דלג לתפריט הניווט
          </a>
          <a href="#footer" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-80 bg-blue-600 text-white px-4 py-2 rounded-lg z-50">
            דלג לתחתית העמוד
          </a>
        </div>
        <RootTemplate>{children}</RootTemplate>
        <SpeedInsights />
        
        {/* מערכת הגנה מפני קליקים מזויפים */}
        <script src="/js/fraud-detection.js" defer></script>
      </body>
    </html>
  )
}
