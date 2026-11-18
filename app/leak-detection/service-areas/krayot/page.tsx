"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { leakDetectionCitySeo } from '@/lib/metadata/leakDetectionCities';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import { FaqJsonLd } from '@/app/components/JsonLd';

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                q: "כמה זמן לוקח להגיע לקריות במקרה של נזילה?",
                a: "אנחנו מתחייבים להגעה בחצי שעה-שעה לכל מקום בקריות - קרית ביאליק, מוצקין, ים ואתא. הצוות שלנו זמין 24/7 לקריאות חירום."
              },
              {
                q: "האם אתם מכסים את כל השכונות בקריות?",
                a: "כן, אנחנו מספקים שירות בכל השכונות בקריות כולל אפק, גבעת הרקפות, צור שלום, בן גוריון, כורדני, נווה גנים, סביוני ים, אלמוגים, ימית, בית אליעזר, גבעת רם ונווה אברהם."
              },
              {
                q: "איך מזהים נזילה בדירה בקריות?",
                a: "סימנים נפוצים לנזילות בדירות בקריות כוללים: כתמי רטיבות בקירות או בתקרה, עובש, ריח של רטיבות, חשבון מים גבוה במיוחד, ירידה בלחץ המים, רעשים חריגים בצנרת."
              },
              {
                q: "האם המחירים שלכם אחידים בכל הקריות?",
                a: "כן, אנחנו מציעים מחירון אחיד ושקוף לכל הקריות. המחיר נקבע לפי סוג הנזילה והעבודה הנדרשת, לא לפי המיקום בקריות."
              }
            ];

export default function KrayotLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בקריות והסביבה. מומחים באיתור נזילות בקרית ביאליק, מוצקין, ים ואתא באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בקריות עם מצלמה תרמית וציוד מתקדם',
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד מתקדם לאיתור נזילות',
      'צוות מקצועי ומיומן',
      'שירות 24/7',
      'הגעה מהירה בחצי שעה-שעה'
    ],
    benefits: [
      'איתור מדויק של נזילות',
      'מניעת נזקי רטיבות',
      'חיסכון בעלויות תיקון',
      'שירות מקצועי ואמין',
      'אחריות על העבודה'
    ],
    images: [
      {
        url: '/images/krayot-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בקריות'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'krayot',
    name: 'קריות',
    nameInEnglish: 'Krayot',
    region: 'חיפה',
    description: 'הקריות הן אגד ערים במטרופולין חיפה, הכולל את קרית ביאליק, קרית מוצקין, קרית ים וקרית אתא. האזור מאופיין בבנייה עירונית מגוונת ותשתיות מודרניות.',
    coordinates: {
      latitude: 32.8275,
      longitude: 35.0729
    }
  };

  const seoData = {
    title: leakDetectionCitySeo.krayot.title,
    description: leakDetectionCitySeo.krayot.description,
    keywords: [
      'איתור נזילות בקריות',
      'איתור נזילה בקריות',
      'איתור נזילות בקרית ביאליק',
      'איתור נזילות בקרית מוצקין',
      'איתור נזילות בקרית ים',
      'איתור נזילות בקרית אתא',
      'מאתר נזילות בקריות',
      'חברה לאיתור נזילות בקריות',
      'בדיקת נזילות בקריות'
    ],
    openGraph: {
      title: leakDetectionCitySeo.krayot.title,
      description: leakDetectionCitySeo.krayot.description,
      url: 'https://ashaf-d.com/leak-detection/service-areas/krayot',
      images: [
        {
          url: '/images/krayot-leak-detection.jpg',
          alt: 'איתור נזילות בקריות'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/krayot'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בקריות',
    subtitle: 'המומחים לאיתור נזילה בקריות',
    description: 'מתחמי דיור גדולים בקריות: קריית ביאליק, קריית מוצקין, קריית ים, קריית אתא. נזילות בצנרת משותפת ובצנרת פרטית — מאתרים בדיוק מלא ללא הרס. לא מאתרים — לא משלמים.'
  };

  // הוספת הגדרות אנימציה
  const fadeInUp = {
    initial: { opacity: 1, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerChildren = {
    initial: { opacity: 1 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.2 }
  };

  const itemFadeIn = {
    initial: { opacity: 1, x: -20 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בקריות',
    subtitle: 'שירות מקצועי בכל הקריות 24/7',
    description: 'שירות מקצועי לאיתור נזילות בקריות עם מצלמה תרמית וציוד מתקדם. צוות מומחים עם ניסיון רב באיתור נזילות בקרית ביאליק, מוצקין, ים ואתא. הגעה מהירה בחצי שעה-שעה, מחירים הוגנים ושירות 24/7.',
    mainImage: {
      src: '/images/krayot-leak-detection.jpg',
      alt: 'איתור נזילות בקריות - שירות מקצועי עם מצלמה תרמית',
    },
    breadcrumbs: [
      {
        label: 'דף הבית',
        href: '/',
      },
      {
        label: 'איתור נזילות',
        href: '/leak-detection',
      },
      {
        label: 'אזורי שירות',
        href: '/leak-detection/service-areas',
      },
      {
        label: 'קריות',
        href: '/leak-detection/service-areas/krayot',
      },
    ],
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בקריות',
    subtitle: 'שירות מקצועי ואמין',
    description: 'צוות המומחים שלנו מספק שירות איתור נזילות מקצועי בכל רחבי הקריות. אנו משתמשים בטכנולוגיה המתקדמת ביותר כולל מצלמה תרמית FLIR וציוד מתקדם נוסף לאיתור מדויק של נזילות.',
    image: {
      src: '/images/krayot-expert.jpg',
      alt: 'מומחה לאיתור נזילות בקריות'
    },
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד אקוסטי לגילוי נזילות',
      'צוות מקצועי עם ניסיון רב',
      'שירות 24/7 בכל אזור הקריות'
    ],
    benefits: [
      'איתור מדויק של נזילות ללא הרס',
      'חיסכון בזמן ובעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין'
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: 'live-statistics',
      label: 'סטטיסטיקות ונתונים',
      href: '#live-statistics'
    },
    {
      id: 'prevention-guide',
      label: 'מדריך מניעה',
      href: '#prevention-guide'
    },
    {
      id: 'resource-center',
      label: 'מרכז משאבים',
      href: '#resource-center'
    },
    {
      id: 'emergency-service',
      label: 'שירות חירום',
      href: '#emergency-service'
    },
    {
      id: 'technology-comparison',
      label: 'השוואת טכנולוגיות',
      href: '#technology-comparison'
    },
    {
      id: 'service-areas',
      label: 'אזורי שירות',
      href: '#service-areas'
    },
    {
      id: 'technology',
      label: 'טכנולוגיה מתקדמת',
      href: '#technology'
    },
    {
      id: 'success-stories',
      label: 'סיפורי הצלחה',
      href: '#success-stories'
    },
    {
      id: 'faq',
      label: 'שאלות נפוצות',
      href: '#faq'
    }
  ];

  // Custom Content for Krayot
  const customContent = (
    <>
      {/* אודות השירות - עם תוכן ממוקד יותר לקריות */}
      <section id="about" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איתור נזילות מקצועי בקריות
          </h2>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              אנו מתמחים באיתור נזילות מקצועי בכל רחבי הקריות, כולל קרית ביאליק, קרית מוצקין, קרית ים וקרית אתא. 
              הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה המתקדמת לאיתור נזילות, כולל מצלמה תרמית FLIR וציוד מתקדם נוסף.
              אנו מספקים שירות מהיר ומקצועי 24/7 לכל סוגי הנזילות: נזילות בקירות, נזילות מתחת לריצוף, נזילות בצנרת ועוד.
            </p>

            <div className="bg-blue-50 rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">שירות איתור נזילות בכל הקריות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקרית ביאליק - כולל אפק, גבעת הרקפות וצור שלום</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקרית מוצקין - כולל בן גוריון, כורדני ונווה גנים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקרית ים - כולל סביוני ים, אלמוגים וימית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור נזילות בקרית אתא - כולל בית אליעזר, גבעת רם ונווה אברהם</span>
                </li>
              </ul>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>הגעה מהירה בחצי שעה-שעה לכל מקום בקריות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>ציוד מתקדם לאיתור מדויק</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מחירים הוגנים ושקופים</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">השירותים שלנו בקריות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בקירות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות מתחת לריצוף</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>איתור נזילות בצנרת</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* אזורי שירות בקריות */}
      <section id="service-areas" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            אזורי שירות בקריות
          </h2>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              {
                city: 'קרית ביאליק',
                areas: ['אפק', 'גבעת הרקפות', 'צור שלום'],
                icon: '🏘️'
              },
              {
                city: 'קרית מוצקין',
                areas: ['בן גוריון', 'כורדני', 'נווה גנים'],
                icon: '🏡'
              },
              {
                city: 'קרית ים',
                areas: ['סביוני ים', 'אלמוגים', 'ימית'],
                icon: '🌊'
              },
              {
                city: 'קרית אתא',
                areas: ['בית אליעזר', 'גבעת רם', 'נווה אברהם'],
                icon: '🏘️'
              }
            ].map((city, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="text-2xl mb-3">{city.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{city.city}</h3>
                <ul className="space-y-2">
                  {city.areas.map((area, idx) => (
                    <li key={idx} className="text-gray-600">{area}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* איתור נזילות בכל אחת מהקריות — תוכן מקומי */}
      <section id="krayot-by-city" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            איתור נזילות בכל אחת מהקריות
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            הקריות הן לא עיר אחת, וגם הנזילות בהן לא נראות אותו דבר. גיל הבניין, הקרבה לים וסוג הצנרת
            קובעים איפה כדאי לחפש קודם. העסק שלנו נמצא בקריית אתא, כך שכל הקריות נמצאות במרחק נסיעה קצר מאיתנו.
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בקריית ביאליק</h3>
              <p className="text-gray-700 leading-relaxed">
                בקריית ביאליק יש לצד הבנייה הוותיקה גם שכונות חדשות יותר, כמו אפק וגבעת הרקפות. בבניינים
                הוותיקים נפוצה צנרת מים ממתכת מגולוונת, שמתאכלת מבפנים ויוצרת{' '}
                <Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילות סמויות בתוך הקירות</Link>. בדירות
                החדשות יותר הנזילה נמצאת לרוב בחיבורים{' '}
                <Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> או ב
                <Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בקריית מוצקין</h3>
              <p className="text-gray-700 leading-relaxed">
                רוב הדירות בקריית מוצקין נמצאות בבנייני מגורים, ולכן הרבה מהקריאות מתחילות בכתם רטיבות בתקרה
                של השכן מלמטה. במקרה כזה צריך לברר אם המקור בדירה שמעל, בצנרת המשותפת של הבניין או באיטום,
                ולפעמים גם לתעד את הממצא{' '}
                <Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי לחברת הביטוח</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בקריית ים</h3>
              <p className="text-gray-700 leading-relaxed">
                בקריית ים, האוויר הלח והמלוח מהים מאיץ חלודה בצנרת חשופה, וסערות החורף מכות ישירות בקירות
                החיצוניים. לכן לצד נזילות בצנרת, חלק גדול מהבעיות כאן הן{' '}
                <Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> ו
                <Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשלי איטום</Link> בקירות ובגגות.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בקריית חיים</h3>
              <p className="text-gray-700 leading-relaxed">
                קריית חיים היא מהשכונות הוותיקות באזור, עם בתים פרטיים ובניינים נמוכים לצד בנייה חדשה. בבתים
                ישנים צנרת המים עוברת לעיתים קרובות מתחת לרצפה או{' '}
                <Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בחצר</Link>, ונזילה בקו הראשי יכולה להימשך חודשים
                עד שמשהו נראה לעין. הסימן הראשון הוא בדרך כלל קפיצה בחשבון המים.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בקריית אתא</h3>
              <p className="text-gray-700 leading-relaxed">
                העסק שלנו נמצא בקריית אתא, ברחוב זבולון 8. לפרטים על השירות בעיר:{' '}
                <Link href="/leak-detection/service-areas/kiryat-ata" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילות בקריית אתא</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* טכנולוגיה מתקדמת */}
      <section id="technology" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            הטכנולוגיה המתקדמת שלנו
          </h2>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                מצלמה תרמית FLIR
              </h3>
              <p className="text-gray-600 mb-4">
                המצלמה התרמית המתקדמת ביותר בשוק, מאפשרת לנו לאתר נזילות ללא הרס וברמת דיוק גבוהה במיוחד.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דיוק של 0.05°C</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור ללא הרס</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>תיעוד מצולם מלא</span>
                </li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                ציוד מתקדם נוסף
              </h3>
              <p className="text-gray-600 mb-4">
                מגוון רחב של ציוד מתקדם לאיתור נזילות בכל מצב ובכל תנאי שטח.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מערכת גז חנקן</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מכשיר אקוסטי מתקדם</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מצלמת צנרת HD</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* סיפורי הצלחה */}
      <section id="success-stories" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            סיפורי הצלחה מהקריות
          </h2>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'איתור נזילה בקרית ביאליק',
                description: 'איתרנו נזילה מורכבת בקיר ללא שום הרס, חסכנו ללקוח אלפי שקלים',
                image: '/images/success1.jpg'
              },
              {
                title: 'טיפול מהיר בקרית מוצקין',
                description: 'הגענו תוך 20 דקות ופתרנו נזילה מתחת לריצוף',
                image: '/images/success2.jpg'
              },
              {
                title: 'פרויקט בקרית ים',
                description: 'איתור מדויק של נזילה בצנרת ראשית בבניין',
                image: '/images/success3.jpg'
              }
            ].map((story, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-2">{story.title}</h3>
                  <p className="text-gray-600">{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סטטיסטיקות ונתונים חיים */}
      <motion.section 
        id="live-statistics" 
        className="mb-16"
        {...fadeInUp}
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            סטטיסטיקות ונתונים - איתור נזילות בקריות
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {[
              {
                title: 'קריאות חודשיות',
                value: '150+',
                description: 'קריאות בחודש בקריות',
                icon: '📊'
              },
              {
                title: 'זמן תגובה',
                value: '30',
                description: 'דקות בממוצע להגעה',
                icon: '⚡'
              },
              {
                title: 'אחוזי הצלחה',
                value: '98%',
                description: 'הצלחה באיתור נזילות',
                icon: '🎯'
              },
              {
                title: 'חיסכון ממוצע',
                value: '₪2,500',
                description: 'חיסכון ממוצע ללקוח',
                icon: '💰'
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-blue-50 rounded-xl p-6 text-center hover:scale-105 transition-transform"
                variants={itemFadeIn}
              >
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                <div className="text-lg font-semibold mb-2">{stat.title}</div>
                <p className="text-gray-600">{stat.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* מדריך מניעה */}
      <motion.section 
        id="prevention-guide" 
        className="mb-16"
        {...fadeInUp}
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            המדריך המקיף למניעת נזילות בקריות
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-8"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-green-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={itemFadeIn}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקות תקופתיות מומלצות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת מד מים חודשית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>סריקת צנרת כל 6 חודשים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>בדיקת איטום גג שנתית</span>
                </li>
              </ul>
            </motion.div>

            <motion.div 
              className="bg-yellow-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={itemFadeIn}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים מקדימים לנזילות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>עלייה חריגה בחשבון המים</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>כתמי רטיבות או עובש</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>ירידה בלחץ המים</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* מרכז משאבים */}
      <motion.section 
        id="resource-center" 
        className="mb-16"
        {...fadeInUp}
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            מרכז משאבים - כל המידע במקום אחד
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מדריכים להורדה</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                  <span>מדריך לבדיקת נזילות ביתית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                  <span>צ'קליסט תחזוקה שנתית</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                  <span>טופס דיווח על נזילה</span>
                </li>
              </ul>
            </div>

            <div className="bg-indigo-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מידע על אחריות</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>תעודת אחריות לעבודה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>תנאי שירות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>ביטוח מקצועי</span>
                </li>
              </ul>
            </div>

            <div className="bg-pink-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">טפסים שימושיים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>טופס הזמנת שירות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>דוח בדיקת נזילות</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>טופס תביעת ביטוח</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* שירות חירום 24/7 */}
      <motion.section 
        id="emergency-service" 
        className="mb-16"
        {...fadeInUp}
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            שירות חירום 24/7 בקריות
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-8"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <motion.div 
              className="bg-red-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={itemFadeIn}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">זמני הגעה מובטחים</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 rounded-full p-3">
                    <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold">קרית ביאליק ומוצקין</div>
                    <div className="text-gray-600">הגעה תוך 20 דקות</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-red-100 rounded-full p-3">
                    <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold">קרית ים ואתא</div>
                    <div className="text-gray-600">הגעה בחצי שעה-שעה</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="bg-orange-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              variants={itemFadeIn}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">מקרי חירום נפוצים</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>פיצוץ צינור ראשי</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>הצפה בדירה</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>נזילה מהשכן</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* השוואת טכנולוגיות */}
      <motion.section 
        id="technology-comparison" 
        className="mb-16"
        {...fadeInUp}
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            השוואת טכנולוגיות לאיתור נזילות
          </motion.h2>
          
          <motion.div 
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-6"
            variants={staggerChildren}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמה תרמית</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>איתור ללא הרס</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>דיוק מרבי</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>עלות גבוהה</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">גז חנקן</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>יעיל לצנרת</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מחיר סביר</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>לא מתאים לכל סוגי הנזילות</span>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מכשור אקוסטי</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>מחיר נמוך</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>קל לשימוש</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>דיוק נמוך יחסית</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section 
        id="faq" 
        className="mb-16"
        {...fadeInUp}
      >
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            שאלות נפוצות - איתור נזילות בקריות
          </motion.h2>
          
          <div className="space-y-4">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  );

  return (
    <LeakDetectionLayout
      seoData={seoData}
      useServerMetadata
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'יוסי ביטון', rating: 5, text: 'שירות מעולה בקריות! איתרו נזילה בקרית ביאליק תוך 45 דקות ללא הרס.', location: 'קריית ביאליק' },
        { name: 'שרה מוזס', rating: 5, text: 'מקצועיים ואדיבים. הגיעו מהר לקרית מוצקין ופתרו הכל.', location: 'קריית מוצקין' },
        { name: 'עודד לביא', rating: 5, text: 'עבודה מדויקת בקרית אתא. ממליץ לכל תושבי הקריות!', location: 'קריית אתא' },
      ]}
    >
      {customContent}
      {/* מאמרים מקצועיים */}
      <section className="my-10 rounded-xl bg-blue-50 border border-blue-100 p-6" dir="rtl">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">מדריכים מקצועיים לאיתור נזילות</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href="/blog/leak-detection/thermal-camera-leak-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות במצלמה תרמית: המדריך המלא</h3>
            <p className="mt-2 text-sm text-gray-600">המדריך המלא לאיתור נזילות ללא הרס באמצעות מצלמה תרמית — יתרונות, עלויות ומתי זה משתלם.</p>
          </a>
          <a
            href="/blog/leak-detection/water-pipe-detection"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור צנרת מים: טכנולוגיות ושיטות מתקדמות</h3>
            <p className="mt-2 text-sm text-gray-600">טכנולוגיות ושיטות מקצועיות לאיתור נזילות בצנרת המים.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
