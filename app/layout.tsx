import type { Metadata } from 'next'
import { Heebo } from 'next/font/google'
import './globals.css'
import AccessibilityButton from './components/AccessibilityButton'

const heebo = Heebo({ subsets: ['hebrew'] })

export const metadata: Metadata = {
  title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
  description: 'שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון. זמינות 24/7 לקריאות חירום.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={heebo.className}>
        {children}
        <AccessibilityButton />
      </body>
    </html>
  )
}
