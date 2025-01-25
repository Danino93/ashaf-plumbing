import type { Metadata } from 'next'
import { Heebo } from 'next/font/google'
import './globals.css'
import AccessibilityButton from './components/AccessibilityButton'

const heebo = Heebo({ subsets: ['hebrew'] })

export const metadata: Metadata = {
  title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
  description: 'שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון. זמינות 24/7 לקריאות חירום.',
  keywords: 'אינסטלציה, שירותי אינסטלציה, אינסטלטור בחיפה, תיקון נזילות, פתיחת סתימות, החלפת צנרת',
  authors: [{ name: 'אשף האינסטלציה' }],
  openGraph: {
    title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
    description: 'שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון. זמינות 24/7 לקריאות חירום.',
    type: 'website',
    locale: 'he_IL',
  },
  viewport: 'width=device-width, initial-scale=1',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: metadata.other?.['schema-org'] || ''
          }}
        />
      </head>
      <body className={heebo.className}>
        {children}
        <AccessibilityButton />
      </body>
    </html>
  )
}
