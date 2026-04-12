"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function HiddenLeakDetectionPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'hidden-leak-detection',
    name: 'איתור נזילה סמויה',
    description: 'שירות מקצועי לאיתור נזילה סמויה באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות מים נסתרות.',
    priceRange: '₪₪₪',
    images: [
      {
        url: 'https://ashaf-d.com/images/hidden-leak-detection.jpg',
        width: 1200,
        height: 800,
        alt: 'איתור נזילה סמויה עם מצלמה תרמית'
      }
    ],
    features: [
      'איתור מדויק של נזילות סמויות',
      'שימוש במצלמה תרמית מתקדמת',
      'איתור ללא הרס וקירות'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'מניעת נזקי רטיבות',
      'פתרון מהיר ומקצועי'
    ]
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'israel',
    name: 'ישראל',
    nameInEnglish: 'Israel',
    region: 'כל הארץ',
    description: 'שירות איתור נזילות סמויות בפריסה ארצית. צוות מומחים זמין 24/7 בכל רחבי הארץ.',
    coordinates: {
      latitude: 31.0461,
      longitude: 34.8516
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילה סמויה | מצלמה תרמית מתקדמת | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילה סמויה באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות מים נסתרות בקירות ומתחת לריצוף ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים',
    keywords: [
      'איתור נזילה סמויה',
      'איתור נזילות מים',
      'מצלמה תרמית לאיתור נזילות',
      'איתור נזילות בקירות',
      'איתור נזילות מתחת לריצוף',
      'בדיקת נזילות מים',
      'איתור נזילות צנרת',
      'מכשיר לאיתור נזילה'
    ],
    openGraph: {
      title: 'איתור נזילה סמויה - שירות מקצועי עם מצלמה תרמית | אשף האינסטלציה',
      description: 'שירות מקצועי לאיתור נזילה סמויה עם מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות מים נסתרות בקירות ומתחת לריצוף. הגעה מהירה ומחירים הוגנים.',
      url: 'https://ashaf-d.com/leak-detection/Hidden-leak',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      image: {
        url: 'https://ashaf-insta.co.il/images/hidden-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילה סמויה עם מצלמה תרמית'
      }
    },
    canonicalUrl: 'https://ashaf-d.com/leak-detection/Hidden-leak',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Schema.org Data
  const schemaData = {
    name: 'איתור נזילה סמויה - אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילה סמויה באמצעות מצלמה תרמית וציוד מתקדם. מומחים באיתור נזילות מים נסתרות.',
    provider: {
      name: 'אשף האינסטלציה',
      image: 'https://ashaf-insta.co.il/images/logo.png',
      telephone: '052-4516082',
      priceRange: '₪₪₪',
      address: {
        addressLocality: 'חיפה',
        addressRegion: 'IL'
      }
    },
    areaServed: 'חיפה והצפון',
    offers: [
      {
        name: 'איתור נזילה סמויה במצלמה תרמית',
        description: 'שירות מקצועי לאיתור נזילות סמויות באמצעות מצלמה תרמית FLIR מתקדמת'
      },
      {
        name: 'איתור נזילות בקירות',
        description: 'איתור מדויק של נזילות מים נסתרות בקירות ללא הרס'
      }
    ]
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילה סמויה',
    subtitle: 'טכנולוגיה מתקדמת לאיתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות סמויות באמצעות מצלמה תרמית וציוד מתקדם. הגעה מהירה, מחירים הוגנים ואחריות מלאה על העבודה.',
    mainImage: {
      src: '/images/hidden-leak-detection.jpg',
      alt: 'איתור נזילה סמויה עם מצלמה תרמית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילה סמויה', href: '/leak-detection/Hidden-leak' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילה סמויה',
    subtitle: 'טכנולוגיה מתקדמת ומקצועיות ללא פשרות',
    description: 'צוות המומחים שלנו משתמש בטכנולוגיה המתקדמת ביותר לאיתור נזילות סמויות, כולל מצלמה תרמית FLIR, מכשור אולטרה-סוני וציוד מתקדם נוסף.',
    image: {
      src: '/images/thermal-camera-expert.jpg',
      alt: 'מומחה איתור נזילות עם מצלמה תרמית'
    },
    features: [
      'איתור מדויק ללא הרס',
      'שימוש במצלמה תרמית מתקדמת',
      'צוות מומחים מנוסה'
    ],
    benefits: [
      'חיסכון משמעותי בעלויות',
      'מניעת נזקי רטיבות עתידיים',
      'פתרון מהיר ומקצועי'
    ]
  };

  // Main Title Data
  const mainTitleData = {
    title: 'איתור נזילה סמויה',
    subtitle: 'שירות מקצועי עם מצלמה תרמית',
    description: 'איתור מדויק של נזילות סמויות בקירות ומתחת לריצוף באמצעות טכנולוגיה מתקדמת'
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'symptoms', label: 'סימני נזילה', href: '#symptoms' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'technology-comparison', label: 'השוואת טכנולוגיות', href: '#technology-comparison' },
    { id: 'savings-calculator', label: 'מחשבון חיסכון', href: '#savings-calculator' },
    { id: 'insurance-guide', label: 'מדריך ביטוח', href: '#insurance-guide' },
    { id: 'preventive-maintenance', label: 'תחזוקה מונעת', href: '#preventive-maintenance' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'pricing', label: 'מחירון שירותים', href: '#pricing' },
    { id: 'gallery', label: 'גלריה', href: '#gallery' }
  ];

  // Main Content Sections
  const mainContent = (
    <>
      <div className="space-y-12">
        {/* About Section */}
        <section id="about" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                שירות מקצועי לאיתור נזילה סמויה
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                איתור נזילה סמויה - המומחים שלך לבית יבש
              </h2>
              <p className="text-xl text-gray-600">
                שירות מקצועי ומתקדם לאיתור נזילות סמויות בבית ובעסק
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    אנו מתמחים באיתור נזילה סמויה באמצעות הטכנולוגיה המתקדמת ביותר בשוק. צוות המומחים שלנו משתמש במצלמה תרמית FLIR מתקדמת, מכשור אולטרה-סוני וציוד מתקדם נוסף לאיתור מדויק של נזילות מים נסתרות.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    עם ניסיון של למעלה מ-20 שנה בתחום, פיתחנו שיטות עבודה מתקדמות המאפשרות לנו לאתר נזילות סמויות במהירות וביעילות, תוך מניעת נזק מיותר למבנה.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-500 rounded-lg text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <h3 className="font-bold text-gray-900">מהירות ודיוק</h3>
                    </div>
                    <p className="text-gray-600 text-sm">איתור מדויק של נזילות תוך 30 דקות מההגעה</p>
                  </div>

                  <div className="bg-green-50 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-green-500 rounded-lg text-white">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="font-bold text-gray-900">ללא הרס</h3>
                    </div>
                    <p className="text-gray-600 text-sm">איתור נזילות ללא צורך בהרס המבנה</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">ציוד מתקדם ומקצועי</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">צוות מומחים מנוסה</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">שירות מהיר ומקצועי</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">אחריות מלאה על העבודה</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src="/images/hidden-leak-detection-process.jpg"
                      alt="תהליך איתור נזילה סמויה"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4">
                        <h4 className="font-bold text-gray-900 mb-1">טכנולוגיה מתקדמת</h4>
                        <p className="text-sm text-gray-600">מצלמה תרמית FLIR E96 לאיתור מדויק</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Info Cards */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute -right-8 top-1/4 bg-white rounded-xl p-4 shadow-lg max-w-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">דיוק מרבי</h4>
                      <p className="text-sm text-gray-600">איתור נזילות ברמת דיוק של 98%</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Symptoms Section */}
        <section id="symptoms" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-red-100 text-red-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                זיהוי מוקדם מציל כסף
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                איך מזהים נזילה סמויה?
              </h2>
              <p className="text-xl text-gray-600">
                הכירו את הסימנים המעידים על נזילה סמויה בביתכם
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Common Signs */}
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    סימנים נפוצים
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">כתמי רטיבות על הקירות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">התקלפות צבע</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">עובש ופטריות</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Hidden Signs */}
              <div className="space-y-6">
                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    סימנים נסתרים
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">חשבון מים גבוה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">ירידה בלחץ המים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">רעשים בצנרת</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Urgent Signs */}
              <div className="space-y-6">
                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    סימני חירום
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">סדקים בקירות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">ריח עובש חזק</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">רטיבות ברצפה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Quick Check Guide */}
            <div className="mt-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                מדריך לבדיקה מהירה
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                      1
                    </div>
                    <h4 className="font-bold text-gray-900">בדיקת מד מים</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    סגרו את כל ברזי המים בבית וצפו במד המים. אם המד ממשיך להסתובב, יתכן שיש נזילה.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                      2
                    </div>
                    <h4 className="font-bold text-gray-900">בדיקת קירות</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    בדקו את הקירות לסימני רטיבות, התנפחויות או שינויי צבע.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                      3
                    </div>
                    <h4 className="font-bold text-gray-900">בדיקת רצפה</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    חפשו אזורים חמים או קרים ברצפה שעלולים להעיד על נזילה תת רצפתית.
                  </p>
                </div>
              </div>
            </div>

            {/* Emergency Call to Action */}
            <div className="mt-8 bg-red-50 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">זיהיתם סימני נזילה?</h4>
                  <p className="text-gray-600 mb-4">
                    אל תחכו! נזילה סמויה יכולה לגרום לנזק משמעותי למבנה. צרו קשר עוד היום לבדיקה מקצועית.
                  </p>
                  <a
                    href="tel:+972524516082"
                    className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    התקשרו עכשיו - 052-4516082
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-green-100 text-green-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                תהליך עבודה מקצועי
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                תהליך איתור נזילה סמויה
              </h2>
              <p className="text-xl text-gray-600">
                תהליך עבודה מובנה ומקצועי לאיתור מדויק של כל נזילה
              </p>
            </motion.div>

            {/* Process Steps */}
            <div className="relative">
              {/* Connection Line */}
              <div className="absolute top-0 bottom-0 left-[39px] md:left-1/2 w-0.5 bg-blue-200 -translate-x-1/2" />

              {/* Steps */}
              <div className="space-y-12">
                {/* Step 1 */}
                <div className="relative">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                      1
                    </div>
                    <div className="flex-1 md:flex md:items-center md:gap-8">
                      <div className="bg-blue-50 rounded-2xl p-6 md:w-1/2">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">אבחון ראשוני</h3>
                        <p className="text-gray-600 mb-4">
                          ביצוע סקירה מקיפה של האזור החשוד ובדיקות ראשוניות לאיתור מקור הנזילה
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            בדיקת לחץ מים
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            סקירה ויזואלית
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            תשאול מקיף
                          </li>
                        </ul>
                      </div>
                      <div className="hidden md:block relative w-1/2">
                        <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                          <Image
                            src="/images/leak-detection-diagnosis.jpg"
                            alt="אבחון נזילות מים"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 rounded-full bg-purple-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                      2
                    </div>
                    <div className="flex-1 md:flex md:items-center md:gap-8">
                      <div className="bg-purple-50 rounded-2xl p-6 md:w-1/2">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">סריקה תרמית מתקדמת</h3>
                        <p className="text-gray-600 mb-4">
                          שימוש במצלמה תרמית FLIR מתקדמת לאיתור מדויק של נקודות הנזילה
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            זיהוי הבדלי טמפרטורה
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            מיפוי מדויק של הנזילה
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            ניתוח דיגיטלי מתקדם
                          </li>
                        </ul>
                      </div>
                      <div className="hidden md:block relative w-1/2">
                        <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                          <Image
                            src="/images/thermal-scanning.jpg"
                            alt="סריקה תרמית לאיתור נזילות"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 rounded-full bg-green-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                      3
                    </div>
                    <div className="flex-1 md:flex md:items-center md:gap-8">
                      <div className="bg-green-50 rounded-2xl p-6 md:w-1/2">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">איתור וסימון</h3>
                        <p className="text-gray-600 mb-4">
                          סימון מדויק של מיקום הנזילה וקביעת דרכי הטיפול האופטימליות
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            סימון פיזי של הנזילה
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            תיעוד מפורט
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            הערכת נזקים
                          </li>
                        </ul>
                      </div>
                      <div className="hidden md:block relative w-1/2">
                        <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                          <Image
                            src="/images/leak-marking.jpg"
                            alt="סימון נזילות מים"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="w-20 h-20 rounded-full bg-red-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                      4
                    </div>
                    <div className="flex-1 md:flex md:items-center md:gap-8">
                      <div className="bg-red-50 rounded-2xl p-6 md:w-1/2">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">דוח מפורט והמלצות</h3>
                        <p className="text-gray-600 mb-4">
                          הכנת דוח מקיף הכולל ממצאים, תמונות תרמיות והמלצות לטיפול
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            תיעוד מצולם
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            המלצות מפורטות
                          </li>
                          <li className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            הערכת עלויות
                          </li>
                        </ul>
                      </div>
                      <div className="hidden md:block relative w-1/2">
                        <div className="aspect-[4/3] relative rounded-2xl overflow-hidden">
                          <Image
                            src="/images/leak-report.jpg"
                            alt="דוח איתור נזילות"
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">
                  מוכנים להתחיל בתהליך?
                </h3>
                <p className="text-blue-100 mb-8">
                  צוות המומחים שלנו מוכן לעזור לכם באיתור וטיפול בנזילה הסמויה
                </p>
                <a
                  href="tel:+972524516082"
                  className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  התקשרו עכשיו - 052-4516082
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Technology Comparison Section */}
        <section id="technology-comparison" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-indigo-100 text-indigo-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                השוואת טכנולוגיות
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                הטכנולוגיות המתקדמות ביותר לאיתור נזילות
              </h2>
              <p className="text-xl text-gray-600">
                השוואה מקיפה בין שיטות איתור הנזילות המובילות בשוק
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Thermal Camera */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-blue-500 rounded-lg text-white">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">מצלמה תרמית</h3>
                      <p className="text-gray-600">הטכנולוגיה המתקדמת ביותר לאיתור נזילות</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">יתרונות:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          דיוק מרבי באיתור
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          ללא צורך בהרס
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          תיעוד ויזואלי
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">מתאים במיוחד ל:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          נזילות בקירות
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          נזילות בצנרת - גז חנקן
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          נזילות פנימיות - אולטרה-סאונד
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nitrogen Gas */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-purple-500 rounded-lg text-white">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">גז חנקן</h3>
                      <p className="text-gray-600">שיטה מדויקת לאיתור נזילות בצנרת</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">יתרונות:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          איתור נזילות קטנות
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בדיקת לחץ מדויקת
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בטוח לשימוש
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">מתאים במיוחד ל:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          צנרת מים
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          מערכות הסקה
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בדיקות לחץ
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ultrasonic */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-green-500 rounded-lg text-white">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.828-2.828" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">אולטרה-סאונד</h3>
                      <p className="text-gray-600">איתור נזילות באמצעות גלי קול</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">יתרונות:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          זיהוי רעשי נזילות
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          איתור מדויק
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          לא פולשני
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">מתאים במיוחד ל:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          צנרת מתכת
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          נזילות פנימיות
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          איתור סתימות
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technology Selection Guide */}
            <div className="mt-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                איך בוחרים את הטכנולוגיה המתאימה?
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    הבחירה בטכנולוגיה המתאימה תלויה במספר גורמים, כולל סוג הנזילה, מיקומה, וחומרת הבעיה. הצוות המקצועי שלנו משתמש בשילוב של טכנולוגיות כדי להבטיח איתור מדויק ומהיר של כל נזילה.
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h4 className="font-bold text-gray-900 mb-4">המלצות לפי סוג הנזילה:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">נזילות בקירות - מצלמה תרמית</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">נזילות בצנרת - גז חנקן</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">נזילות פנימיות - אולטרה-סאונד</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Savings Calculator Section */}
        <section id="savings-calculator" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-green-100 text-green-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                חסכו כסף עכשיו
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                כמה עולה לכם הנזילה הסמויה?
              </h2>
              <p className="text-xl text-gray-600">
                חשבו כמה כסף אתם מבזבזים כל חודש על נזילה סמויה
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Calculator Form */}
              <div className="space-y-8">
                <div className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">מחשבון חיסכון</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">
                        גודל הנזילה (טיפות לדקה)
                      </label>
                      <select className="w-full bg-white rounded-xl border border-gray-200 p-4 text-gray-700">
                        <option value="60">טפטוף קל (60 טיפות לדקה)</option>
                        <option value="120">טפטוף בינוני (120 טיפות לדקה)</option>
                        <option value="240">טפטוף חזק (240 טיפות לדקה)</option>
                        <option value="480">נזילה קטנה (480 טיפות לדקה)</option>
                        <option value="960">נזילה בינונית (960 טיפות לדקה)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-bold mb-2">
                        מחיר מים למ"ק (₪)
                      </label>
                      <input
                        type="number"
                        defaultValue="10"
                        className="w-full bg-white rounded-xl border border-gray-200 p-4 text-gray-700"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-bold mb-2">
                        משך הנזילה (ימים)
                      </label>
                      <input
                        type="number"
                        defaultValue="30"
                        className="w-full bg-white rounded-xl border border-gray-200 p-4 text-gray-700"
                      />
                    </div>

                    <button className="w-full bg-green-500 text-white rounded-xl py-4 font-bold hover:bg-green-600 transition-colors">
                      חשב חיסכון
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">ידעתם?</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">
                        נזילה קטנה של טפטוף יכולה לבזבז עד 60 ליטר מים ביום
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">
                        20% מחשבונות המים הגבוהים נגרמים מנזילות סמויות
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">
                        טיפול מהיר בנזילה יכול לחסוך אלפי שקלים בשנה
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Results Display */}
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">תוצאות החישוב</h3>
                  <div className="space-y-6">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600">בזבוז מים חודשי:</span>
                        <span className="text-2xl font-bold text-gray-900">1,800 ליטר</span>
                      </div>
                      <div className="w-full bg-blue-100 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }} />
                      </div>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600">עלות חודשית:</span>
                        <span className="text-2xl font-bold text-red-500">₪180</span>
                      </div>
                      <div className="w-full bg-red-100 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '75%' }} />
                      </div>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-600">עלות שנתית:</span>
                        <span className="text-2xl font-bold text-red-600">₪2,160</span>
                      </div>
                      <div className="w-full bg-red-100 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full" style={{ width: '90%' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">המלצות לחיסכון</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">בדיקה תקופתית של מערכת האינסטלציה</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">תיקון מיידי של נזילות קטנות</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">התקנת מערכת ניטור מים חכמה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-8 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">
                  לא רוצים לבזבז יותר כסף על נזילות?
                </h3>
                <p className="text-red-100 mb-8">
                  צרו קשר עכשיו לבדיקה מקצועית ומקיפה של מערכת האינסטלציה שלכם
                </p>
                <a
                  href="tel:+972524516082"
                  className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:bg-red-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  התקשרו עכשיו - 052-4516082
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Insurance Guide Section */}
        <section id="insurance-guide" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-purple-100 text-purple-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                מדריך ביטוח ותביעות
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                כל מה שצריך לדעת על תביעות ביטוח בנזקי נזילות
              </h2>
              <p className="text-xl text-gray-600">
                מדריך מקיף להתמודדות מול חברות הביטוח במקרה של נזקי נזילות
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Insurance Coverage Guide */}
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">מה מכסה הביטוח?</h3>
                  <div className="space-y-6">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-6">
                      <h4 className="font-bold text-gray-900 mb-4">כיסוי בסיסי</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">נזקי רטיבות לדירה</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">נזק לצד ג'</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">תיקון מקור הנזילה</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-6">
                      <h4 className="font-bold text-gray-900 mb-4">הרחבות מומלצות</h4>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">כיסוי נזקי איטום</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">נזק למבנה משותף</span>
                        </li>
                        <li className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">כיסוי לתכולה</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">חשוב לדעת!</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">
                        יש לדווח על נזילה מיד עם גילויה למניעת דחיית תביעה
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">
                        חשוב לתעד את הנזק באמצעות צילומים ודוחות מקצועיים
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-red-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">
                        שמירת כל המסמכים והקבלות הקשורים לאירוע
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Claims Process Guide */}
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">תהליך הגשת תביעה</h3>
                  <div className="relative">
                    {/* Connection Line */}
                    <div className="absolute top-0 bottom-0 left-[39px] w-0.5 bg-blue-200" />

                    {/* Steps */}
                    <div className="space-y-8">
                      <div className="relative flex items-start gap-6">
                        <div className="w-20 h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                          1
                        </div>
                        <div className="flex-1 bg-white rounded-xl p-6 shadow-sm">
                          <h4 className="font-bold text-gray-900 mb-2">דיווח ראשוני</h4>
                          <p className="text-gray-600">
                            יש לדווח לחברת הביטוח על הנזק באופן מיידי ולקבל מספר תביעה
                          </p>
                        </div>
                      </div>

                      <div className="relative flex items-start gap-6">
                        <div className="w-20 h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                          2
                        </div>
                        <div className="flex-1 bg-white rounded-xl p-6 shadow-sm">
                          <h4 className="font-bold text-gray-900 mb-2">תיעוד הנזק</h4>
                          <p className="text-gray-600">
                            צילום הנזק והזמנת דוח מקצועי לאיתור הנזילה
                          </p>
                        </div>
                      </div>

                      <div className="relative flex items-start gap-6">
                        <div className="w-20 h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                          3
                        </div>
                        <div className="flex-1 bg-white rounded-xl p-6 shadow-sm">
                          <h4 className="font-bold text-gray-900 mb-2">הערכת נזק</h4>
                          <p className="text-gray-600">
                            שמאי מטעם חברת הביטוח יבקר בנכס להערכת היקף הנזק
                          </p>
                        </div>
                      </div>

                      <div className="relative flex items-start gap-6">
                        <div className="w-20 h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl font-bold relative z-10">
                          4
                        </div>
                        <div className="flex-1 bg-white rounded-xl p-6 shadow-sm">
                          <h4 className="font-bold text-gray-900 mb-2">קבלת פיצוי</h4>
                          <p className="text-gray-600">
                            לאחר אישור התביעה, יועבר הפיצוי הכספי או יבוצע התיקון
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Our Service */}
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">איך אנחנו יכולים לעזור?</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">הכנת דוח מקצועי לחברת הביטוח</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">תיעוד מקצועי של הנזק</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">ליווי מקצועי בתהליך התביעה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-8 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">
                  צריכים עזרה עם תביעת ביטוח?
                </h3>
                <p className="text-purple-100 mb-8">
                  הצוות המקצועי שלנו ישמח לסייע לכם בתהליך התביעה מול חברת הביטוח
                </p>
                <a
                  href="tel:+972524516082"
                  className="inline-flex items-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-purple-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  התקשרו עכשיו - 052-4516082
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Preventive Maintenance Section */}
        <section id="preventive-maintenance" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                תחזוקה מונעת
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                איך למנוע נזילות מים בבית?
              </h2>
              <p className="text-xl text-gray-600">
                מדריך מקיף לתחזוקה נכונה של מערכת האינסטלציה
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Regular Checks */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-blue-500 rounded-lg text-white">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">בדיקות תקופתיות</h3>
                      <p className="text-gray-600">בדיקות שגרתיות למניעת נזילות</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">בדיקות חודשיות:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בדיקת מד מים
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בדיקת ברזים
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בדיקת צנרת גלויה
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">בדיקות שנתיות:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בדיקת לחץ מים
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          בדיקת איטום
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          ניקוי מסננים
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Maintenance Tips */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-green-500 rounded-lg text-white">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">טיפים לתחזוקה</h3>
                      <p className="text-gray-600">המלצות לשמירה על מערכת תקינה</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">תחזוקה שוטפת:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          החלפת אטמים בזמן
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          ניקוי סדיר של סיפונים
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          טיפול בסתימות
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">המלצות נוספות:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          שימוש בחומרי ניקוי מתאימים
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          הימנעות מלחץ מים גבוה
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          תיקון מיידי של נזילות קטנות
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Warning Signs */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-red-500 rounded-lg text-white">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">סימני אזהרה</h3>
                      <p className="text-gray-600">למה צריך לשים לב?</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">סימנים מחשידים:</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          שינויים בלחץ המים
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          רעשים מהצנרת
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          ריח עובש
                        </li>
                      </ul>
                    </div>

                    <div className="bg-white/80 backdrop-blur rounded-xl p-4">
                      <h4 className="font-bold text-gray-900 mb-2">מתי להזמין מומחה?</h4>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          חשבון מים גבוה
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          כתמי רטיבות
                        </li>
                        <li className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          סדקים בקירות
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Maintenance Schedule */}
            <div className="mt-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                לוח זמנים מומלץ לתחזוקה
              </h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                      ח
                    </div>
                    <h4 className="font-bold text-gray-900">חודשי</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• בדיקת מד מים</li>
                    <li>• ניקוי סיפונים</li>
                    <li>• בדיקת ברזים</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
                      ר
                    </div>
                    <h4 className="font-bold text-gray-900">רבעוני</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• בדיקת צנרת גלויה</li>
                    <li>• ניקוי מרזבים</li>
                    <li>• בדיקת איטום</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                      ח
                    </div>
                    <h4 className="font-bold text-gray-900">חצי שנתי</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• בדיקת לחץ מים</li>
                    <li>• ניקוי מסננים</li>
                    <li>• בדיקת דוד</li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">
                      ש
                    </div>
                    <h4 className="font-bold text-gray-900">שנתי</h4>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• בדיקה מקצועית</li>
                    <li>• החלפת אטמים</li>
                    <li>• צילום תרמי</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <h3 className="text-2xl font-bold mb-4">
                  רוצים לשמור על מערכת האינסטלציה שלכם?
                </h3>
                <p className="text-blue-100 mb-8">
                  הזמינו בדיקה מקצועית ותקבלו תכנית תחזוקה מותאמת אישית
                </p>
                <a
                  href="tel:+972524516082"
                  className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  התקשרו עכשיו - 052-4516082
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


        {/* FAQ Section */}
        <section id="faq" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="inline-block bg-yellow-100 text-yellow-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                שאלות נפוצות
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
                כל מה שרציתם לדעת על איתור נזילה סמויה
              </h2>
              <p className="text-xl text-gray-600">
                תשובות מקיפות לשאלות הנפוצות ביותר בנושא נזילות מים
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* General Questions */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">שאלות כלליות</h3>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">
                    כמה זמן לוקח לאתר נזילה סמויה?
                  </h4>
                  <p className="text-gray-700">
                    זמן האיתור תלוי במורכבות הנזילה ומיקומה. ברוב המקרים, איתור נזילה סמויה אורך בין 30 דקות לשעתיים. אנו משתמשים בציוד מתקדם כמו מצלמה תרמית שמאפשר איתור מהיר ומדויק.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">
                    האם חברת הביטוח מכסה את עלות האיתור?
                  </h4>
                  <p className="text-gray-700">
                    ברוב המקרים, חברות הביטוח מכסות את עלות איתור הנזילה כחלק מהכיסוי הביטוחי. חשוב לוודא את תנאי הפוליסה שלכם. אנחנו נסייע לכם בתהליך מול חברת הביטוח.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">
                    האם יש נזק למבנה בתהליך האיתור?
                  </h4>
                  <p className="text-gray-700">
                    אנו משתמשים בשיטות לא הרסניות לאיתור נזילות, כמו מצלמה תרמית וציוד אולטרה-סוני. רק במקרים נדירים, כאשר אין ברירה אחרת, נדרשת פתיחה מינימלית של הקיר או הרצפה.
                  </p>
                </div>
              </div>

              {/* Technical Questions */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-8">שאלות טכניות</h3>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">
                    איך עובדת מצלמה תרמית לאיתור נזילות?
                  </h4>
                  <p className="text-gray-700">
                    המצלמה התרמית מזהה הבדלי טמפרטורה זעירים שנוצרים כתוצאה מנזילת מים. היא מאפשרת לנו לראות את מסלול הנזילה גם מאחורי קירות וריצוף, ללא צורך בהרס.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">
                    מה ההבדל בין נזילה גלויה לסמויה?
                  </h4>
                  <p className="text-gray-700">
                    נזילה גלויה ניתנת לזיהוי בעין, כמו ברז מטפטף. נזילה סמויה מתרחשת בתוך הקירות, מתחת לרצפה או בתשתיות נסתרות, ודורשת ציוד מיוחד לאיתור.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
                  <h4 className="font-bold text-gray-900 mb-4">
                    האם ניתן לאתר נזילה בצנרת תת-קרקעית?
                  </h4>
                  <p className="text-gray-700">
                    כן, אנו משתמשים בשילוב של טכנולוגיות כמו גז חנקן, מכשור אולטרה-סוני ומצלמות מיוחדות לאיתור נזילות בצנרת תת-קרקעית.
                  </p>
                </div>
              </div>
            </div>

            {/* Common Concerns */}
            <div className="mt-12 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                חששות נפוצים
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-gray-900">עלות גבוהה</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    העלות משתלמת ביחס לנזק שעלול להיגרם מנזילה לא מטופלת. ברוב המקרים הביטוח מכסה את העלות.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-yellow-100 rounded-lg">
                      <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-gray-900">נזק למבנה</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    אנו משתמשים בשיטות לא הרסניות. הנזק מאי טיפול בנזילה גדול הרבה יותר מכל פעולת איתור.
                  </p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="font-bold text-gray-900">זמן ממושך</h4>
                  </div>
                  <p className="text-gray-600 text-sm">
                    ברוב המקרים האיתור מתבצע תוך שעות ספורות. הציוד המתקדם שלנו מאפשר איתור מהיר ומדויק.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Help Guide */}
            <div className="mt-12 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
              <div className="flex items-start gap-6">
                <div className="p-3 bg-green-500 rounded-lg text-white">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">לא מצאתם תשובה לשאלה שלכם?</h4>
                  <p className="text-gray-600 mb-6">
                    צוות המומחים שלנו זמין 24/7 לכל שאלה. אנחנו כאן כדי לעזור ולתת מענה מקצועי לכל בעיה.
                  </p>
                  <a
                    href="tel:+972524516082"
                    className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    התקשרו עכשיו - 052-4516082
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {mainContent}
    </LeakDetectionLayout>
  );
}
