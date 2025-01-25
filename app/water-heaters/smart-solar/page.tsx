"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';

const SmartSolarHeaterPage = () => {
  const pageData = {
    seoData: {
      title: 'דוד שמש חכם - התקנה, תיקון וחידוש | אשף האינסטלציה',
      description: 'מומחים בהתקנה, תיקון וחידוש דודי שמש חכמים. שירות מקצועי 24/7, אחריות מלאה ומחירים הוגנים. התקשרו עכשיו לייעוץ חינם!',
      keywords: ['דוד שמש חכם', 'התקנת דוד שמש חכם', 'תיקון דוד שמש חכם', 'חידוש דוד שמש'],
      openGraph: {
        title: 'דוד שמש חכם - שירותי התקנה ותיקון מקצועיים',
        description: 'מומחים בהתקנה, תיקון וחידוש דודי שמש חכמים. שירות מקצועי 24/7',
        url: 'https://ashaf-d.com/water-heaters/smart-solar',
        type: 'website',
        locale: 'he_IL',
        site_name: 'אשף האינסטלציה'
      }
    },
    schemaData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'שירותי דוד שמש חכם',
      description: 'התקנה, תיקון וחידוש דודי שמש חכמים עם אחריות מלאה',
      provider: {
        '@type': 'LocalBusiness',
        name: 'אשף האינסטלציה',
        image: 'https://ashaf-inst.co.il/images/logo.png',
        telephone: '052-4516082',
        priceRange: '₪₪₪',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'חיפה והקריות',
          addressRegion: 'חיפה',
          addressCountry: 'IL'
        }
      },
      areaServed: [
        {
          '@type': 'City',
          name: 'חיפה',
          sameAs: 'https://www.wikidata.org/wiki/Q41782'
        },
        {
          '@type': 'City',
          name: 'קריות',
          sameAs: 'https://www.wikidata.org/wiki/Q1153080'
        }
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'שירותי דוד שמש חכם',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'התקנת דוד שמש חכם',
              description: 'התקנה מקצועית של דודי שמש חכמים כולל אחריות'
            }
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'תיקון דוד שמש חכם',
              description: 'תיקון מהיר ומקצועי של תקלות בדודי שמש חכמים'
            }
          }
        ]
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '120',
        bestRating: '5',
        worstRating: '1'
      }
    },
    heroData: {
      title: 'דוד שמש חכם',
      subtitle: 'התקנה, תיקון וחידוש',
      description: 'שירות מקצועי ואמין לדודי שמש חכמים. זמינות 24/7, אחריות מלאה ומחירים הוגנים.',
      mainImage: {
        src: '/images/smart-solar-heater.jpg',
        alt: 'דוד שמש חכם - התקנה ותיקון מקצועי'
      },
      breadcrumbs: [
        { label: 'דף הבית', href: '/' },
        { label: 'דודי שמש', href: '/water-heaters' },
        { label: 'דוד שמש חכם', href: '/water-heaters/smart-solar' }
      ]
    },
    expertData: {
      title: 'המומחים לדודי שמש חכמים',
      subtitle: 'ניסיון של שנים בתחום',
      description: 'צוות המומחים שלנו מתמחה בהתקנה, תיקון וחידוש של דודי שמש חכמים. אנו מספקים פתרונות מתקדמים וחסכוניים.',
      image: {
        src: '/images/smart-heater-expert.jpg',
        alt: 'מומחה דודי שמש חכמים'
      },
      stats: [
        {
          value: '15+',
          label: 'שנות ניסיון',
          icon: '🏆'
        },
        {
          value: '1000+',
          label: 'התקנות מוצלחות',
          icon: '⚡'
        },
        {
          value: '24/7',
          label: 'זמינות מלאה',
          icon: '🕒'
        }
      ],
      features: [
        {
          title: 'מומחיות מקצועית',
          description: 'צוות מיומן עם הסמכות מקצועיות והכשרה מתקדמת'
        },
        {
          title: 'שירות מהיר',
          description: 'הגעה תוך 30 דקות לכל קריאת שירות דחופה'
        },
        {
          title: 'אחריות מלאה',
          description: 'אחריות על כל העבודות והחלקים שאנו מתקינים'
        }
      ]
    },
    navigationData: [
      { id: 'benefits', label: 'יתרונות', href: '#benefits' },
      { id: 'services', label: 'שירותים', href: '#services' },
      { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
      { id: 'pricing', label: 'מחירים', href: '#pricing' },
      { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
    ],
    mainTitleData: {
      title: 'דוד שמש חכם - הפתרון המושלם לחיסכון באנרגיה',
      subtitle: 'טכנולוגיה מתקדמת לחיסכון מקסימלי',
      description: 'דוד שמש חכם מאפשר לכם לחסוך בהוצאות החשמל תוך שמירה על נוחות מקסימלית. עם מערכת בקרה חכמה ואפליקציה ייעודית, תוכלו לשלוט בדוד מכל מקום ובכל זמן.'
    }
  };

  const MainContent = () => {
    return (
      <>
        {/* סקשן 1: יתרונות דוד שמש חכם */}
        <section id="benefits" className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                למה לבחור בדוד שמש חכם?
              </h2>
              <p className="text-xl text-gray-600">
                הטכנולוגיה המתקדמת מאפשרת חיסכון משמעותי ונוחות מקסימלית
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'חיסכון מוכח באנרגיה',
                  description: 'חיסכון של עד 70% בהוצאות החשמל. משפחה ממוצעת חוסכת כ-3,500 ₪ בשנה עם החזר השקעה תוך 2-3 שנים.',
                  icon: '💡',
                  stats: [
                    { label: 'חיסכון שנתי', value: '3,500 ₪' },
                    { label: 'החזר השקעה', value: '2-3 שנים' }
                  ]
                },
                {
                  title: 'שליטה חכמה מתקדמת',
                  description: 'שליטה מלאה דרך האפליקציה כולל תזמון חימום אוטומטי, התראות בזמן אמת, וניטור צריכה. מתחבר למערכות בית חכם.',
                  icon: '📱',
                  features: [
                    'תזמון לפי שעות פעילות',
                    'התראות על תקלות',
                    'ניטור צריכה בזמן אמת'
                  ]
                },
                {
                  title: 'אמינות ועמידות',
                  description: 'אורך חיים של 15-20 שנה עם תחזוקה מינימלית. כולל חיישנים חכמים לזיהוי תקלות ומניעת נזקים.',
                  icon: '⭐',
                  warranty: [
                    'אחריות יצרן ל-7 שנים',
                    'חיישני זיהוי נזילות',
                    'מערכת הגנה מפני קיפאון'
                  ]
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 mb-4">{benefit.description}</p>
                  
                  {benefit.stats && (
                    <div className="border-t pt-4">
                      <div className="grid grid-cols-2 gap-4">
                        {benefit.stats.map((stat, i) => (
                          <div key={i} className="text-center">
                            <div className="text-blue-600 font-bold">{stat.value}</div>
                            <div className="text-sm text-gray-500">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {benefit.features && (
                    <div className="border-t pt-4">
                      <ul className="space-y-2">
                        {benefit.features.map((feature, i) => (
                          <li key={i} className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {benefit.warranty && (
                    <div className="border-t pt-4">
                      <ul className="space-y-2">
                        {benefit.warranty.map((item, i) => (
                          <li key={i} className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 2: טכנולוגיה מתקדמת */}
        <section id="technology" className="py-12 md:py-20 bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                טכנולוגיה מתקדמת בשירות החיסכון
              </h2>
              <p className="text-xl text-gray-600">
                מערכת חכמה שמתאימה את עצמה לצרכים שלכם
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">בקרה חכמה</h3>
                    <p className="text-gray-600">מערכת שמנטרת את צריכת המים החמים ומתאימה את החימום בהתאם</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">ניטור בזמן אמת</h3>
                    <p className="text-gray-600">מעקב רציף אחר טמפרטורה, צריכה ויעילות המערכת</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">תזמון חכם</h3>
                    <p className="text-gray-600">קביעת זמני פעולה אוטומטיים בהתאם לדפוסי השימוש שלכם</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Image
                  src="/images/smart-heater-tech.jpg"
                  alt="טכנולוגיית דוד שמש חכם"
                  width={600}
                  height={400}
                  className="rounded-xl shadow-lg"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* סקשן: מדריך צרכנים */}
        <section id="buyers-guide" className="py-12 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                המדריך המקיף לבחירת דוד שמש חכם
              </h2>
              <p className="text-xl text-gray-600">
                השוואה מקצועית בין סוגי דודי שמש חכמים והתאמה לצרכים שלכם
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* טבלת השוואה */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-xl font-bold mb-4">השוואת דגמים</h3>
                <div className="space-y-4">
                  {[
                    {
                      type: 'דוד שמש חכם בסיסי',
                      features: ['בקרת טמפרטורה', 'חיבור WiFi', 'אפליקציה בסיסית'],
                      suitable: 'מתאים לדירות קטנות ומשפחות קטנות'
                    },
                    {
                      type: 'דוד שמש חכם מתקדם',
                      features: ['בקרה מתקדמת', 'תזמון חכם', 'חיסכון אוטומטי', 'התראות בזמן אמת'],
                      suitable: 'מתאים למשפחות גדולות וצריכה גבוהה'
                    },
                    {
                      type: 'דוד שמש חכם פרימיום',
                      features: ['בקרה מלאה', 'אינטגרציה עם בית חכם', 'למידת הרגלי צריכה', 'חיסכון מקסימלי'],
                      suitable: 'מתאים לבתים חכמים ולמשתמשים מתקדמים'
                    }
                  ].map((model, index) => (
                    <div key={index} className="border-b pb-4">
                      <h4 className="font-bold text-lg mb-2">{model.type}</h4>
                      <ul className="list-disc list-inside text-gray-600 mb-2">
                        {model.features.map((feature, i) => (
                          <li key={i}>{feature}</li>
                        ))}
                      </ul>
                      <p className="text-blue-600">{model.suitable}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* טיפים לבחירה */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-4">שיקולים בבחירת דוד שמש חכם</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: 'גודל המשפחה',
                        description: 'התאמת נפח הדוד למספר הנפשות וצריכת המים החמים'
                      },
                      {
                        title: 'מיקום גיאוגרפי',
                        description: 'השפעת האקלים והשמש על יעילות המערכת'
                      },
                      {
                        title: 'תקציב',
                        description: 'איזון בין עלות ראשונית לחיסכון לטווח ארוך'
                      },
                      {
                        title: 'תשתית קיימת',
                        description: 'בדיקת התאמה למערכת הקיימת ועלויות התקנה'
                      }
                    ].map((tip, index) => (
                      <li key={index} className="flex gap-4">
                        <div className="bg-blue-100 p-2 rounded-lg h-fit">
                          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-bold mb-1">{tip.title}</h4>
                          <p className="text-gray-600">{tip.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* סקשן: מדריך התקנה */}
        <section id="installation-guide" className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                תהליך ההתקנה המקצועי שלנו
              </h2>
              <p className="text-xl text-gray-600">
                מדריך מפורט לתהליך ההתקנה של דוד שמש חכם
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* שלבי התקנה */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="space-y-8">
                  {[
                    {
                      step: 1,
                      title: 'בדיקת התאמה ראשונית',
                      description: 'סקר מקצועי של המיקום והתשתיות הקיימות',
                      icon: '🔍'
                    },
                    {
                      step: 2,
                      title: 'תכנון והכנה',
                      description: 'תכנון מפורט של ההתקנה והכנת כל הציוד הנדרש',
                      icon: '📋'
                    },
                    {
                      step: 3,
                      title: 'התקנת המערכת',
                      description: 'התקנה מקצועית של הדוד והמערכת החכמה',
                      icon: '🔧'
                    },
                    {
                      step: 4,
                      title: 'חיבור והגדרות',
                      description: 'הגדרת המערכת החכמה וחיבור לאפליקציה',
                      icon: '📱'
                    },
                    {
                      step: 5,
                      title: 'בדיקות ואישור',
                      description: 'בדיקות מקיפות ואישור תקינות המערכת',
                      icon: '✅'
                    }
                  ].map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 }}
                      className="flex gap-4"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                        {step.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2">שלב {step.step}: {step.title}</h3>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* תמונת התקנה */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Image
                  src="/images/installation-process.jpg"
                  alt="תהליך התקנת דוד שמש חכם"
                  width={600}
                  height={800}
                  className="rounded-xl shadow-lg"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* סקשן: טיפים לתחזוקה */}
        <section id="maintenance-tips" className="py-12 md:py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                מדריך תחזוקה לדוד שמש חכם
              </h2>
              <p className="text-xl text-gray-600">
                טיפים מקצועיים לשמירה על תקינות ויעילות המערכת לאורך זמן
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* טיפים יומיומיים */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">📅</span>
                  טיפים יומיומיים
                </h3>
                <ul className="space-y-3">
                  {[
                    'בדיקת טמפרטורה באפליקציה',
                    'מעקב אחר צריכת האנרגיה',
                    'בדיקת התראות במערכת',
                    'ניטור דליפות אפשריות'
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* תחזוקה תקופתית */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🔧</span>
                  תחזוקה תקופתית
                </h3>
                <ul className="space-y-3">
                  {[
                    'ניקוי קולטי השמש כל 6 חודשים',
                    'בדיקת תקינות ברזים ושסתומים',
                    'כיול מערכת הבקרה',
                    'עדכון תוכנת המערכת'
                  ].map((task, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* פתרון תקלות נפוצות */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-xl p-6 shadow-lg"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  פתרון תקלות נפוצות
                </h3>
                <ul className="space-y-3">
                  {[
                    'בעיות חיבור לאינטרנט',
                    'כיול מחדש של חיישנים',
                    'איפוס מערכת הבקרה',
                    'טיפול בהתראות שווא'
                  ].map((issue, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>{issue}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* סקשן 3: שירותים */}
        <section id="services" className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                השירותים שלנו
              </h2>
              <p className="text-xl text-gray-600">
                מגוון פתרונות מקצועיים לדוד השמש החכם שלכם
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'התקנת דוד שמש חכם',
                  description: 'התקנה מקצועית של דודי שמש חכמים מהמותגים המובילים',
                  icon: '🔧'
                },
                {
                  title: 'שדרוג דוד קיים',
                  description: 'הפיכת דוד שמש רגיל לחכם עם מערכת בקרה מתקדמת',
                  icon: '⚡'
                },
                {
                  title: 'תיקון תקלות',
                  description: 'טיפול מהיר ומקצועי בכל סוגי התקלות בדוד השמש החכם',
                  icon: '🛠️'
                }
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 4: שאלות נפוצות */}
        <section id="faq" className="py-12 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                שאלות נפוצות
              </h2>
              <p className="text-xl text-gray-600">
                כל מה שצריך לדעת על דודי שמש חכמים
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-6">
              {[
                {
                  question: 'מה ההבדל בין דוד שמש רגיל לדוד שמש חכם?',
                  answer: 'דוד שמש חכם מצויד במערכת בקרה מתקדמת המאפשרת שליטה מרחוק, תזמון חכם וחיסכון משמעותי באנרגיה.'
                },
                {
                  question: 'האם ניתן לשדרג דוד שמש קיים למערכת חכמה?',
                  answer: 'כן, ניתן להתקין מערכת בקרה חכמה על דוד שמש קיים ולהפוך אותו לחכם.'
                },
                {
                  question: 'כמה זמן לוקחת התקנת דוד שמש חכם?',
                  answer: 'התקנה סטנדרטית אורכת בין 4-6 שעות, תלוי בתנאי השטח ובסוג המערכת.'
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white rounded-xl p-6 shadow-md"
                >
                  <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן 5: קריאה לפעולה */}
        <section className="py-12 md:py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                מוכנים לחסוך באנרגיה?
              </h2>
              <p className="text-xl mb-8">
                צרו קשר עכשיו לקבלת ייעוץ חינם והצעת מחיר משתלמת
              </p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:052-4516082"
                className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* סקשן: אפליקציה חכמה */}
        <section id="smart-app" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                שליטה מלאה בקצות האצבעות
              </h2>
              <p className="text-xl text-gray-600">
                אפליקציה חכמה לניהול מלא של דוד השמש מכל מקום ובכל זמן
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* תכונות האפליקציה */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  {
                    title: 'שליטה מרחוק',
                    description: 'הפעלה וכיבוי של הדוד מכל מקום באמצעות הסמארטפון',
                    icon: '📱'
                  },
                  {
                    title: 'תזמון חכם',
                    description: 'קביעת זמני הפעלה וכיבוי אוטומטיים לפי שגרת היום שלכם',
                    icon: '⏰'
                  },
                  {
                    title: 'ניטור צריכה',
                    description: 'מעקב אחר צריכת האנרגיה וחיסכון בזמן אמת',
                    icon: '📊'
                  },
                  {
                    title: 'התראות חכמות',
                    description: 'קבלת התראות על תקלות, חריגות בצריכה או טמפרטורה',
                    icon: '🔔'
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex gap-6 items-start bg-white p-6 rounded-xl shadow-lg"
                  >
                    <div className="text-4xl">{feature.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* תצוגת אפליקציה */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative mx-auto w-[300px] h-[600px]">
                  <Image
                    src="/images/smart-app-demo.jpg"
                    alt="ממשק האפליקציה החכמה"
                    width={300}
                    height={600}
                    className="rounded-[2rem] shadow-2xl"
                  />
                  {/* אנימציית גלים */}
                  <motion.div
                    className="absolute -inset-4 bg-gradient-to-r from-blue-400/20 to-blue-600/20 rounded-[2.5rem] -z-10"
                    animate={{
                      scale: [1, 1.02, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* סקשן: השוואת מחירים */}
        <section id="pricing-comparison" className="py-12 md:py-20 bg-blue-50">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                השוואת מחירים ועלויות
              </h2>
              <p className="text-xl text-gray-600">
                השוואה מקיפה של עלויות התקנה, תחזוקה וחיסכון לטווח ארוך
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  type: 'חבילה בסיסית',
                  price: '3,500 ₪',
                  features: [
                    'דוד שמש חכם בסיסי',
                    'התקנה מקצועית',
                    'אפליקציה בסיסית',
                    'אחריות לשנה'
                  ],
                  savings: 'חיסכון שנתי משוער: 1,200 ₪',
                  recommended: false
                },
                {
                  type: 'חבילה מתקדמת',
                  price: '4,500 ₪',
                  features: [
                    'דוד שמש חכם מתקדם',
                    'התקנה מקצועית',
                    'אפליקציה מתקדמת',
                    'בקרת טמפרטורה חכמה',
                    'אחריות לשנתיים'
                  ],
                  savings: 'חיסכון שנתי משוער: 1,800 ₪',
                  recommended: true
                },
                {
                  type: 'חבילה פרימיום',
                  price: '5,500 ₪',
                  features: [
                    'דוד שמש חכם פרימיום',
                    'התקנה מקצועית',
                    'אפליקציה מתקדמת',
                    'אינטגרציה לבית חכם',
                    'בקרה מתקדמת',
                    'אחריות ל-3 שנים'
                  ],
                  savings: 'חיסכון שנתי משוער: 2,400 ₪',
                  recommended: false
                }
              ].map((plan, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`bg-white rounded-xl p-6 shadow-lg relative ${
                    plan.recommended ? 'border-2 border-blue-500' : ''
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 right-4 bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
                      מומלץ
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-4">{plan.type}</h3>
                  <div className="text-3xl font-bold text-blue-600 mb-6">{plan.price}</div>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-sm text-green-600 font-medium mb-6">
                    {plan.savings}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 rounded-lg font-bold ${
                      plan.recommended
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    לפרטים נוספים
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* טבלת השוואת עלויות */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 bg-white rounded-xl p-6 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-6">השוואת עלויות לטווח ארוך</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2">
                      <th className="text-right py-4">סוג מערכת</th>
                      <th className="text-center py-4">עלות התקנה</th>
                      <th className="text-center py-4">עלות תחזוקה שנתית</th>
                      <th className="text-center py-4">חיסכון שנתי</th>
                      <th className="text-center py-4">החזר השקעה</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        type: 'דוד שמש רגיל',
                        installation: '2,500 ₪',
                        maintenance: '400 ₪',
                        savings: '800 ₪',
                        roi: '3.1 שנים'
                      },
                      {
                        type: 'דוד שמש חכם בסיסי',
                        installation: '3,500 ₪',
                        maintenance: '300 ₪',
                        savings: '1,200 ₪',
                        roi: '2.9 שנים'
                      },
                      {
                        type: 'דוד שמש חכם מתקדם',
                        installation: '4,500 ₪',
                        maintenance: '250 ₪',
                        savings: '1,800 ₪',
                        roi: '2.5 שנים'
                      }
                    ].map((item, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-4 font-medium">{item.type}</td>
                        <td className="text-center py-4">{item.installation}</td>
                        <td className="text-center py-4">{item.maintenance}</td>
                        <td className="text-center py-4 text-green-600">{item.savings}</td>
                        <td className="text-center py-4">{item.roi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* סקשן: מדריך בחירה */}
        <section id="selection-guide" className="py-12 md:py-20">
          <div className="max-w-7xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                איך לבחור דוד שמש חכם?
              </h2>
              <p className="text-xl text-gray-600">
                המדריך המקיף לבחירת דוד שמש חכם המתאים בדיוק לצרכים שלכם
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* צ'קליסט בחירה */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold mb-6">רשימת בדיקה לפני רכישה</h3>
                  {[
                    {
                      category: 'צרכי משק הבית',
                      items: [
                        'מספר נפשות במשפחה',
                        'שעות שימוש עיקריות',
                        'כמות צריכת מים חמים',
                        'תקציב זמין'
                      ]
                    },
                    {
                      category: 'תנאי התקנה',
                      items: [
                        'מיקום ההתקנה',
                        'תשתית אינטרנט',
                        'חיבור חשמל',
                        'גישה לתחזוקה'
                      ]
                    },
                    {
                      category: 'תכונות נדרשות',
                      items: [
                        'שליטה מרחוק',
                        'תזמון אוטומטי',
                        'חיבור לבית חכם',
                        'ניטור צריכה'
                      ]
                    }
                  ].map((section, index) => (
                    <div key={index} className="mb-6">
                      <h4 className="font-bold text-lg mb-3">{section.category}</h4>
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <div className="w-5 h-5 border-2 border-blue-500 rounded flex items-center justify-center">
                              <motion.svg
                                className="w-3 h-3 text-blue-500"
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: (index * 4 + i) * 0.1 }}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                              </motion.svg>
                            </div>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* טיפים והמלצות */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {[
                  {
                    title: 'גודל מתאים',
                    content: 'חשוב להתאים את נפח הדוד למספר הנפשות: 120 ליטר לזוג, 150 ליטר למשפחה קטנה, 200 ליטר למשפחה גדולה.',
                    icon: '📏'
                  },
                  {
                    title: 'מיקום אופטימלי',
                    content: 'בחרו מיקום עם חשיפה מקסימלית לשמש, רחוק מהצללות ועם גישה נוחה לתחזוקה.',
                    icon: '🌞'
                  },
                  {
                    title: 'קישוריות',
                    content: 'ודאו שיש קליטת WiFi טובה באזור ההתקנה לשליטה מיטבית במערכת החכמה.',
                    icon: '📶'
                  },
                  {
                    title: 'אחריות ושירות',
                    content: 'בדקו את תנאי האחריות, זמינות חלקי חילוף ואפשרויות השירות בעת תקלה.',
                    icon: '🛡️'
                  }
                ].map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="bg-white rounded-xl p-6 shadow-lg"
                  >
                    <div className="flex gap-4">
                      <div className="text-4xl">{tip.icon}</div>
                      <div>
                        <h4 className="text-lg font-bold mb-2">{tip.title}</h4>
                        <p className="text-gray-600">{tip.content}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      </>
    );
  };

  return (
    <PlumberLayout
      seoData={pageData.seoData}
      schemaData={pageData.schemaData}
      heroData={pageData.heroData}
      expertData={pageData.expertData}
      navigationData={pageData.navigationData}
      mainTitleData={pageData.mainTitleData}
    >
      <MainContent />
    </PlumberLayout>
  );
};

export default SmartSolarHeaterPage;
