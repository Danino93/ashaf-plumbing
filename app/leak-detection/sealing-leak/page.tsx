"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function SealingLeakPage() {
  // SEO Data
  const seoData = {
    title: 'איתור נזילות מבעיות איטום | איתור רטיבות בקירות וגגות | אשף האינסטלציה',
    description: 'מומחים באיתור נזילות ורטיבות מבעיות איטום בקירות, גגות ומרתפים. שימוש במצלמה תרמית לאיתור מוקדי רטיבות ✓ פתרונות איטום מקצועיים ✓ 20 שנות ניסיון',
    keywords: 'איתור נזילות מאיטום, איתור רטיבות בקירות, בעיות איטום בגג, נזילות מבעיות איטום, רטיבות בקירות חיצוניים, איתור נזילות בגג, רטיבות במרתף, בדיקת איטום',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/sealing-leak',
    openGraph: {
      title: 'איתור נזילות מבעיות איטום | פתרונות לרטיבות בקירות וגגות',
      url: 'https://ashaf-d.com/leak-detection/sealing-leak',
      description: 'שירות מקצועי לאיתור נזילות ורטיבות מבעיות איטום. מומחים באיתור מוקדי רטיבות בקירות, גגות ומרתפים עם ציוד מתקדם ✓ פתרונות איטום מקיפים',
      image: 'https://ashaf-d.com/images/sealing-leak-detection.jpg'
    }
  };

  // Service Info
  const serviceInfo = {
    id: 'sealing-leak-detection',
    name: 'איתור נזילות מבעיות איטום',
    description: 'שירות מקצועי לאיתור נזילות ורטיבות הנובעות מבעיות איטום. מומחים באיתור מוקדי רטיבות בקירות, גגות ומרתפים.',
    shortDescription: 'איתור מקצועי של נזילות ורטיבות מבעיות איטום',
    features: [
      'איתור מוקדי רטיבות',
      'בדיקת איטום מקיפה',
      'צילום תרמי מתקדם',
      'פתרונות איטום מקצועיים'
    ],
    benefits: [
      'מניעת נזקי רטיבות',
      'חיסכון בעלויות תיקון',
      'פתרון מהיר ומקצועי',
      'מניעת נזקים עתידיים'
    ],
    equipment: [
      'מצלמה תרמית',
      'גלאי לחות מתקדם',
      'ציוד בדיקת איטום'
    ],
    images: [
      {
        url: 'https://ashaf-insta.co.il/images/sealing-leak-detection.jpg',
        alt: 'איתור נזילות מבעיות איטום',
        width: 1200,
        height: 800
      }
    ],
    priceRange: '₪₪₪'
  };

  // City Info
  const cityInfo = {
    id: 'haifa',
    name: 'חיפה והצפון',
    nameInEnglish: 'Haifa and the North',
    region: 'צפון',
    description: 'שירות איתור נזילות מבעיות איטום בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
    coordinates: {
      lat: 32.794044,
      lng: 34.989571
    },
    neighborhoods: [
      'הדר',
      'כרמל',
      'נווה שאנן',
      'קריית חיים',
      'קריית ים'
    ],
    nearbyAreas: [
      'קריות',
      'עכו',
      'טירת הכרמל',
      'נשר'
    ]
  };

  // Main Title Data
  const mainTitleData = {
    title: 'איתור נזילות מבעיות איטום',
    subtitle: 'מומחים באיתור רטיבות בקירות וגגות',
    description: 'שירות מקצועי לאיתור נזילות ורטיבות הנובעות מבעיות איטום. צוות מומחים עם ציוד מתקדם לאיתור מדויק של מוקדי רטיבות וכשלי איטום בקירות, גגות ומרתפים.',
    mainImage: {
      src: '/images/sealing-leak-detection.jpg',
      alt: 'איתור נזילות מבעיות איטום'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות מבעיות איטום', href: '/leak-detection/sealing-leak' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות ובעיות איטום',
    subtitle: 'פתרונות מקצועיים לבעיות רטיבות',
    description: 'צוות המומחים שלנו משלב טכנולוגיה מתקדמת וניסיון רב באיתור מוקדי רטיבות ובעיות איטום',
    image: {
      src: '/images/sealing-expert.jpg',
      alt: 'מומחה לאיתור נזילות מבעיות איטום'
    },
    features: [
      'איתור מדויק של נזילות',
      'שימוש בטכנולוגיה מתקדמת',
      'צוות מקצועי ומנוסה'
    ],
    benefits: [
      'מניעת נזקי רטיבות',
      'חיסכון בעלויות',
      'פתרון מהיר ומקצועי'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות', href: '#about' },
    { id: 'services', label: 'שירותים', href: '#services' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'gallery', label: 'גלריה', href: '#gallery' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'prevention', label: 'טיפים למניעה', href: '#prevention' },
    { id: 'calculator', label: 'מחשבון עלויות', href: '#calculator' },
    { id: 'methods', label: 'שיטות איתור', href: '#methods' },
    { id: 'standards', label: 'תקנים', href: '#standards' },
    { id: 'contact', label: 'צור קשר', href: '#contact' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* Main Content Sections */}
      <div className="space-y-16">
        {/* About Section */}
        <section id="about" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                איתור נזילות ואיטום מקצועי
              </h2>
              <p className="text-lg text-gray-600">
                אנו מתמחים באיתור נזילות ואיטום מקצועי, תוך שימוש בטכנולוגיות המתקדמות ביותר בשוק.
                הצוות המקצועי שלנו מביא איתו ניסיון של למעלה מ-20 שנה בתחום.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  למה לבחור בנו?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>ניסיון של למעלה מ-20 שנה בתחום</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שימוש בטכנולוגיה מתקדמת</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>אחריות מלאה על כל עבודה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>זמינות 24/7 לקריאות חירום</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  היתרונות שלנו
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור מדויק של נזילות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>פתרונות איטום מתקדמים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מחירים הוגנים ושקופים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>שירות מקצועי ואדיב</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                שירותי איתור נזילות ובעיות איטום
              </h2>
              <p className="text-lg text-gray-600">
                פתרונות מקצועיים לאיתור וטיפול בבעיות רטיבות הנובעות מכשלי איטום
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'איתור נטיבות בקירות',
                  description: 'זיהוי מדויק של מוקדי רטיבות בקירות חיצוניים ופנימיים',
                  icon: '🔍'
                },
                {
                  title: 'בדיקת איטום גגות',
                  description: 'איתור כשלי איטום וחדירות מים בגגות',
                  icon: '🏠'
                },
                {
                  title: 'איתור נזילות במרתפים',
                  description: 'זיהוי חדירות מים ובעיות איטום במרתפים',
                  icon: '🏗️'
                },
                {
                  title: 'בדיקת איטום חלונות',
                  description: 'איתור חדירות מים סביב חלונות ופתחים',
                  icon: '🏢'
                },
                {
                  title: 'איתור רטיבות בחדרים רטובים',
                  description: 'זיהוי כשלי איטום במקלחות ומטבחים',
                  icon: '🚿'
                },
                {
                  title: 'בדיקת איטום מקיפה',
                  description: 'סקר מקיף לאיתור כל כשלי האיטום במבנה',
                  icon: '🔧'
                }
              ].map((service, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                  <div className="text-3xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                תהליך העבודה שלנו
              </h2>
              <p className="text-lg text-gray-600">
                תהליך עבודה מובנה ומקצועי לאיתור וטיפול בנזילות
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  step: 1,
                  title: 'אבחון ראשוני',
                  description: 'ביצוע בדיקה מקיפה של האזור החשוד',
                  details: [
                    'סקירה ויזואלית',
                    'בדיקת לחץ מים',
                    'זיהוי סימני רטיבות',
                    'הערכת מצב כללית'
                  ]
                },
                {
                  step: 2,
                  title: 'איתור מדויק',
                  description: 'שימוש בטכנולוגיה מתקדמת לאיתור הנזילה',
                  details: [
                    'שימוש במצלמה תרמית',
                    'בדיקות לחץ מתקדמות',
                    'מיפוי מדויק',
                    'תיעוד ממצאים'
                  ]
                },
                {
                  step: 3,
                  title: 'הצעת פתרון',
                  description: 'תכנון פתרון איטום מותאם אישית',
                  details: [
                    'ניתוח ממצאים',
                    'בחירת חומרים',
                    'תכנון עבודה',
                    'הצעת מחיר'
                  ]
                },
                {
                  step: 4,
                  title: 'ביצוע איטום',
                  description: 'יישום פתרון האיטום המתאים',
                  details: [
                    'הכנת השטח',
                    'יישום חומרי איטום',
                    'בקרת איכות',
                    'בדיקת תוצאות'
                  ]
                }
              ].map((phase, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {phase.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                    <p className="text-gray-600 mb-4">{phase.description}</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {phase.details.map((detail, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-gray-700">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                הטכנולוגיה שלנו
              </h2>
              <p className="text-lg text-gray-600">
                שימוש בטכנולוגיה המתקדמת ביותר לאיתור נזילות ואיטום
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'מצלמה תרמית FLIR',
                  description: 'איתור מדויק של נזילות באמצעות טכנולוגיה תרמית מתקדמת',
                  features: [
                    'רזולוציה גבוהה',
                    'דיוק מירבי',
                    'זיהוי מהיר',
                    'תיעוד מקצועי'
                  ]
                },
                {
                  title: 'מערכת איטום מתקדמת',
                  description: 'שימוש בחומרי איטום מתקדמים וטכניקות יישום חדשניות',
                  features: [
                    'חומרים איכותיים',
                    'טכניקות מתקדמות',
                    'עמידות לאורך זמן',
                    'התאמה מושלמת'
                  ]
                }
              ].map((tech, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tech.title}</h3>
                  <p className="text-gray-600 mb-4">{tech.description}</p>
                  <ul className="space-y-2">
                    {tech.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                גלריית עבודות
              </h2>
              <p className="text-lg text-gray-600">
                דוגמאות לעבודות איתור נזילות ואיטום שביצענו
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="relative aspect-square rounded-xl overflow-hidden">
                  <Image
                    src={`/images/gallery-${item}.jpg`}
                    alt={`תמונה ${item} - איתור נזילות ואיטום`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section - New CTA Design */}
        <section id="contact" className="scroll-mt-32">
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-2xl">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
            
            {/* Animated Particles - פחות חלקיקים */}
            <div className="absolute inset-0">
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white rounded-full"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>

            {/* Content */}
            <div className="relative px-6 py-12">
              <div className="max-w-3xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Main Title */}
                  <h2 className="text-3xl md:text-4xl font-bold text-white">
                    סובלים מנזילות או בעיות איטום?
                  </h2>
                  
                  {/* Subtitle */}
                  <p className="text-lg text-blue-100 max-w-xl mx-auto">
                    צוות המומחים שלנו זמין 24/7 לטפל בכל בעיית נזילה או איטום
                  </p>

                  {/* Phone Button */}
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-block"
                  >
                    <a
                      href="tel:+972524516082"
                      className="group relative inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transform transition-all duration-300 hover:-translate-y-1"
                    >
                      {/* Shine Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-100 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 rounded-full"></div>
                      
                      {/* Phone Icon */}
                      <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      
                      {/* Phone Number */}
                      <span>052-4516082</span>
                    </a>
                  </motion.div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-3 gap-4 mt-8 max-w-lg mx-auto">
                    {[
                      { icon: "⚡", text: "זמינות 24/7" },
                      { icon: "🏃", text: "הגעה מהירה" },
                      { icon: "💯", text: "100% שביעות רצון" }
                    ].map((item, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl mb-1">{item.icon}</div>
                        <div className="text-blue-100 text-sm font-medium">{item.text}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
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
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                שאלות ותשובות נפוצות
              </h2>
              <p className="text-lg text-gray-600">
                מידע מקצועי ותשובות לשאלות נפוצות בנושא איתור נזילות ובעיות איטום
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: 'איך מזהים רטיבות בקירות?',
                  answer: 'סימנים נפוצים לרטיבות בקירות כוללים: כתמי רטיבות, התקלפות צבע, עובש, ריח לחות, והתנפחות של הטיח. מומלץ לבדוק את הקירות באופן קבוע ולהזמין בדיקה מקצועית בהופעת סימנים ראשונים.'
                },
                {
                  question: 'מתי צריך לבצע בדיקת איטום?',
                  answer: 'מומלץ לבצע בדיקת איטום לפני עונת הגשמים, אחרי שיפוץ משמעותי, בעת קניית דירה חדשה, או כאשר מופיעים סימני רטיבות. בדיקה תקופתית מומלצת אחת לשנה למניעת נזקים.'
                },
                {
                  question: 'כמה זמן לוקח לאתר נזילה?',
                  answer: 'משך איתור הנזילה תלוי בגודל השטח ומורכבות הבעיה. בממוצע, תהליך האיתור נמשך בין שעה לשלוש שעות. במקרים מורכבים יותר, ייתכן שיידרש זמן נוסף.'
                },
                {
                  question: 'האם ניתן לאתר נזילה ללא הרס?',
                  answer: 'כן, באמצעות טכנולוגיה מתקדמת כמו מצלמה תרמית וציוד מקצועי, ניתן לאתר את רוב הנזילות ללא צורך בהרס. אנו משתדלים תמיד להשתמש בשיטות לא הרסניות.'
                }
              ].map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.question}</h3>
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Prevention Tips Section */}
        <section id="prevention" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                טיפים למניעת נזילות ורטיבות
              </h2>
              <p className="text-lg text-gray-600">
                המלצות מקצועיות לזיהוי מוקדם ומניעה של בעיות איטום
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  בדיקות תקופתיות מומלצות
                </h3>
                <ul className="space-y-3">
                  {[
                    'בדיקת איטום הגג לפני עונת הגשמים',
                    'בדיקת תקינות מערכת הניקוז',
                    'בדיקת איטום חלונות ודלתות',
                    'בדיקת צנרת המים והביוב',
                    'בדיקת קירות חיצוניים לסדקים'
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  טיפים לתחזוקה שוטפת
                </h3>
                <ul className="space-y-3">
                  {[
                    'ניקוי תעלות ומרזבים באופן קבוע',
                    'טיפול מיידי בסדקים קטנים',
                    'אוורור תקין של חדרים רטובים',
                    'שמירה על לחות מאוזנת בבית',
                    'תיקון מיידי של ברזים דולפים'
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Cost Calculator Section */}
        <section id="calculator" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                מחשבון עלויות
              </h2>
              <p className="text-lg text-gray-600">
                קבלו הערכת מחיר ראשונית לשירותי איתור נזילות ואיטום
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-50 rounded-xl p-6">
                <form className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-bold mb-2">סוג הבעיה</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg">
                      <option value="">בחר סוג בעיה</option>
                      <option value="wall">רטיבות בקירות</option>
                      <option value="roof">נזילה מהגג</option>
                      <option value="basement">רטיבות במרתף</option>
                      <option value="pipes">נזילה מצנרת</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-2">גודל השטח (במ"ר)</label>
                    <input type="number" className="w-full p-3 border border-gray-300 rounded-lg" placeholder="הכנס גודל שטח" />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-bold mb-2">מיקום הנכס</label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg">
                      <option value="">בחר אזור</option>
                      <option value="north">צפון</option>
                      <option value="center">מרכז</option>
                      <option value="haifa">חיפה והקריות</option>
                    </select>
                  </div>

                  <button type="submit" className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-600 transition-colors">
                    קבל הערכת מחיר
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Methods Comparison Section */}
        <section id="methods" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                השוואת שיטות איתור נזילות
              </h2>
              <p className="text-lg text-gray-600">
                סקירה מקיפה של שיטות איתור נזילות ויתרונותיהן
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  method: 'מצלמה תרמית',
                  pros: ['איתור מדויק', 'ללא הרס', 'זיהוי מהיר'],
                  cons: ['עלות גבוהה', 'מוגבל בעומק', 'דורש מומחיות'],
                  recommended: 'מומלץ לאיתור נזילות בקירות וגגות'
                },
                {
                  method: 'בדיקת גז',
                  pros: ['דיוק גבוה', 'מתאים לצנרת', 'יעיל'],
                  cons: ['זמן ארוך', 'עלות בינונית', 'מוגבל לצנרת'],
                  recommended: 'מומלץ לאיתור נזילות בצנרת מים'
                },
                {
                  method: 'בדיקת לחץ',
                  pros: ['פשוט', 'זול', 'מהיר'],
                  cons: ['פחות מדויק', 'לא מראה מיקום', 'מוגבל'],
                  recommended: 'מומלץ לבדיקה ראשונית'
                }
              ].map((method, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{method.method}</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-green-600 mb-2">יתרונות</h4>
                      <ul className="space-y-1">
                        {method.pros.map((pro, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold text-red-600 mb-2">חסרונות</h4>
                      <ul className="space-y-1">
                        {method.cons.map((con, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-gray-200">
                      <p className="text-blue-600 font-bold">{method.recommended}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Standards Section */}
        <section id="standards" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                תקנים ותקנות
              </h2>
              <p className="text-lg text-gray-600">
                מידע על התקנים והתקנות החשובים בתחום האיטום
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  title: 'תקן ישראלי 1476',
                  description: 'תקן לאיטום גגות שטוחים',
                  details: [
                    'דרישות לחומרי איטום',
                    'שיטות יישום מאושרות',
                    'בדיקות נדרשות',
                    'תיעוד ודיווח'
                  ]
                },
                {
                  title: 'תקן ישראלי 2752',
                  description: 'בדיקות אטימות מעטפת הבניין',
                  details: [
                    'שיטות בדיקה מאושרות',
                    'קריטריונים לעמידה בתקן',
                    'דרישות לציוד בדיקה',
                    'תיעוד ודיווח'
                  ]
                },
                {
                  title: 'תקנות התכנון והבניה',
                  description: 'דרישות איטום בבנייה חדשה',
                  details: [
                    'דרישות מינימום לאיטום',
                    'אחריות קבלן ויזם',
                    'בדיקות נדרשות',
                    'אישורים נדרשים'
                  ]
                }
              ].map((standard, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{standard.title}</h3>
                  <p className="text-gray-600 mb-4">{standard.description}</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {standard.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
