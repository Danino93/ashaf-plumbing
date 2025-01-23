"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AkkoLeakDetectionPage() {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const listItem = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 }
  };

  const tableRowVariant = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בעכו | מצלמה תרמית | שומחה לאיתור נזילה בעכו',
    description: '✓ איתור נזילות בעכו ✓ מצלמה תרמית בעכו ✓ מומחה לאיתור נזילה בעכו ✓ איתור נזילות מים בעכו ✓ בדיקת נזילות בעכו ✓ הגעה תוך 30 דקות 📱 שירות 24/7 ⭐ מחירים הוגנים',
    keywords: 'איתור נזילות בעכו, איתור נזילה בעכו, מצלמה תרמית בעכו, איתור נזילות מים בעכו, בדיקת נזילות בעכו, מאתר נזילות בעכו, חברת איתור נזילות בעכו, איתור נזילות בקירות בעכו, איתור נזילות מתחת לריצוף בעכו, שירות איתור נזילות בעכו, מומחה לאיתור נזילות בעכו',
    ogTitle: 'איתור נזילות בעכו | מצלמה תרמית | מומחה מקצועי לאיתור נזילה',
    ogUrl: 'https://ashaf-d.com/leak-detection/service-areas/akko',
    ogDescription: 'שירות מקצועי לאיתור נזילות בעכו. מומחים עם מצלמה תרמית מתקדמת לאיתור נזילות בקירות ומתחת לריצוף. הגעה מהירה לכל מקום בעכו תוך 30 דקות 24/7.',
    ogImage: '/images/akko-leak-detection.jpg',
  };

  // Schema.org Data
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'איתור נזילות בעכו - אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות בעכו והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית מתקדמת.',
    image: '/images/logo.png',
    '@id': 'https://ashaf-insta.co.il/leak-detection/service-areas/akko',
    url: 'https://ashaf-insta.co.il/leak-detection/service-areas/akko',
    telephone: '052-4516082',
    priceRange: '₪₪₪',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'עכו',
      addressLocality: 'עכו',
      addressRegion: 'צפון',
      postalCode: '2450000',
      addressCountry: 'IL'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 32.9281,
      longitude: 35.0820
    },
    areaServed: {
      '@type': 'City',
      name: 'עכו',
      sameAs: 'https://he.wikipedia.org/wiki/עכו'
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
      ],
      opens: '00:00',
      closes: '23:59'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'שירותי איתור נזילות בעכו',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות בקירות בעכו',
            description: 'שירות מקצועי לאיתור נזילות בקירות באמצעות מצלמה תרמית ללא הרס'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות מתחת לריצוף בעכו',
            description: 'איתור מדויק של נזילות מתחת לריצוף באמצעות ציוד מתקדם'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'מצלמה תרמית לאיתור נזילות בעכו',
            description: 'שימוש במצלמה תרמית FLIR מתקדמת לאיתור מדויק של נזילות'
          }
        }
      ]
    },
    review: {
      '@type': 'Review',
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5'
      },
      author: {
        '@type': 'Person',
        name: 'יוסי כהן'
      },
      reviewBody: 'שירות מעולה ומקצועי! הגיעו תוך 30 דקות ואיתרו את הנזילה במהירות. ממליץ בחום!'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '89',
      bestRating: '5',
      worstRating: '1'
    }
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בעכו',
    subtitle: 'מומחים לאיתור נזילות מים בעכו והסביבה',
    description: 'שירות מקצועי ומהיר לאיתור נזילות בעכו. צוות מומחים עם צצלמה תרמית מתקדמת לאיתור מדויק של נזילות בקירות, מתחת לריצוף ובצנרת. הגעה תוך 30 דקות לכל מקום בעכו, 24/7.',
    mainImage: {
      src: '/images/akko-leak-detection.jpg',
      alt: 'איתור נזילות בעכו - מצלמה תרמית מתקדמת',
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'עכו', href: '/leak-detection/service-areas/akko' },
    ],
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בעכו',
    subtitle: 'טכנולוגיה מתקדמת ושירות מקצועי',
    description: 'צוות המומחים שלנו בעכו מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR מתקדמת, מכשור אלקטרוני לגילוי נזילות וציוד מתקדם נוסף.',
    image: {
      src: '/images/akko-expert.jpg',
      alt: 'צוות המומחים לאיתור נזילות בעכו',
    },
    stats: [
      {
        value: '98%',
        label: 'הצלחה באיתור נזילות',
        icon: '🎯',
      },
      {
        value: '30',
        label: 'דקות זמן הגעה לעכו',
        icon: '⚡',
      },
      {
        value: '24/7',
        label: 'זמינות לקריאות חירום',
        icon: '🕒',
      },
    ],
    features: [
      {
        title: 'מצלמה תרמית מתקדמת',
        description: 'איתור נזילות מדויק ללא הרס',
      },
      {
        title: 'צוות מקצועי ומנוסה',
        description: 'מומחים עם ניסיון רב בעכו והסביבה',
      },
    ],
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'thermal-camera', label: 'מצלמה תרמית', href: '#thermal-camera' },
    { id: 'faq', label: 'שאלות ותשובות', href: '#faq' },
    { id: 'guide', label: 'מדריך מקצועי', href: '#guide' },
    { id: 'methods', label: 'שיטות איתור', href: '#methods' },
    { id: 'business', label: 'שירותים לעסקים', href: '#business' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'contact', label: 'צור קשר', href: '#contact' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* Main Content */}
      <div className="space-y-12">
        {/* About Section */}
        <section id="about" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            איתור נזילות מקצועי בעכו
          </h2>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              אנו מספקים שירות מקצועי לאיתור נזילות בעכו והסביבה, עם דגש על שימוש בטכנולוגיה מתקדמת ומתן פתרונות מהירים ויעילים. הצוות המקצועי שלנו מצויד במיטב הציוד הטכנולוגי, כולל מצלמה תרמית FLIR מתקדמת, מכשור אלקטרוני לגילוי נזילות וציוד מתקדם נוסף.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              אנו מתמחים באיתור נזילות בכל רחבי עכו, כולל העיר העתיקה, שכונת וולפסון, גבעת התמרים, רובע האמנים ועוד. הניסיון הרב שלנו באזור מאפשר לנו להכיר את המאפיינים הייחודיים של המבנים בעכו ולספק פתרונות מותאמים אישית.
            </p>
          </div>

          {/* Service Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-blue-600 text-2xl mb-4">🏃</div>
              <h3 className="font-bold text-gray-900 mb-2">הגעה מהירה</h3>
              <p className="text-gray-600">הגעה תוך 30 דקות לכל מקום בעכו והסביבה</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-blue-600 text-2xl mb-4">🔍</div>
              <h3 className="font-bold text-gray-900 mb-2">איתור מדויק</h3>
              <p className="text-gray-600">שימוש בטכנולוגיה מתקדמת לאיתור מדויק</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-blue-600 text-2xl mb-4">💰</div>
              <h3 className="font-bold text-gray-900 mb-2">מחיר הוגן</h3>
              <p className="text-gray-600">תעריפים הוגנים ושקופים ללא הפתעות</p>
            </div>
          </div>
        </section>

        {/* Local Areas Section */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            אזורי שירות בעכו והסביבה
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">שכונות בעכו</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>העיר העתיקה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>גבעת התמרים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>רובע האמנים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>שכונת וולפסון</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">ישובים בסביבה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>כפר מסריק</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>טל-אל</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בוסתן הגליל</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>עין המפרץ</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Special Offer Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">מבצע מיוחד לתושבי עכו!</h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-xl mb-4">
                  🎉 לזמן מוגבל: 20% הנחה על איתור נזילות בעכו והסביבה
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>כולל בדיקה מקיפה עם מצלמה תרמית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>דוח מפורט ללא עלות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>אחריות מלאה על העבודה</span>
                  </li>
                </ul>
                <a
                  href="tel:052-4516082"
                  className="inline-block bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                >
                  התקשרו עכשיו: 052-4516082
                </a>
              </div>
              <div className="text-center">
                <div className="bg-white/10 backdrop-blur rounded-full p-8 inline-block">
                  <div className="text-6xl font-bold">20%</div>
                  <div className="text-xl">הנחה</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            למה לבחור בנו לאיתור נזילות בעכו?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">מומחיות מקומית</h3>
                  <p className="text-gray-600">ניסיון רב בטיפול במבנים ותשתיות באזור עכו והסביבה</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">טכנולוגיה מתקדמת</h3>
                  <p className="text-gray-600">שימוש במצלמה תרמית FLIR וציוד מתקדם לאיתור מדויק</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">זמינות מיידית</h3>
                  <p className="text-gray-600">הגעה תוך 30 דקות לכל מקום בעכו, 24/7</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">מחירים הוגנים</h3>
                  <p className="text-gray-600">תעריפים שקופים וללא הפתעות</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">אחריות מלאה</h3>
                  <p className="text-gray-600">אחריות על כל עבודה שמבוצעת</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">שירות מקצועי</h3>
                  <p className="text-gray-600">צוות מיומן עם ניסיון רב באיתור נזילות</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">
              זקוקים לאיתור נזילות בעכו?
            </h2>
            <p className="text-xl mb-8">
              צוות המומחים שלנו זמין 24/7 לכל קריאה. התקשרו עכשיו וקבלו שירות מקצועי ומהיר!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:052-4516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו: 052-4516082
              </a>
              <a
                href="#contact"
                className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors"
              >
                השאירו פרטים
              </a>
            </div>
          </div>
        </section>

        {/* Thermal Camera Section - NEW */}
        <section className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            מצלמה תרמית לאיתור נזילות בעכו
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                אנו משתמשים במצלמה תרמית FLIR מהמתקדמות בעולם לאיתור נזילות בעכו. הטכנולוגיה המתקדמת מאפשרת לנו לאתר נזילות מים בדיוק מרבי, ללא צורך בהרס מיותר של קירות או ריצוף.
              </p>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">דיוק מרבי של 0.05°C</h3>
                    <p className="text-gray-600">איתור מדויק של כל נזילה, גם הקטנה ביותר</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">איתור ללא הרס</h3>
                    <p className="text-gray-600">זיהוי נזילות בקירות ומתחת לריצוף ללא פגיעה במבנה</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">תיעוד מקצועי</h3>
                    <p className="text-gray-600">דוח מפורט עם תמונות תרמיות לתיעוד הנזילה</p>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">יתרונות המצלמה התרמית:</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור מדויק של מיקום הנזילה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>חיסכון בזמן ובעלויות תיקון</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מניעת נזק מיותר למבנה</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זיהוי נזילות סמויות</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/thermal-camera.jpg"
                  alt="מצלמה תרמית לאיתור נזילות בעכו"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <h3 className="text-xl font-bold mb-2">מצלמה תרמית FLIR E96</h3>
                    <p className="text-sm">הטכנולוגיה המתקדמת ביותר לאיתור נזילות</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-blue-600 text-white px-6 py-2 rounded-full transform rotate-12 shadow-lg">
                <span className="font-bold">דיוק מרבי!</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section - NEW */}
        <motion.section 
          id="faq"
          className="bg-white rounded-2xl p-8 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות ותשובות נפוצות - איתור נזילות בעכו
          </h2>
          <motion.div 
            className="space-y-6"
            variants={staggerChildren}
          >
            {[
              {
                question: "כמה עולה איתור נזילות בעכו?",
                answer: "המחיר לאיתור נזילות בעכו מתחיל מ-350 ש\"ח, תלוי בסוג הבדיקה הנדרשת והיקף העבודה. אנו מציעים הצעת מחיר מדויקת לאחר הבנת צרכי הלקוח."
              },
              {
                question: "כמה זמן לוקח לאתר נזילה?",
                answer: "בממוצע, איתור נזילה בעכו לוקח בין 30-60 דקות. במקרים מורכבים יותר, התהליך עשוי להימשך עד שעתיים."
              },
              {
                question: "האם המצלמה התרמית יכולה לאתר נזילות מתחת לריצוף?",
                answer: "כן, המצלמה התרמית שלנו מסוגלת לאתר נזילות מתחת לריצוף בדיוק רב, ללא צורך בפירוק או הרס."
              },
              {
                question: "מה הסימנים לנזילת מים בקיר?",
                answer: "הסימנים הנפוצים כוללים: כתמי רטיבות, עובש, התקלפות צבע, ריח לחות, וחשבון מים גבוה במיוחד."
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="border-b border-gray-200 pb-6"
                variants={listItem}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.question}
                </h3>
                <p className="text-gray-700">
                  {item.answer}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Professional Guide Section - NEW */}
        <motion.section 
          id="guide"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            המדריך המקצועי לאיתור נזילות בעכו
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              variants={staggerChildren}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">סוגי נזילות נפוצים בעכו</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "נזילות בצנרת המים",
                    description: "נזילות בצינורות ראשיים, חיבורים ושסתומים"
                  },
                  {
                    title: "נזילות מתחת לריצוף",
                    description: "נזילות בצנרת מתחת לרצפה הגורמות לרטיבות"
                  },
                  {
                    title: "נזילות בקירות",
                    description: "נזילות בצנרת המוסתרת בקירות הבית"
                  }
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    className="flex items-start gap-3"
                    variants={listItem}
                    whileHover={{ x: 10 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-blue-600 font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים לנזילות מים</h3>
              <motion.div 
                className="bg-white rounded-xl p-6 shadow-md"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.ul 
                  className="space-y-3"
                  variants={staggerChildren}
                >
                  {[
                    "כתמי רטיבות על הקירות או התקרה",
                    "עלייה חריגה בחשבון המים",
                    "ריח של עובש או טחב",
                    "התקלפות צבע או טפטים"
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-center gap-2"
                      variants={listItem}
                      whileHover={{ x: 5 }}
                    >
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Methods Comparison Section - NEW */}
        <motion.section 
          id="methods"
          className="bg-white rounded-2xl p-8 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת שיטות לאיתור נזילות בעכו
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="px-6 py-4 text-right font-bold text-gray-900">שיטת איתור</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900">יתרונות</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900">דיוק</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900">זמן איתור</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    method: { name: "מצלמה תרמית", sub: "FLIR מתקדמת" },
                    advantages: ["איתור ללא הרס", "זיהוי מדויק", "תיעוד ויזואלי"],
                    accuracy: { value: "98%", color: "green" },
                    time: "30-60 דקות"
                  },
                  {
                    method: { name: "גז חנקן", sub: "שיטה מסורתית" },
                    advantages: ["יעיל לצנרת", "מחיר נמוך"],
                    accuracy: { value: "85%", color: "yellow" },
                    time: "60-90 דקות"
                  },
                  {
                    method: { name: "אולטרה-סאונד", sub: "טכנולוגיה חדשנית" },
                    advantages: ["איתור מדויק", "ללא הרס"],
                    accuracy: { value: "95%", color: "blue" },
                    time: "45-75 דקות"
                  }
                ].map((item, index) => (
                  <motion.tr
                    key={index}
                    variants={tableRowVariant}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    custom={index}
                    whileHover={{ scale: 1.01, backgroundColor: "#f8fafc" }}
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{item.method.name}</div>
                      <div className="text-sm text-gray-600">{item.method.sub}</div>
                    </td>
                    <td className="px-6 py-4">
                      <ul className="text-sm text-gray-600 space-y-1">
                        {item.advantages.map((adv, i) => (
                          <li key={i}>{adv}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className={`text-${item.accuracy.color}-600 font-bold`}>
                          {item.accuracy.value}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">{item.time}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Business Services Section - NEW */}
        <motion.section 
          id="business"
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שירותי איתור נזילות לעסקים בעכו
          </h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerChildren}
          >
            {[
              {
                title: "מסעדות ובתי קפה",
                services: ["איתור נזילות במטבחים", "בדיקת מערכות ביוב", "תחזוקה מונעת"]
              },
              {
                title: "בתי מלון",
                services: ["בדיקות תקופתיות", "איתור נזילות בחדרים", "טיפול בתשתיות"]
              },
              {
                title: "מפעלים ותעשייה",
                services: ["בדיקת מערכות תעשייתיות", "איתור נזילות בצנרת", "פתרונות מותאמים"]
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-md"
                variants={listItem}
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <motion.ul 
                  className="space-y-2 text-gray-600 mb-4"
                  variants={staggerChildren}
                >
                  {item.services.map((service, i) => (
                    <motion.li 
                      key={i}
                      className="flex items-center gap-2"
                      variants={listItem}
                      whileHover={{ x: 5 }}
                    >
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{service}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>
      </div>
    </LeakDetectionLayout>
  );
}
