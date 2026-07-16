import type { Metadata, Viewport } from 'next'
import { Heebo } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'
import './globals.css'
import PersistentShell from './components/PersistentShell'
import { GoogleTagManagerScript, GoogleTagManagerNoScript } from './components/GoogleTagManager'
import StickyMobileCTA from './components/StickyMobileCTA'
import ConversionTracking from './components/ConversionTracking'
import { ConsentModeScript, CookieConsentBanner } from './components/ConsentMode'
import AnalyticsEnhancements from './components/AnalyticsEnhancements'
import ClixtellTracking from './components/ClixtellTracking'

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
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
    description: 'שירותי אינסטלציה מקצועיים בכל אזור חיפה והצפון. זמינות 24/7 לקריאות חירום.',
    type: 'website',
    locale: 'he_IL',
    url: 'https://ashaf-d.com',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: 'https://ashaf-d.com/images/eliran-danino.jpg',
        width: 600,
        height: 600,
        alt: 'אלירן דנינו - מומחה איתור נזילות ואינסטלציה, אשף האינסטלציה',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'אשף האינסטלציה - שירותי אינסטלציה מקצועיים',
    description: 'שירותי אינסטלציה ואיתור נזילות מקצועיים 24/7 בחיפה והצפון.',
    images: ['https://ashaf-d.com/images/eliran-danino.jpg'],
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
        {/* Consent Mode v2 - חייב להיטען לפני כל תג אחר */}
        <ConsentModeScript />
        <GoogleTagManagerScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["Organization", "Plumber", "LocalBusiness"],
                  "@id": "https://ashaf-d.com/#organization",
                  "name": "אשף האינסטלציה",
                  "legalName": "אשף האינסטלציה בע\"מ",
                  "url": "https://ashaf-d.com",
                  "priceRange": "₪₪",
                  "currenciesAccepted": "ILS",
                  "paymentAccepted": "מזומן, כרטיס אשראי, העברה בנקאית",
                  "logo": {
                    "@type": "ImageObject",
                    "@id": "https://ashaf-d.com/#logo",
                    "url": "https://ashaf-d.com/images/logo.png",
                    "width": 200,
                    "height": 60,
                    "caption": "אשף האינסטלציה"
                  },
                  "image": { "@id": "https://ashaf-d.com/#logo" },
                  "telephone": "+972-52-4516082",
                  "email": "danino93@gmail.com",
                  "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "חיפה",
                    "addressRegion": "חיפה והצפון",
                    "addressCountry": "IL"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": 32.7940,
                    "longitude": 34.9896
                  },
                  "areaServed": [
                    { "@type": "City", "name": "חיפה" },
                    { "@type": "City", "name": "נתניה" },
                    { "@type": "City", "name": "הרצליה" },
                    { "@type": "City", "name": "רעננה" },
                    { "@type": "City", "name": "כפר סבא" },
                    { "@type": "City", "name": "הוד השרון" },
                    { "@type": "City", "name": "חדרה" }
                  ],
                  "openingHoursSpecification": [
                    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Sunday","Monday","Tuesday","Wednesday","Thursday"], "opens": "08:00", "closes": "20:00" },
                    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Friday", "opens": "08:00", "closes": "14:00" }
                  ],
                  "makesOffer": [
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "איתור נזילות" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "פתיחת סתימות" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "החלפת צנרת" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "התקנת דוד שמש" } },
                    { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "שיפוץ חדרי אמבטיה" } }
                  ],
                  "sameAs": [
                    "https://www.facebook.com/ashaf.danino",
                    "https://www.instagram.com/ashaf.danino",
                    "https://www.google.com/maps?cid=18096666650361283680"
                  ],
                  "foundingDate": "2011",
                  "knowsAbout": ["איתור נזילות", "אינסטלציה", "דוד שמש", "פתיחת סתימות", "תיקון צנרת"],
                  "aggregateRating": {
                    "@type": "AggregateRating",
                    "ratingValue": "4.87",
                    "reviewCount": "766",
                    "bestRating": "5",
                    "worstRating": "1"
                  },
                  "member": {
                    "@type": "Person",
                    "@id": "https://ashaf-d.com/#expert",
                    "name": "אלירן דנינו",
                    "jobTitle": "מומחה אינסטלציה ואיתור נזילות",
                    "image": "https://ashaf-d.com/images/eliran-danino.jpg",
                    "description": "מומחה אינסטלציה ואיתור נזילות עם 15+ שנות ניסיון, מוסמך ומורשה על ידי מדינת ישראל",
                    "worksFor": { "@id": "https://ashaf-d.com/#organization" },
                    "knowsAbout": ["איתור נזילות", "אינסטלציה", "מצלמה תרמית", "צנרת"],
                    "hasCredential": {
                      "@type": "EducationalOccupationalCredential",
                      "credentialCategory": "רישיון אינסטלציה ממשלתי"
                    }
                  }
                },
                {
                  "@type": "WebSite",
                  "@id": "https://ashaf-d.com/#website",
                  "url": "https://ashaf-d.com",
                  "name": "אשף האינסטלציה",
                  "description": "שירותי אינסטלציה ואיתור נזילות מקצועיים בכל הארץ",
                  "inLanguage": "he",
                  "publisher": { "@id": "https://ashaf-d.com/#organization" },
                  "potentialAction": {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": "https://ashaf-d.com/blog?q={search_term_string}"
                    },
                    "query-input": "required name=search_term_string"
                  }
                }
              ]
            })
          }}
        />
      </head>
      <body className={heebo.className}>
        <ClixtellTracking />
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
        <PersistentShell>{children}</PersistentShell>
        <StickyMobileCTA />
        <ConversionTracking />
        <AnalyticsEnhancements />
        <CookieConsentBanner />
        <SpeedInsights />
        
        {/* מערכת הגנה מפני קליקים מזויפים */}
        <Script src="/js/fraud-detection.js" strategy="lazyOnload" />

        {/* סקריפט ניקוי אוטומטי למחיקת כתוביות שנזרקות מ-GTM */}
        <Script id="clean-gtm-rogue-text" strategy="lazyOnload">
          {`
            (function() {
              const cleanRogueText = () => {
                const iter = document.createNodeIterator(document.body, NodeFilter.SHOW_TEXT);
                let node;
                while (node = iter.nextNode()) {
                  if (node.nodeValue && node.nodeValue.includes('Fraud Detection Script')) {
                    node.nodeValue = '';
                  }
                }
              };
              // מריץ פעמיים לוודא שזה נמחק גם אם נטען באיחור ע"י GTM
              setTimeout(cleanRogueText, 500);
              setTimeout(cleanRogueText, 2500);
              setTimeout(cleanRogueText, 5000);
            })();
          `}
        </Script>
      </body>
    </html>
  )
}
