'use client';

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SchemaOrgService } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { useDynamicPhone } from '@/app/lib/useDynamicPhone';

export default function ThermalCameraLeakDetection() {
  const phone = useDynamicPhone();
  const schema: SchemaOrgService = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'איתור נזילות במצלמה טרמית - אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות מים באמצעות מצלמה טרמית מתקדמת. מומחים בבדיקת נזילות בקירות, רצפות וצנרת.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'אשף האינסטלציה',
      image: '/images/logo.png',
      telephone: '052-4516082',
      priceRange: '₪₪₪',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'חיפה',
        addressRegion: 'חיפה',
        addressCountry: 'IL'
      }
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'חיפה והקריות',
        sameAs: 'https://www.google.com/maps/place/Haifa'
      }
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'שירותי איתור נזילות',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'איתור נזילות במצלמה טרמית',
            description: 'שירות איתור נזילות מקצועי באמצעות מצלמה טרמית מתקדמת',
            areaServed: {
              '@type': 'City',
              name: 'חיפה והקריות'
            }
          }
        }
      ]
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.87',
      reviewCount: '780',
      bestRating: '5',
      worstRating: '1'
    }
  };

  const seoData = {
    title: 'איתור נזילות במצלמה טרמית | מומחים באיתור נזילות מים | אשף האינסטלציה',
    description: 'שירות מקצועי לאיתור נזילות מים באמצעות מצלמה טרמית מתקדמת. מומחים בבדיקת נזילות בקירות, רצפות וצנרת. שירות 24/7, הגעה תוך 30 דקות. התקשרו עכשיו 052-4516082',
    keywords: ['איתור נזילות במצלמה טרמית', 'בדיקת נזילות מים', 'מצלמה טרמית לאיתור נזילות', 'איתור נזילות מים', 'בדיקת נזילות בקירות', 'חברת איתור נזילות'],
    openGraph: {
      title: 'איתור נזילות במצלמה טרמית | טכנולוגיה מתקדמת לאיתור נזילות',
      description: 'שירות מקצועי לאיתור נזילות מים עם מצלמה טרמית. צוות מומחים, טכנולוגיה מתקדמת, שירות מהיר ומקצועי. התקשרו עכשיו!',
      url: 'https://ashaf-inst.co.il/leak-detection/thermal-camera',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/thermal-camera-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות במצלמה טרמית'
        }
      ]
    },
    schema: schema,
    other: {
      'google-site-verification': 'YOUR_VERIFICATION_CODE',
      'msvalidate.01': 'YOUR_BING_VERIFICATION_CODE',
      'fb:app_id': 'YOUR_FACEBOOK_APP_ID'
    }
  };

  const heroData = {
    title: 'איתור נזילות במצלמה טרמית',
    subtitle: 'טכנולוגיה מתקדמת לאיתור מדויק',
    description: 'שירות מקצועי לאיתור נזילות מים באמצעות מצלמה טרמית מתקדמת. הצוות המומחה שלנו משתמש בטכנולוגיה החדישה ביותר לאיתור מדויק של נזילות בקירות, רצפות וצנרת.',
    mainImage: {
      src: '/images/thermal-camera-hero.jpg',
      alt: 'איתור נזילות מים עם מצלמה טרמית'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'איתור נזילות במצלמה טרמית', href: '/leak-detection/thermal-camera' }
    ]
  };

  const expertData = {
    title: 'מומחים באיתור נזילות מים',
    subtitle: 'טכנולוגיה מתקדמת בשירות הלקוח',
    description: 'צוות המומחים שלנו משתמש במצלמות טרמיות מהדור החדש לאיתור מדויק של נזילות. הטכנולוגיה המתקדמת מאפשרת לנו לאתר נזילות ללא הרס וללא צורך בפתיחת קירות מיותרת.',
    image: {
      src: '/images/thermal-expert.jpg',
      alt: 'מומחה איתור נזילות עם מצלמה טרמית'
    },
    features: [
      'איתור מדויק של נזילות',
      'טכנולוגיה מתקדמת',
      'שירות מקצועי',
      'צוות מומחים'
    ],
    benefits: [
      'חיסכון בזמן וכסף',
      'מניעת נזקים מיותרים',
      'פתרון מהיר ויעיל',
      'אחריות מלאה'
    ]
  };

  const mainTitleData = {
    title: "איתור נזילות במצלמה טרמית",
    subtitle: "שירות מקצועי ומתקדם",
    description: "שירות איתור נזילות מקצועי באמצעות מצלמה טרמית מתקדמת. הצוות המומחה שלנו משתמש בטכנולוגיה החדישה ביותר לאיתור מדויק של נזילות בקירות, רצפות וצנרת."
  };

  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'how-it-works', label: 'איך זה עובד', href: '#how-it-works' },
    { id: 'benefits', label: 'יתרונות', href: '#benefits' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'comparison', label: 'השוואת טכנולוגיות', href: '#comparison' },
    { id: 'experts', label: 'חוות דעת מומחים', href: '#experts' },
    { id: 'calculator', label: 'מחשבון חיסכון', href: '#calculator' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
    { id: 'maintenance', label: 'מדריך תחזוקה', href: '#maintenance' },
    { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
    { id: 'insurance', label: 'מדריך ביטוח', href: '#insurance' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* About Section */}
      <section id="about" className="py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            איתור נזילות מים מקצועי במצלמה טרמית
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                חברת אשף האינסטלציה מתמחה באיתור נזילות מים באמצעות מצלמה טרמית מתקדמת. הטכנולוגיה המתקדמת מאפשרת לנו לאתר במדויק נזילות מים בקירות, רצפות, תקרות וצנרת תת-קרקעית.
              </p>
              <p className="text-lg text-gray-700">
                המצלמה הטרמית מזהה הבדלי טמפרטורה מזעריים ומאפשרת לנו לאתר נזילות ללא צורך בהרס מיותר של קירות או ריצוף. השירות שלנו חוסך ללקוחותינו זמן וכסף יקרים.
              </p>
            </div>
            <div className="relative h-[300px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src="/images/thermal-camera-work.jpg"
                alt="עבודה עם מצלמה טרמית"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 bg-blue-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            איך עובד איתור נזילות במצלמה טרמית?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'סריקה ראשונית',
                description: 'ביצוע סריקה מקיפה של האזור החשוד בנזילה באמצעות המצלמה הטרמית. הסריקה כוללת מיפוי מדויק של כל האזור, תוך שימוש בטכנולוגיית IR מתקדמת המסוגלת לזהות הבדלי טמפרטורה של עד 0.05 מעלות צלזיוס.',
                icon: '🔍'
              },
              {
                title: 'ניתוח תרמי',
                description: 'ניתוח מעמיק של הנתונים התרמיים באמצעות תוכנה מתקדמת. התוכנה מזהה דפוסי טמפרטורה חריגים, מנתחת את עומק הנזילה, ומספקת תמונה ברורה של היקף הבעיה. הניתוח כולל גם השוואה לערכי טמפרטורה תקינים.',
                icon: '📊'
              },
              {
                title: 'איתור מדויק',
                description: 'לאחר זיהוי מוקדי הנזילה, מתבצע איתור מדויק של כל נקודת נזילה. התהליך כולל מיפוי תלת-ממדי של האזור, סימון נקודות הנזילה על גבי תרשים המבנה, והכנת תוכנית פעולה מפורטת לתיקון הבעיה.',
                icon: '🎯'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            יתרונות השימוש במצלמה טרמית
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'איתור מדויק',
                description: 'זיהוי המיקום המדויק של הנזילה ללא צורך בניחושים',
                icon: '🎯'
              },
              {
                title: 'ללא הרס',
                description: 'איתור נזילות ללא צורך בפתיחת קירות או רצפות מיותרת',
                icon: '🏗️'
              },
              {
                title: 'חיסכון בזמן',
                description: 'איתור מהיר ויעיל של נזילות בזמן קצר',
                icon: '⏱️'
              },
              {
                title: 'חיסכון בעלויות',
                description: 'מניעת נזקים מיותרים וחיסכון בעלויות תיקון',
                icon: '💰'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white" id="technology">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            הטכנולוגיה המתקדמת ביותר
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">
                מצלמה טרמית מהדור החדש
              </h3>
              <ul className="space-y-4">
                {[
                  'רזולוציה גבוהה במיוחד לזיהוי מדויק',
                  'טכנולוגיית IR מתקדמת',
                  'תוכנת ניתוח תרמי חכמה',
                  'דיוק של עד 0.05 מעלות צלזיוס',
                  'יכולת זיהוי נזילות בעומק של עד 2 מטר'
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-[400px] rounded-xl overflow-hidden">
              <Image
                src="/images/thermal-camera-tech.jpg"
                alt="טכנולוגיית מצלמה טרמית"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Technology Comparison Section */}
      <section className="py-16 bg-gray-50" id="comparison">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            השוואת טכנולוגיות איתור נזילות
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'מצלמה טרמית',
                features: [
                  'איתור מדויק ללא הרס',
                  'זיהוי נזילות נסתרות',
                  'חיסכון בזמן ועלויות',
                  'דיוק גבוה במיוחד',
                  'תוצאות מיידיות',
                  'מתאים לכל סוגי המבנים'
                ],
                recommended: true,
                icon: '📸'
              },
              {
                title: 'בדיקה ידנית',
                features: [
                  'תהליך איטי ומסורבל',
                  'דורש פתיחת קירות',
                  'עלות גבוהה לתיקונים',
                  'דיוק נמוך יחסית',
                  'זמן עבודה ארוך',
                  'נזק למבנה'
                ],
                recommended: false,
                icon: '🔨'
              },
              {
                title: 'גלאי אלקטרוני',
                features: [
                  'דיוק בינוני',
                  'מוגבל לסוגי נזילות',
                  'לא יעיל בקירות עבים',
                  'תוצאות לא עקביות',
                  'מחיר גבוה',
                  'דורש מומחיות מיוחדת'
                ],
                recommended: false,
                icon: '🔌'
              }
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`bg-white p-6 rounded-xl shadow-lg ${
                  tech.recommended ? 'ring-2 ring-blue-500' : ''
                }`}
              >
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="text-xl font-bold mb-4">{tech.title}</h3>
                <ul className="space-y-3">
                  {tech.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">
                        {tech.recommended ? '✓' : '•'}
                      </span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                {tech.recommended && (
                  <div className="mt-4 inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    מומלץ ביותר
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Opinions Section */}
      <section className="py-16" id="experts">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            חוות דעת מומחים
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                name: 'דר׳ יוסי כהן',
                title: 'מהנדס בניין בכיר',
                quote: 'השימוש במצלמה טרמית מהווה פריצת דרך משמעותית באיתור נזילות. הטכנולוגיה מאפשרת לנו לזהות בעיות בשלב מוקדם ולמנוע נזקים משמעותיים למבנה.',
                image: '/images/expert-1.jpg'
              },
              {
                name: 'אינג׳ רונית לוי',
                title: 'מומחית לאיטום ונזילות',
                quote: 'בעשרים שנות הניסיון שלי, לא נתקלתי בטכנולוגיה יעילה יותר לאיתור נזילות. המצלמה הטרמית חוסכת זמן, כסף ומונעת נזק מיותר.',
                image: '/images/expert-2.jpg'
              },
              {
                name: 'מר דוד ישראלי',
                title: 'יועץ אינסטלציה בכיר',
                quote: 'היכולת לראות מעבר לקירות ולאתר נזילות ללא הרס היא יתרון עצום. זו הטכנולוגיה המועדפת עליי לאיתור נזילות בכל סוגי המבנים.',
                image: '/images/expert-3.jpg'
              },
              {
                name: 'אדר׳ מיכל שרון',
                title: 'אדריכלית ומתכננת מבנים',
                quote: 'כאדריכלית, אני מעריכה במיוחד את היכולת לאתר נזילות ללא פגיעה באסתטיקה של המבנה. זו טכנולוגיה שכל בעל מקצוע צריך להכיר.',
                image: '/images/expert-4.jpg'
              }
            ].map((expert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0">
                    <Image
                      src={expert.image}
                      alt={expert.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">{expert.name}</h3>
                    <p className="text-blue-600 text-sm mb-3">{expert.title}</p>
                    <p className="text-gray-600 italic">"{expert.quote}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Savings Calculator Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100" id="calculator">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            מחשבון חיסכון
          </h2>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">השוואת עלויות</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold mb-2">שיטה מסורתית:</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex justify-between">
                        <span>פתיחת קירות:</span>
                        <span className="font-bold">₪2,000-3,000</span>
                      </li>
                      <li className="flex justify-between">
                        <span>תיקון נזקים:</span>
                        <span className="font-bold">₪3,000-5,000</span>
                      </li>
                      <li className="flex justify-between">
                        <span>צביעה מחדש:</span>
                        <span className="font-bold">₪1,500-2,500</span>
                      </li>
                      <li className="flex justify-between">
                        <span>זמן עבודה:</span>
                        <span className="font-bold">3-5 ימים</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">מצלמה טרמית:</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex justify-between">
                        <span>איתור מדויק:</span>
                        <span className="font-bold">₪1,500-2,000</span>
                      </li>
                      <li className="flex justify-between">
                        <span>תיקון ממוקד:</span>
                        <span className="font-bold">₪500-1,000</span>
                      </li>
                      <li className="flex justify-between">
                        <span>ללא נזק נלווה:</span>
                        <span className="font-bold">₪0</span>
                      </li>
                      <li className="flex justify-between">
                        <span>זמן עבודה:</span>
                        <span className="font-bold">2-4 שעות</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <div className="text-center">
                  <h4 className="text-xl font-bold mb-4">סה"כ חיסכון ממוצע:</h4>
                  <div className="text-4xl font-bold text-blue-600 mb-4">
                    ₪4,500-7,500
                  </div>
                  <p className="text-gray-600">
                    בנוסף לחיסכון הכספי, השימוש במצלמה טרמית חוסך זמן יקר ומונע נזקים מיותרים למבנה
                  </p>
                </div>
              </div>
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
      <section id="faq" className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            שאלות נפוצות
          </h2>
          <div className="space-y-6">
            {[
              {
                question: 'איך עובדת מצלמה טרמית לאיתור נזילות?',
                answer: 'מצלמה טרמית מזהה הבדלי טמפרטורה בין אזורים שונים באמצעות חיישנים מתקדמים. נזילות מים יוצרות שינויי טמפרטורה ייחודיים שניתן לזהות באמצעות המצלמה. הטכנולוגיה מאפשרת לנו לראות מעבר לקירות ולזהות נזילות בדיוק של עד 0.05 מעלות צלזיוס, מה שמבטיח איתור מדויק של כל נזילה.'
              },
              {
                question: 'מה העלות של בדיקת נזילות במצלמה טרמית?',
                answer: 'עלות בדיקה במצלמה תרמית נעה בדרך כלל בין 1,200 ל-2,400₪ (ראו מחירון מפורט בעמוד), תלוי בגודל הנכס ומורכבות הבעיה. המחיר כולל סריקה מלאה, דוח מפורט עם תמונות תרמיות, והמלצות לתיקון. אנו מציעים גם אחריות מלאה על הבדיקה למשך 6 חודשים.'
              },
              {
                question: 'האם השימוש במצלמה טרמית בטוח?',
                answer: 'כן, השימוש במצלמה טרמית בטוח לחלוטין. הטכנולוגיה פסיבית לחלוטין - היא רק קולטת את הקרינה התרמית הטבעית שנפלטת מהמשטחים, ואינה פולטת קרינה כלל. הבדיקה בטוחה לחלוטין לבני אדם, חיות מחמד, רהיטים וכל רכוש אחר.'
              },
              {
                question: 'כמה זמן לוקח לאתר נזילה?',
                answer: 'בממוצע, איתור נזילה באמצעות מצלמה טרמית אורך בין 30 דקות לשעה לדירה סטנדרטית. במקרים מורכבים או בנכסים גדולים, הבדיקה עשויה להימשך עד 3 שעות. אנו מבצעים את הבדיקה ביסודיות ומספקים דוח מפורט תוך 24 שעות מסיום הבדיקה.'
              },
              {
                question: 'באילו אזורים אתם מספקים את השירות?',
                answer: 'אנו מספקים שירות בכל אזור חיפה והקריות, כולל: קריית ביאליק, קריית מוצקין, קריית ים, קריית אתא, נשר וטירת הכרמל. בנוסף, אנו מגיעים לכל יישובי הקריות והסביבה. במקרים דחופים, אנו מגיעים תוך 30 דקות לכל מקום באזור השירות שלנו.'
              },
              {
                question: 'האם צריך להכין את הבית לפני הבדיקה?',
                answer: 'לא נדרשת הכנה מיוחדת, אך יש כמה דברים שיכולים לשפר את דיוק הבדיקה: 1) פינוי האזור החשוד מחפצים גדולים 2) הפעלת מערכת המים כשעה לפני הבדיקה 3) וידוא שיש גישה לכל האזורים שצריך לבדוק. נספק לכם הנחיות מפורטות בעת קביעת התור.'
              },
              {
                question: 'האם אתם נותנים אחריות על הבדיקה?',
                answer: 'כן, אנו מספקים אחריות מלאה על הבדיקה למשך 6 חודשים. האחריות כוללת בדיקה חוזרת חינם במקרה שהנזילה לא אותרה בבדיקה הראשונה. בנוסף, אנו מספקים דוח מפורט שמוכר על ידי חברות הביטוח ומהווה אסמכתא מקצועית לתביעות ביטוח.'
              },
              {
                question: 'מה כולל הדוח שאני מקבל?',
                answer: 'הדוח המפורט כולל: 1) תמונות תרמיות וצילומים רגילים של אזורי הנזילה 2) ניתוח מפורט של הממצאים 3) מיפוי מדויק של נקודות הנזילה 4) המלצות מפורטות לתיקון 5) הערכת עלויות לתיקונים נדרשים 6) תעודת אחריות על הבדיקה. הדוח מתאים גם להגשה לחברות ביטוח.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <h3 className="text-xl font-bold mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Guide Section */}
      <section className="py-16 bg-gray-50" id="maintenance">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            מדריך תחזוקה מונעת
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'בדיקה תקופתית',
                description: 'מומלץ לבצע בדיקה תקופתית של מערכת האינסטלציה אחת לשנה למניעת נזילות',
                tips: [
                  'בדיקת לחץ מים',
                  'סריקה טרמית מונעת',
                  'בדיקת אטימות',
                  'ניקוי מסננים'
                ],
                icon: '🔄'
              },
              {
                title: 'סימני אזהרה',
                description: 'סימנים שכדאי לשים לב אליהם שעלולים להעיד על נזילה מתפתחת',
                tips: [
                  'כתמי רטיבות',
                  'ריח עובש',
                  'חשבון מים גבוה',
                  'ירידת לחץ מים'
                ],
                icon: '⚠️'
              },
              {
                title: 'טיפים לתחזוקה',
                description: 'פעולות פשוטות שיכולות למנוע נזילות ובעיות אינסטלציה',
                tips: [
                  'החלפת אטמים',
                  'בדיקת ברזים',
                  'ניקוי סיפונים',
                  'איוורור הבית'
                ],
                icon: '💡'
              }
            ].map((guide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white p-6 rounded-xl shadow-lg"
              >
                <div className="text-4xl mb-4">{guide.icon}</div>
                <h3 className="text-xl font-bold mb-3">{guide.title}</h3>
                <p className="text-gray-600 mb-4">{guide.description}</p>
                <ul className="space-y-2">
                  {guide.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                      </svg>
                      {tip}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Guide Section */}
      <section className="py-16" id="emergency">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            מדריך חירום לנזילות
          </h2>
          <div className="bg-red-50 p-8 rounded-xl">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-red-800 mb-6">
                  פעולות מיידיות במקרה של נזילה
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: 'סגירת ברז ראשי',
                      description: 'אתרו את הברז הראשי וסגרו אותו מיד. הברז נמצא בדרך כלל בארון המים או בחדר המדרגות. במקרה של נזילת גז - סגרו גם את ברז הגז הראשי.'
                    },
                    {
                      title: 'ניתוק חשמל',
                      description: 'במקרה של נזילה ליד מכשירי חשמל או שקעים, נתקו מיד את החשמל בלוח הראשי. אל תיגעו במכשירי חשמל רטובים.'
                    },
                    {
                      title: 'תיעוד הנזק',
                      description: 'צלמו את כל הנזקים ותעדו את המצב עבור חברת הביטוח. כדאי לצלם מכמה זוויות ולתעד גם את השעה והתאריך.'
                    },
                    {
                      title: 'פינוי האזור',
                      description: 'הרחיקו רהיטים, שטיחים וחפצים יקרי ערך מאזור הנזילה. במקרה של נזילה בתקרה, כסו רהיטים בניילון.'
                    }
                  ].map((step, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div className="bg-red-200 text-red-800 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-red-800">{step.title}</h4>
                        <p className="text-gray-700">{step.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h4 className="text-xl font-bold text-red-800 mb-4">סוגי נזילות ודרכי טיפול</h4>
                  <div className="space-y-4">
                    {[
                      {
                        type: 'נזילה בצנרת גלויה',
                        signs: ['טפטוף מצינור', 'כתמי רטיבות סביב הצינור', 'ירידת לחץ מים'],
                        actions: ['סגירת ברז מקומי', 'שימוש בסרט אטימה זמני', 'הזמנת שרברב דחוף']
                      },
                      {
                        type: 'נזילה בקיר',
                        signs: ['כתמי רטיבות', 'התקלפות צבע', 'עובש', 'ריח לחות'],
                        actions: ['איתור מקור הנזילה במצלמה טרמית', 'ייבוש האזור', 'תיקון מקצועי']
                      },
                      {
                        type: 'נזילה מהגג',
                        signs: ['כתמים בתקרה', 'טפטוף בגשם', 'בועות בצבע'],
                        actions: ['כיסוי האזור בברזנט', 'איטום זמני', 'הזמנת איטום מקצועי']
                      },
                      {
                        type: 'נזילה בצנרת תת-קרקעית',
                        signs: ['שקיעות בקרקע', 'חשבון מים גבוה', 'צמחייה חריגה'],
                        actions: ['סגירת ברז ראשי', 'בדיקת לחץ', 'איתור מקצועי']
                      }
                    ].map((item, index) => (
                      <div key={index} className="border-r-4 border-red-500 pr-4">
                        <h5 className="font-bold text-red-800 mb-2">{item.type}</h5>
                        <div className="text-sm space-y-2">
                          <div>
                            <span className="font-medium">סימנים מזהים:</span>
                            <ul className="list-disc list-inside text-gray-700">
                              {item.signs.map((sign, idx) => (
                                <li key={idx}>{sign}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <span className="font-medium">פעולות מיידיות:</span>
                            <ul className="list-disc list-inside text-gray-700">
                              {item.actions.map((action, idx) => (
                                <li key={idx}>{action}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h4 className="text-xl font-bold text-red-800 mb-4">מספרי חירום</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <div>
                        <div className="font-bold">אשף האינסטלציה - שירות 24/7</div>
                        <div className="text-blue-600">{phone.display}</div>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <div>
                        <div className="font-bold">חברת החשמל - מוקד ארצי</div>
                        <div className="text-blue-600">103</div>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <div className="font-bold">מוקד עירוני חיפה</div>
                        <div className="text-blue-600">106</div>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <div>
                        <div className="font-bold">מוקד תאגיד המים מי כרמל</div>
                        <div className="text-blue-600">1-800-201-202</div>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h4 className="text-xl font-bold text-red-800 mb-4">טיפים חשובים</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">•</span>
                      שמרו על קור רוח ופעלו לפי סדר העדיפויות
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">•</span>
                      אל תנסו לתקן לבד נזילות מורכבות - זה עלול להחמיר את המצב
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">•</span>
                      הימנעו משימוש במכשירי חשמל באזור רטוב
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">•</span>
                      שמרו על אוורור טוב באזור הנזילה למניעת עובש
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">•</span>
                      צרו קשר עם חברת הביטוח בהקדם האפשרי
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Guide Section */}
      <section className="py-16 bg-blue-50" id="insurance">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            מדריך ביטוח לנזקי נזילות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-6">תהליך הגשת תביעה</h3>
              <ol className="space-y-4">
                {[
                  {
                    title: 'תיעוד הנזק',
                    description: 'צלמו את כל הנזקים ושמרו קבלות על הוצאות'
                  },
                  {
                    title: 'דיווח לחברת הביטוח',
                    description: 'דווחו מיידית לסוכן הביטוח או למוקד התביעות'
                  },
                  {
                    title: 'הערכת שמאי',
                    description: 'המתינו להגעת שמאי מטעם חברת הביטוח'
                  },
                  {
                    title: 'איסוף מסמכים',
                    description: 'הכינו את כל המסמכים הנדרשים כולל דוח איתור הנזילה'
                  }
                ].map((step, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="bg-blue-100 text-blue-800 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold">{step.title}</h4>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">מסמכים נדרשים</h3>
                <ul className="space-y-3">
                  {[
                    'טופס תביעה מלא',
                    'תמונות של הנזק',
                    'דוח איתור נזילה מקצועי',
                    'הצעות מחיר לתיקון',
                    'קבלות על הוצאות',
                    'דוח שמאי (אם נדרש)'
                  ].map((doc, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                      </svg>
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">טיפים חשובים</h3>
                <ul className="space-y-3">
                  {[
                    'פעלו במהירות - יש מגבלת זמן להגשת תביעה',
                    'שמרו על כל המסמכים והקבלות',
                    'תעדו כל שיחה עם חברת הביטוח',
                    'התייעצו עם מומחה במקרה הצורך'
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-500 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">
            זקוקים לאיתור נזילות מקצועי?
          </h2>
          <p className="text-xl mb-8">
            צוות המומחים שלנו זמין 24/7 לכל קריאה. התקשרו עכשיו וקבלו שירות מקצועי ומהיר!
          </p>
          <motion.a
            href={`tel:${phone.tel}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-50 transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            התקשרו עכשיו - {phone.display}
          </motion.a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
