"use client";

import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { leakDetectionCitySeo } from '@/lib/metadata/leakDetectionCities';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import Link from 'next/link';
import { FaqJsonLd } from '@/app/components/JsonLd';

// קומפוננטת עטיפה לאנימציות
const AnimatedSection = ({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 1, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 1, y: 50 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// אנימציה לכרטיסיות
const AnimatedCard = ({ children, index = 0 }: { children: ReactNode; index?: number }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 1, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {children}
    </motion.div>
  );
};

// אנימציה לרשימות
const AnimatedListItem = ({ children, index = 0 }: { children: ReactNode; index?: number }) => {
  return (
    <motion.li
      initial={{ opacity: 1, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      {children}
    </motion.li>
  );
};

// עדכון סגנון לכל הכותרות בדף
const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center mx-auto max-w-4xl md:max-w-3xl";

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בחיפה באמצעות מצלמה תרמית וציוד מתקדם. צוות מומחים עם ניסיון עשיר מאז 2018 באיתור נזילות בחיפה, הגעה מהירה 24/7 ומחירים הוגנים.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בחיפה עם מצלמה תרמית וציוד מתקדם',
  features: [
    'מצלמה תרמית מתקדמת',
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
      url: '/images/leak-detection-haifa.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בחיפה'
    },
    {
      url: '/images/leak-detection-expert-haifa.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בחיפה'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'haifa',
  name: 'חיפה',
  nameInEnglish: 'Haifa',
  region: 'צפון',
  description: 'חיפה היא העיר השלישית בגודלה בישראל והעיר הגדולה ביותר בצפון המדינה. העיר שוכנת לחופי הים התיכון ועל מורדות הר הכרמל.',
  coordinates: {
    latitude: 32.7940,
    longitude: 34.9896
  }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              { q: "באילו אזורים בחיפה אתם עובדים?", a: "בכל העיר: העיר התחתית, הדר, הכרמל, נווה שאנן, רמות רמז, בת גלים, קריית אליעזר וקריית חיים. העסק שלנו נמצא בקריית אתא, כך שחיפה היא אזור השירות הקרוב אלינו." },
              { q: "נזילה מהדירה שמעליי בבניין ותיק בהדר. איך קובעים מאיפה היא מגיעה?", a: "בודקים את חדר הרחצה והצנרת של הדירה העליונה, את הצנרת המשותפת ואת האיטום. מצלמה תרמית ובדיקת לחץ מצביעות על המקור, ואת הממצא מתעדים בדוח שאפשר להציג לשכנים, לוועד הבית או לחברת הביטוח." },
              { q: "בבית על מדרון בכרמל הקיר התחתון רטוב בחורף. זו נזילה?", a: "לא תמיד. בבית שצמוד להר מי הגשם זורמים אל הקיר התחתון, ולעיתים קרובות מדובר בכשל איטום או בחדירת מי גשמים. אם הרטיבות נשארת גם בקיץ, זה סימן לבדוק את הצנרת." },
              { q: "בדירה בבת גלים יש כתמים ליד החלונות. זה מהצנרת?", a: "בשכונות שצמודות לים חלק גדול מהרטיבות מגיע מבחוץ: סערות שמכות בחזית ואיטום חלונות שהתיישן. מדידת לחות ומצלמה תרמית מבחינות בין חדירת מים מבחוץ לבין נזילה בצנרת." }
            ];

export default function LeakDetectionHaifaPage() {
  const seoData = {
    title: leakDetectionCitySeo.haifa.title,
    description: leakDetectionCitySeo.haifa.description,
    keywords: ['איתור נזילות בחיפה', 'איתור נזילה בחיפה', 'איתור נזילות מים בחיפה', 'מאתר נזילות בחיפה', 'בדיקת נזילות בחיפה', 'איתור נזילות בקירות בחיפה', 'איתור נזילות מתחת לריצוף בחיפה', 'חברה לאיתור נזילות בחיפה'],
    openGraph: {
      title: leakDetectionCitySeo.haifa.title,
      description: leakDetectionCitySeo.haifa.description,
      url: 'https://ashaf-d.com/leak-detection/service-areas/haifa',
      images: [
        {
          url: '/images/leak-detection-haifa.jpg',
          alt: 'איתור נזילות בחיפה'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/haifa'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בחיפה',
    subtitle: 'המומחים לאיתור נזילה בחיפה',
    description: 'בניינים ותיקים בהדר, לחות מהים בבת גלים, קירות ישנים בנווה שאנן — חיפה מלאה בנזילות סמויות. מאתרים עם מצלמה תרמית מתקדמת ללא פגיעה בקיר. ניסיון עשיר מאז 2018, ערבות מלאה: לא מאתרים — לא משלמים.'
  };

  const heroData = {
    title: 'איתור נזילות בחיפה',
    subtitle: 'המומחים לאיתור נזילה בחיפה',
    description: 'שירות מקצועי לאיתור נזילות בחיפה באמצעות מצלמה תרמית וציוד מתקדם. צוות מומחים עם ניסיון עשיר מאז 2018 באיתור נזילות בחיפה, הגעה מהירה 24/7 ומחירים הוגנים.',
    mainImage: {
      src: '/images/leak-detection-haifa-hero.jpg',
      alt: 'איתור נזילות בחיפה - אשף האינסטלציה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'איתור נזילות בחיפה', href: '/leak-detection/service-areas/haifa' }
    ]
  };

  const expertData = {
    title: 'המומחים לאיתור נזילות בחיפה',
    subtitle: 'שירות מקצועי ואמין בחיפה',
    description: 'צוות המומחים שלנו בחיפה מצויד בטכנולוגיה המתקדמת ביותר לאיתור נזילות מים. אנו מתמחים באיתור נזילות בקירות, מתחת לריצוף ובצנרת בכל רחבי חיפה.',
    image: {
      src: '/images/leak-detection-expert-haifa.jpg',
      alt: 'מומחה לאיתור נזילות בחיפה'
    },
    features: [
      'מצלמה תרמית מתקדמת לאיתור מדויק',
      'צוות מקצועי עם ניסיון רב בחיפה'
    ],
    benefits: [
      'זיהוי מדויק של נזילות',
      'חיסכון בזמן ובעלויות',
      'מניעת נזקים עתידיים',
      'פתרון מקצועי ואמין'
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: 'about',
      label: 'אודות השירות',
      href: '#about'
    },
    {
      id: 'common-issues',
      label: 'בעיות נפוצות',
      href: '#common-issues'
    },
    {
      id: 'emergency',
      label: 'שירות חירום',
      href: '#emergency'
    },
    {
      id: 'guide',
      label: 'מדריך לזיהוי נזילות',
      href: '#guide'
    },
    {
      id: 'technology',
      label: 'טכנולוגיות מתקדמות',
      href: '#technology-comparison'
    },
    {
      id: 'pricing',
      label: 'מחירון',
      href: '#pricing'
    },
    {
      id: 'maintenance',
      label: 'מדריך תחזוקה',
      href: '#maintenance'
    },
    {
      id: 'shared-buildings',
      label: 'בתים משותפים',
      href: '#shared-buildings'
    },
    {
      id: 'business',
      label: 'שירותים לעסקים',
      href: '#business-services'
    },
    {
      id: 'green',
      label: 'חיסכון במים',
      href: '#green-guide'
    }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      useServerMetadata
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'דני כהן', rating: 5, text: 'הגיעו תוך 20 דקות, איתרו את הנזילה במהירות ובמקצועיות. ממליץ בחום!', location: 'כרמל צרפתי, חיפה' },
        { name: 'מירי לוי', rating: 5, text: 'שירות מעולה, מקצועי ואדיב. פתרו לי בעיה שהייתה לי כבר חודשים.', location: 'קריית חיים' },
        { name: 'יוסי אברהם', rating: 5, text: 'המחיר היה הוגן והעבודה הייתה מקצועית. מומלץ ביותר!', location: 'נווה שאנן, חיפה' },
      ]}
    >
      {/* Main Content Sections */}
      <div className="space-y-16">
        {/* About Section */}
        <section id="about" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>
              איתור נזילות מקצועי בחיפה
            </h2>
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                אנו מספקים שירות מקצועי לאיתור נזילות בחיפה, עם דגש על שימוש בטכנולוגיה מתקדמת ומומחיות מקצועית. 
                הצוות שלנו מצויד במיטב הכלים והציוד המתקדם ביותר, כולל מצלמה תרמית FLIR לאיתור מדויק של נזילות סמויות בחיפה.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                אנו מכסים את כל שכונות חיפה, כולל: הדר, כרמל, נווה שאנן, רמת הנשיא, דניה, רוממה, קריית אליעזר ועוד.
                הניסיון הרב שצברנו בחיפה מאפשר לנו להכיר היטב את מאפייני הבנייה המקומיים ולספק פתרונות מותאמים במיוחד.
              </p>
            </div>

            {/* Service Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {[
                {
                  icon: "🏃‍♂️",
                  title: "הגעה מהירה בחיפה",
                  description: "זמן הגעה של עד 30 דקות לכל מקום בחיפה"
                },
                {
                  icon: "🔍",
                  title: "איתור מדויק",
                  description: "שימוש במצלמה תרמית מתקדמת לאיתור נזילות ללא הרס"
                },
                {
                  icon: "💰",
                  title: "מחיר הוגן",
                  description: "תעריפים שקופים וללא הפתעות, כולל אחריות מלאה"
                }
              ].map((feature, index) => (
                <div key={index} className="bg-blue-50 rounded-xl p-6">
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local Areas Section */}
        <section id="areas" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>
              שכונות בהן אנו מספקים שירות בחיפה
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  area: "מרכז חיפה",
                  neighborhoods: ["הדר הכרמל", "מרכז הכרמל", "נווה שאנן", "רמת הנשיא", "כרמל צרפתי"]
                },
                {
                  area: "מערב חיפה",
                  neighborhoods: ["בת גלים", "קריית אליעזר", "נווה דוד", "שער העלייה", "עין הים"]
                },
                {
                  area: "מזרח חיפה",
                  neighborhoods: ["רמות רמז", "רוממה", "נווה יוסף", "רמת אלון", "דניה"]
                }
              ].map((region, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{region.area}</h3>
                  <ul className="space-y-2">
                    {region.neighborhoods.map((neighborhood, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {neighborhood}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* איתור נזילות לפי אזורי חיפה — תוכן מקומי */}
        <section id="haifa-by-area" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              איתור נזילות לפי אזורי חיפה
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              חיפה בנויה על הר, מהעיר התחתית ועד רכס הכרמל, ובכל אזור הבנייה שונה: בתי אבן ותיקים, שיכונים
              מהעשורים הראשונים של המדינה, מגדלים חדשים ובתים על מדרון. לכן גם הנזילות שונות, וכדאי לדעת
              איפה מתחילים לחפש.
            </p>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בהדר ובעיר התחתית</h3>
                <p className="text-gray-700 leading-relaxed">
                  בהדר הכרמל ובעיר התחתית רבים מהבניינים ותיקים מאוד, עם קירות אבן עבים וצנרת מתכת ישנה
                  שעוברת בתוך הקירות. צנרת כזו מתאכלת מבפנים, והנזילה יכולה להתפשט בקיר עבה הרחק מהמקום שבו
                  רואים את הכתם. שם מצלמה תרמית חוסכת שבירות מיותרות. בבניינים האלה גם קווי הביוב ותיקים, ולפעמים
                  צריך{' '}
                  <Link href="/leak-detection/sewer-inspection" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">צילום קווי ביוב</Link> כדי למצוא את המקור.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בכרמל</h3>
                <p className="text-gray-700 leading-relaxed">
                  במרכז הכרמל, באחוזה, בדניה ובכרמל הצרפתי יש לצד בנייני מגורים ומגדלים גם בתים צמודי קרקע
                  שבנויים על מדרון. בבית על מדרון, מי הגשם זורמים אל הקיר שצמוד להר, ולכן נפוצה כאן{' '}
                  <Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> לקומות התחתונות ו
                  <Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשלי איטום</Link>. בבתים עם חצר, הנזילה
                  יכולה להיות גם{' '}
                  <Link href="/leak-detection/yard-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בקו המים שעובר בחצר</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בנווה שאנן וברמות רמז</h3>
                <p className="text-gray-700 leading-relaxed">
                  בנווה שאנן ובשכונות המזרחיות של העיר יש הרבה בנייני מגורים ותיקים. נזילה מחדר הרחצה או
                  מהצנרת{' '}
                  <Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> מגיעה לא פעם לתקרה של השכן
                  מלמטה, וצריך לקבוע אם המקור בדירה, בצנרת המשותפת או באיטום. כשיש מחלוקת בין שכנים או מול
                  חברת הביטוח, מתעדים את הממצא{' '}
                  <Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בבת גלים ובקריית אליעזר</h3>
                <p className="text-gray-700 leading-relaxed">
                  בשכונות שצמודות לים, האוויר הלח והמלוח מאיץ חלודה בצנרת חשופה ובמעקות, וסערות החורף מכות
                  ישירות בחזיתות. לכן לצד נזילות בצנרת, חלק גדול מהבעיות כאן הן רטיבות בקירות החיצוניים
                  ובגגות.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">איתור נזילות בקריית חיים ובקריות</h3>
                <p className="text-gray-700 leading-relaxed">
                  קריית חיים שייכת לחיפה, אבל מבחינת הבנייה היא דומה לקריות הסמוכות. העסק שלנו נמצא בקריית
                  אתא, כך שכל האזור קרוב אלינו. פירוט לפי כל קריה:{' '}
                  <Link href="/leak-detection/service-areas/krayot" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">איתור נזילות בקריות</Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

      {/* שאלות נפוצות מקומיות */}
      <section id="faq" className="my-10 scroll-mt-32" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">שאלות נפוצות - איתור נזילות בחיפה</h2>
          <div className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((f) => (
              <div key={f.q} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{f.q}</h3>
                <p className="text-gray-700 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Common Issues Section */}
        <section className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>
              בעיות נפוצות באיתור נזילות בחיפה
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "נזילות בבניינים ותיקים",
                  description: "בעיות נפוצות בבניינים ותיקים בשכונות כמו הדר והכרמל",
                  issues: [
                    "צנרת ישנה ומתפוררת",
                    "בעיות איטום בגגות",
                    "נזילות בקירות משותפים",
                    "בעיות בצנרת הביוב"
                  ]
                },
                {
                  title: "אתגרי מזג האוויר",
                  description: "התמודדות עם נזילות הקשורות למזג האוויר הייחודי של חיפה",
                  issues: [
                    "חדירת מי גשמים",
                    "לחות גבוהה",
                    "קורוזיה בצנרת",
                    "סדקים בקירות חיצוניים"
                  ]
                }
              ].map((section, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-gray-600 mb-4">{section.description}</p>
                  <ul className="space-y-3">
                    {section.issues.map((issue, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local Testimonials */}
        <section className="scroll-mt-32">
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>
              לקוחות ממליצים מחיפה והקריות
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "דני כהן",
                  location: "כרמל צרפתי, חיפה",
                  rating: 5,
                  text: "הגיעו תוך 20 דקות, איתרו את הנזילה במהירות ובמקצועיות. ממליץ בחום!"
                },
                {
                  name: "מירי לוי",
                  location: "קריית חיים",
                  rating: 5,
                  text: "שירות מעולה, מקצועי ואדיב. פתרו לי בעיה שהייתה לי כבר חודשים."
                },
                {
                  name: "יוסי אברהם",
                  location: "נווה שאנן, חיפה",
                  rating: 5,
                  text: "המחיר היה הוגן והעבודה הייתה מקצועית. מומלץ ביותר!"
                }
              ].map((testimonial, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-2 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                  <div className="text-sm">
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Services Section */}
        <section className="scroll-mt-32">
          <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className={sectionHeaderClasses}>
                  שירות חירום 24/7 בחיפה והקריות
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  נזילת מים יכולה להתרחש בכל שעה. אנחנו זמינים 24/7 לכל קריאת חירום באזור חיפה והקריות.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">זמן הגעה מהיר</h3>
                      <p className="text-gray-600">הגעה בחצי שעה-שעה לכל מקום בחיפה והקריות</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">זמינות מלאה</h3>
                      <p className="text-gray-600">שירות 24/7 כולל שבתות וחגים</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <a
                    href="tel:+972524516082"
                    className="inline-flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    חייגו עכשיו - 052-4516082
                  </a>
                </div>
              </div>
              <div className="flex-1">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">מקרי חירום נפוצים</h3>
                  <ul className="space-y-3">
                    {[
                      "פיצוץ בצינור ראשי",
                      "הצפה בדירה",
                      "נזילה מהתקרה",
                      "פיצוץ בדוד שמש",
                      "נזילה בצנרת הביוב"
                    ].map((emergency, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        {emergency}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* מדריך לזיהוי נזילות בחיפה */}
        <AnimatedSection>
          <section id="guide" className="scroll-mt-32">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <motion.h2 
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={sectionHeaderClasses}
              >
                המדריך המקיף לזיהוי נזילות בבתים בחיפה
              </motion.h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">סימנים מחשידים לנזילה</h3>
                    <ul className="space-y-3">
                      {[
                        "כתמי רטיבות על הקירות או התקרה",
                        "עובש או פטריות",
                        "התקלפות צבע או טפט",
                        "רצפות רטובות או מתנפחות",
                        "ריח של עובש או טחב"
                      ].map((sign, index) => (
                        <AnimatedListItem key={index} index={index}>
                          <div className="flex items-center gap-2 text-gray-700">
                            <motion.svg 
                              className="w-5 h-5 text-blue-500"
                              initial={{ scale: 1 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: index * 0.1 }}
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </motion.svg>
                            {sign}
                          </div>
                        </AnimatedListItem>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">בדיקות שתוכלו לבצע בעצמכם</h3>
                    <ul className="space-y-3">
                      {[
                        "בדיקת מד המים כשאין צריכה",
                        "בדיקת לחץ המים בברזים",
                        "חיפוש כתמי רטיבות מאחורי רהיטים",
                        "בדיקת תקינות האיטום במקלחת"
                      ].map((test, index) => (
                        <AnimatedListItem key={index} index={index}>
                          <div className="flex items-center gap-2 text-gray-700">
                            <motion.svg 
                              className="w-5 h-5 text-green-500"
                              whileHover={{ scale: 1.2, rotate: 360 }}
                              transition={{ duration: 0.3 }}
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </motion.svg>
                            {test}
                          </div>
                        </AnimatedListItem>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: "בדיקה תקופתית",
                        text: "מומלץ לבצע בדיקה יסודית של הבית אחת לחודש"
                      },
                      {
                        title: "תיעוד",
                        text: "צלמו כתמי רטיבות ועקבו אחר התפשטותם"
                      },
                      {
                        title: "פעולה מהירה",
                        text: "ככל שמטפלים מוקדם יותר, הנזק והעלויות קטנים יותר"
                      }
                    ].map((tip, index) => (
                      <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                        <h4 className="font-bold text-gray-900 mb-2">{tip.title}</h4>
                        <p className="text-gray-600">{tip.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* השוואת טכנולוגיות */}
        <AnimatedSection>
          <section id="technology-comparison" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-8">
              <motion.h2 
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={sectionHeaderClasses}
              >
                טכנולוגיות מתקדמות לאיתור נזילות
              </motion.h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "מצלמה תרמית",
                    icon: "🎯",
                    description: "מאתרת נזילות סמויות באמצעות זיהוי הבדלי טמפרטורה",
                    advantages: [
                      "איתור מדויק ללא הרס",
                      "זיהוי נזילות בשלב מוקדם",
                      "יעילה במיוחד בקירות וברצפות"
                    ]
                  },
                  {
                    title: "גלאי רטיבות דיגיטלי",
                    icon: "📱",
                    description: "מודד את רמת הלחות בחומרי הבנייה",
                    advantages: [
                      "מדידה מדויקת של רמת הרטיבות",
                      "קל לשימוש",
                      "תוצאות מיידיות"
                    ]
                  },
                  {
                    title: "מערכת סאונד מתקדמת",
                    icon: "🔊",
                    description: "מזהה נזילות באמצעות הקשבה לרעשי מים",
                    advantages: [
                      "יעילה לאיתור נזילות בצנרת",
                      "עובדת גם בצנרת תת-קרקעית",
                      "דיוק גבוה במיוחד"
                    ]
                  }
                ].map((tech, index) => (
                  <AnimatedCard key={index} index={index}>
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                      <motion.div 
                        className="text-4xl mb-4"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {tech.icon}
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{tech.title}</h3>
                      <p className="text-gray-600 mb-4">{tech.description}</p>
                      <h4 className="font-bold text-gray-900 mb-2">יתרונות:</h4>
                      <ul className="space-y-2">
                        {tech.advantages.map((advantage, idx) => (
                          <AnimatedListItem key={idx} index={idx}>
                            <div className="flex items-center gap-2 text-gray-700">
                              <motion.svg 
                                className="w-5 h-5 text-green-500"
                                whileHover={{ scale: 1.2, rotate: 360 }}
                                transition={{ duration: 0.3 }}
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </motion.svg>
                              {advantage}
                            </div>
                          </AnimatedListItem>
                        ))}
                      </ul>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* מחירון */}
        <AnimatedSection>
          <MidPageCTA
          title="חשדו בנזילה בחיפה?"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
          />
        </AnimatedSection>

        {/* מדריך לתחזוקה */}
        <section id="maintenance" className="scroll-mt-32">
          <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8">
            <h2 className={sectionHeaderClasses}>
              מדריך לתחזוקת צנרת בחיפה
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות עונתיות</h3>
                <div className="space-y-4">
                  {[
                    {
                      season: "חורף",
                      tips: [
                        "בדיקת איטום גגות לפני הגשמים",
                        "ניקוי מרזבים ותעלות ניקוז",
                        "בידוד צנרת חיצונית"
                      ]
                    },
                    {
                      season: "קיץ",
                      tips: [
                        "בדיקת מערכת המיזוג וניקוז",
                        "טיפול במשאבות מים",
                        "בדיקת צנרת השקיה"
                      ]
                    }
                  ].map((season, index) => (
                    <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                      <h4 className="text-lg font-bold text-gray-900 mb-3">{season.season}</h4>
                      <ul className="space-y-2">
                        {season.tips.map((tip, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">בדיקות תקופתיות מומלצות</h3>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <ul className="space-y-4">
                    {[
                      {
                        interval: "חודשי",
                        tasks: [
                          "בדיקת קריאת מד מים",
                          "בדיקת לחץ מים בברזים",
                          "חיפוש סימני רטיבות"
                        ]
                      },
                      {
                        interval: "רבעוני",
                        tasks: [
                          "בדיקת אטימות חלונות",
                          "ניקוי פילטרים",
                          "בדיקת צנרת גלויה"
                        ]
                      },
                      {
                        interval: "שנתי",
                        tasks: [
                          "בדיקת איטום גג",
                          "שטיפת קווי ביוב",
                          "בדיקת תקינות דוד"
                        ]
                      }
                    ].map((check, index) => (
                      <div key={index}>
                        <h4 className="font-bold text-gray-900 mb-2">{check.interval}</h4>
                        <ul className="space-y-2">
                          {check.tasks.map((task, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-gray-700">
                              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* מרכז מידע לבעלי בתים משותפים */}
        <AnimatedSection>
          <section id="business" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg p-8">
              <motion.h2 
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={sectionHeaderClasses}
              >
                מרכז מידע לבעלי בתים משותפים בחיפה
              </motion.h2>
              <div className="grid md:grid-cols-2 gap-8">
                <AnimatedCard index={0}>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">זכויות וחובות</h3>
                    <motion.div 
                      className="bg-white rounded-xl p-6 shadow-md"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <ul className="space-y-4">
                        {[
                          {
                            title: "אחריות דיירים",
                            points: [
                              "תחזוקה שוטפת של הדירה",
                              "דיווח מיידי על נזילות",
                              "השתתפות בהוצאות משותפות"
                            ]
                          },
                          {
                            title: "אחריות ועד הבית",
                            points: [
                              "טיפול בתשתיות משותפות",
                              "תיאום בין דיירים",
                              "ניהול תקציב תחזוקה"
                            ]
                          }
                        ].map((section, index) => (
                          <motion.div 
                            key={index}
                            initial={{ opacity: 1, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                          >
                            <h4 className="font-bold text-gray-900 mb-2">{section.title}</h4>
                            <ul className="space-y-2">
                              {section.points.map((point, idx) => (
                                <AnimatedListItem key={idx} index={idx}>
                                  <div className="flex items-center gap-2 text-gray-700">
                                    <motion.svg 
                                      className="w-5 h-5 text-purple-500"
                                      whileHover={{ scale: 1.2, rotate: 360 }}
                                      transition={{ duration: 0.3 }}
                                      fill="none" 
                                      stroke="currentColor" 
                                      viewBox="0 0 24 24"
                                    >
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </motion.svg>
                                    {point}
                                  </div>
                                </AnimatedListItem>
                              ))}
                            </ul>
                          </motion.div>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </AnimatedCard>
                <AnimatedCard index={1}>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לוועדי בתים</h3>
                    <div className="space-y-4">
                      {[
                        {
                          title: "ניהול מונע",
                          content: "קביעת תוכנית בדיקות תקופתית לתשתיות המשותפות"
                        },
                        {
                          title: "תיעוד",
                          content: "שמירת היסטוריית תיקונים ובדיקות"
                        },
                        {
                          title: "תקשורת",
                          content: "עדכון שוטף של הדיירים בנושאי תחזוקה"
                        }
                      ].map((tip, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 1, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.2 }}
                          whileHover={{ scale: 1.03 }}
                          className="bg-white rounded-xl p-6 shadow-md"
                        >
                          <motion.h4 
                            className="font-bold text-gray-900 mb-2"
                            whileHover={{ scale: 1.05 }}
                          >
                            {tip.title}
                          </motion.h4>
                          <p className="text-gray-600">{tip.content}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </AnimatedCard>
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* שירותים לעסקים */}
        <AnimatedSection>
          <section id="business-services" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl shadow-lg p-8">
              <motion.h2 
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={sectionHeaderClasses}
              >
                פתרונות מותאמים לעסקים בחיפה
              </motion.h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    type: "מסעדות ובתי קפה",
                    icon: "🍽️",
                    services: [
                      "איתור נזילות במטבחים תעשייתיים",
                      "טיפול בצנרת ביוב מסחרית",
                      "פתרונות למערכות מים מסחריות"
                    ]
                  },
                  {
                    type: "בתי מלון",
                    icon: "🏨",
                    services: [
                      "בדיקות תקופתיות מקיפות",
                      "טיפול בנזילות בחדרי אמבטיה",
                      "מערכות איתור נזילות אוטומטיות"
                    ]
                  },
                  {
                    type: "משרדים ומסחר",
                    icon: "🏢",
                    services: [
                      "איתור נזילות בתשתיות בניין",
                      "טיפול במערכות מיזוג",
                      "פתרונות לחניונים תת-קרקעיים"
                    ]
                  }
                ].map((business, index) => (
                  <AnimatedCard key={index} index={index}>
                    <motion.div 
                      className="bg-white rounded-xl p-6 shadow-md"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <motion.div 
                        className="text-4xl mb-4"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ type: "spring", stiffness: 500 }}
                      >
                        {business.icon}
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{business.type}</h3>
                      <ul className="space-y-3">
                        {business.services.map((service, idx) => (
                          <AnimatedListItem key={idx} index={idx}>
                            <div className="flex items-center gap-2 text-gray-700">
                              <motion.svg 
                                className="w-5 h-5 text-yellow-500"
                                whileHover={{ scale: 1.2, rotate: 360 }}
                                transition={{ duration: 0.3 }}
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </motion.svg>
                              {service}
                            </div>
                          </AnimatedListItem>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* מדריך ירוק */}
        <AnimatedSection>
          <section id="green-guide" className="scroll-mt-32">
            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8">
              <motion.h2 
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={sectionHeaderClasses}
              >
                המדריך הירוק לחיסכון במים
              </motion.h2>
              <div className="grid md:grid-cols-2 gap-8">
                <AnimatedCard index={0}>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים לחיסכון במים</h3>
                    <motion.div 
                      className="bg-white rounded-xl p-6 shadow-md"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <ul className="space-y-4">
                        {[
                          {
                            title: "התקנת אביזרי חיסכון",
                            description: "חסכמים, ברזים חכמים ומכלי הדחה דו-כמותיים"
                          },
                          {
                            title: "ניטור צריכה",
                            description: "מעקב אחר צריכת המים ואיתור חריגות"
                          },
                          {
                            title: "תחזוקה מונעת",
                            description: "בדיקות תקופתיות ותיקון נזילות קטנות"
                          }
                        ].map((tip, index) => (
                          <motion.div 
                            key={index}
                            initial={{ opacity: 1, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="flex items-start gap-4"
                          >
                            <motion.div 
                              className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                              whileHover={{ scale: 1.2, rotate: 360 }}
                              transition={{ duration: 0.3 }}
                            >
                              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </motion.div>
                            <div>
                              <motion.h4 
                                className="font-bold text-gray-900 mb-1"
                                whileHover={{ scale: 1.05 }}
                              >
                                {tip.title}
                              </motion.h4>
                              <p className="text-gray-600">{tip.description}</p>
                            </div>
                          </motion.div>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </AnimatedCard>
                <AnimatedCard index={1}>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">השפעה סביבתית</h3>
                    <div className="space-y-4">
                      {[
                        {
                          title: "חיסכון במים",
                          content: "נזילה קטנה יכולה לבזבז עד 200 ליטר מים ביום"
                        },
                        {
                          title: "חיסכון באנרגיה",
                          content: "טיפול בנזילות מפחית את הצורך בשאיבת מים ומונע בזבוז אנרגיה"
                        },
                        {
                          title: "הפחתת זיהום",
                          content: "מניעת נזילות מפחיתה את העומס על מערכות הביוב העירוניות"
                        }
                      ].map((impact, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 1, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.2 }}
                          whileHover={{ scale: 1.03 }}
                          className="bg-white rounded-xl p-6 shadow-md"
                        >
                          <motion.h4 
                            className="font-bold text-gray-900 mb-2"
                            whileHover={{ scale: 1.05 }}
                          >
                            {impact.title}
                          </motion.h4>
                          <p className="text-gray-600">{impact.content}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </AnimatedCard>
              </div>
            </div>
          </section>
        </AnimatedSection>
      </div>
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
            href="/blog/leak-detection/hidden-leaks"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות נסתרות: מדריך מקיף לזיהוי וטיפול</h3>
            <p className="mt-2 text-sm text-gray-600">סימנים מחשידים, שיטות איתור מתקדמות ופתרונות לנזילות נסתרות בבית.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
