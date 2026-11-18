"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// הוספת אובייקט האנימציות
const fadeInUp = {
  initial: { opacity: 1, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const slideIn = {
  initial: { opacity: 1, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 }
};

const scaleIn = {
  initial: { opacity: 1, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6 }
};

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              { q: "אחרי לילה קר הופיע טפטוף מהתקרה. מה קרה?", a: "במעלות זה קורה בעיקר בחורף: צנרת חשופה על הגג או על קיר חיצוני קופאת ונסדקת, והנזילה מתגלה רק כשהמים מפשירים. בודקים קודם את החיבורים של דוד השמש ואת הצנרת שאינה מבודדת." },
              { q: "יש רטיבות בבית אבן ישן בתרשיחא. אפשר לבדוק בלי לשבור?", a: "כן. בקירות אבן עבים המים נודדים רחוק מהמקור, ולכן מתחילים במצלמה תרמית ובמדידת לחות כדי לאתר את המקור. רק אחר כך מחליטים אם צריך לפתוח, ואיפה." },
              {
                q: "מה העלות של איתור נזילה?",
                a: "העלות משתנה בהתאם לסוג הנזילה והמיקום. אנחנו מציעים הערכת מחיר ללא עלות."
              },
              {
                q: "האם אתם נותנים אחריות על העבודה?",
                a: "כן, אנחנו נותנים אחריות מלאה על כל עבודת איתור נזילות."
              },
              {
                q: "האם אתם עובדים גם בסופי שבוע?",
                a: "כן, אנחנו זמינים 24/7 כולל סופי שבוע וחגים לקריאות חירום."
              }
            ];

export default function MaalotLeakDetectionPage() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות במעלות תרשיחא והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות במעלות תרשיחא עם מצלמה תרמית וציוד מתקדם',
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
        url: '/images/leak-detection-maalot.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות במעלות תרשיחא'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'maalot',
    name: 'מעלות תרשיחא',
    nameInEnglish: 'Maalot-Tarshiha',
    region: 'צפון',
    description: 'מעלות-תרשיחא היא עיר בגליל המערבי, המשלבת אוכלוסייה יהודית וערבית. העיר מאופיינת בבנייה מודרנית ותשתיות מתקדמות.',
    coordinates: {
      latitude: 33.0167,
      longitude: 35.2833
    }
  };

  const seoData = {
    title: 'איתור נזילות במעלות תרשיחא | מצלמה תרמית | 24/7',
    description: 'מד מים מסתובב במעלות? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות במעלות',
      'איתור נזילות במעלות תרשיחא',
      'איתור נזילה במעלות',
      'מאתר נזילות במעלות',
      'חברה לאיתור נזילות במעלות',
      'בדיקת נזילות במעלות',
      'איתור נזילות בקירות מעלות',
      'איתור נזילות מתחת לריצוף מעלות',
      'מצלמה תרמית מעלות'
    ],
    openGraph: {
      title: 'איתור נזילות במעלות תרשיחא | מצלמה תרמית | 24/7',
      description: 'מד מים מסתובב במעלות? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/maalot',
      images: [
        {
          url: '/images/leak-detection-maalot.jpg',
          alt: 'איתור נזילות במעלות תרשיחא'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/maalot'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי במעלות תרשיחא',
    subtitle: 'המומחים לאיתור נזילה במעלות',
    description: 'בתים פרטיים ובניינים במעלות תרשיחא — שכבות סלע בצפון יוצרות נזילות תת-קרקעיות קשות לאיתור. מאתרים עם מצלמה תרמית וגלאי אקוסטי, ללא הרס. לא מאתרים — לא משלמים.'
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות במעלות תרשיחא',
    subtitle: 'שירות מקצועי 24/7 במעלות',
    description: 'שירות מקצועי לאיתור נזילות במעלות תרשיחא. צוות מומחים עם ציוד מתקדם לאיתור מדויק של נזילות בקירות, מתחת לריצוף ובצנרת. הגעה מהירה לכל מקום במעלות.',
    mainImage: {
      src: '/images/leak-detection-maalot.jpg',
      alt: 'איתור נזילות במעלות תרשיחא - אשף האינסטלציה'
    },
    breadcrumbs: [
      {
        label: 'עמוד הבית',
        href: '/'
      },
      {
        label: 'איתור נזילות',
        href: '/leak-detection'
      },
      {
        label: 'אזורי שירות',
        href: '/leak-detection/service-areas'
      },
      {
        label: 'מעלות תרשיחא',
        href: '/leak-detection/service-areas/maalot'
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות במעלות תרשיחא',
    subtitle: 'טכנולוגיה מתקדמת ושירות מקצועי',
    description: 'צוות המומחים שלנו במעלות תרשיחא מצויד במיטב הטכנולוגיה לאיתור נזילות, כולל מצלמה תרמית FLIR, ציוד אלקטרוני מתקדם ומערכות גילוי חדישות.',
    image: {
      src: '/images/leak-detection-expert-maalot.jpg',
      alt: 'צוות איתור נזילות במעלות תרשיחא'
    },
    features: [
      'מצלמה תרמית מתקדמת לאיתור מדויק',
      'צוות מקצועי עם ניסיון רב',
      'ציוד אלקטרוני חדיש',
      'שירות 24/7 בכל מעלות'
    ],
    benefits: [
      'איתור נזילות ללא הרס',
      'חיסכון בזמן ובעלויות',
      'מניעת נזקים עתידיים',
      'אחריות על העבודה'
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
      id: 'local-services',
      label: 'השירותים שלנו',
      href: '#local-services'
    },
    {
      id: 'benefits',
      label: 'למה לבחור בנו',
      href: '#benefits'
    },
    {
      id: 'areas',
      label: 'אזורי שירות',
      href: '#areas'
    },
    {
      id: 'prevention',
      label: 'מניעת נזילות',
      href: '#prevention'
    },
    {
      id: 'technology',
      label: 'טכנולוגיה',
      href: '#technology'
    },
    {
      id: 'faq',
      label: 'שאלות ותשובות',
      href: '#faq'
    },
    {
      id: 'warning-signs',
      label: 'סימני אזהרה',
      href: '#warning-signs'
    },
    {
      id: 'methods',
      label: 'שיטות איתור',
      href: '#methods'
    },
    {
      id: 'seasonal',
      label: 'מידע עונתי',
      href: '#seasonal'
    },
    {
      id: 'contact',
      label: 'צור קשר',
      href: '#contact'
    }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'אחמד חטיב', rating: 5, text: 'שירות מהיר ומקצועי במעלות. הגיעו תוך שעה ומצאו את הנזילה מיד.', location: 'מרכז מעלות' },
        { name: 'רבקה שמעון', rating: 5, text: 'ציוד מתקדם ועבודה ללא הרס. שירות מצוין במחיר הוגן.', location: 'שכונת עין יהב, מעלות' },
        { name: 'נסרין זידאן', rating: 5, text: 'מקצועיים ויסודיים. איתרו נזילה נסתרת שגרמה לעלייה בחשבון המים.', location: 'תרשיחא, מעלות' },
      ]}
    >
      {/* Main Content */}
      <div className="space-y-16">
        {/* About Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="about"
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            איתור נזילות מקצועי במעלות תרשיחא
          </h2>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 leading-relaxed">
              אנו מספקים שירות מקצועי ומקיף לאיתור נזילות בכל אזור מעלות תרשיחא והסביבה. 
              הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה המתקדמת, כולל מצלמה תרמית FLIR, 
              מכשור אלקטרוני מתקדם ומערכות גילוי חדישות, המאפשרים לנו לאתר במדויק כל נזילה, 
              גם אם היא סמויה מהעין.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              כחברה מובילה לאיתור נזילות במעלות, אנו מתמחים באיתור נזילות בבתים פרטיים, 
              בנייני מגורים ומבנים מסחריים בכל רחבי מעלות תרשיחא. השירות שלנו כולל איתור נזילות בקירות במעלות, 
              איתור נזילות מתחת לריצוף, איתור נזילות בצנרת וטיפול מקצועי בכל סוגי הנזילות.
            </p>
          </div>
        </motion.section>

        {/* Local Services Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="local-services"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השירותים שלנו במעלות תרשיחא
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp} className="space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">איתור נזילות בקירות</h3>
                <p className="text-gray-700">
                  שימוש במצלמה תרמית מתקדמת לאיתור מדויק של נזילות בקירות ללא צורך בהרס מיותר.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">איתור נזילות מתחת לריצוף</h3>
                <p className="text-gray-700">
                  איתור נזילות תת רצפתיות באמצעות ציוד מתקדם וטכנולוגיה חדישה.
                </p>
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="space-y-4">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">איתור נזילות בצנרת</h3>
                <p className="text-gray-700">
                  שימוש במצלמות וציוד מתקדם לאיתור נזילות בצנרת המים והביוב.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-3">שירות חירום 24/7</h3>
                <p className="text-gray-700">
                  זמינים 24 שעות ביממה לקריאות חירום בכל אזור מעלות תרשיחא והסביבה.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Local Benefits Section */}
        <section id="benefits" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            למה לבחור בנו לאיתור נזילות במעלות?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "מומחיות מקומית",
                description: "ניסיון רב באיתור נזילות במעלות תרשיחא והכרות מעמיקה עם מאפייני האזור",
                icon: "🏠"
              },
              {
                title: "ציוד מתקדם",
                description: "שימוש במצלמה תרמית FLIR וציוד מתקדם לאיתור מדויק",
                icon: "🔧"
              },
              {
                title: "שירות מהיר",
                description: "הגעה בחצי שעה-שעה לכל מקום במעלות תרשיחא",
                icon: "⚡"
              },
              {
                title: "מחירים הוגנים",
                description: "תמחור שקוף והוגן ללא הפתעות",
                icon: "💰"
              },
              {
                title: "אחריות מלאה",
                description: "אחריות על כל עבודה שמבוצעת",
                icon: "✅"
              },
              {
                title: "זמינות 24/7",
                description: "זמינים לקריאות חירום בכל שעה",
                icon: "🕒"
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="text-3xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Local Areas Section */}
        <section id="areas" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            אזורי שירות במעלות תרשיחא והסביבה
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">אזורים נבחרים</h3>
              <ul className="space-y-3">
                {[
                  "מעלות תרשיחא - כל השכונות",
                  "כפר ורדים",
                  "מעונה",
                  "חוסן",
                  "יחיעם",
                  "געתון",
                  "כברי"
                ].map((area, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">זמני הגעה</h3>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <ul className="space-y-3">
                  <li className="flex items-center justify-between">
                    <span>מעלות תרשיחא</span>
                    <span className="font-bold text-green-600">15-30 דקות</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>כפר ורדים</span>
                    <span className="font-bold text-green-600">20-35 דקות</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>אזורים מרוחקים</span>
                    <span className="font-bold text-blue-600">30-45 דקות</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Prevention Guide Section */}
        <section id="prevention" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            המדריך למניעת נזילות במעלות תרשיחא
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900">טיפים לתחזוקה מונעת</h3>
              <ul className="space-y-4">
                {[
                  "בדיקה חודשית של מד המים בשעות הלילה",
                  "ניקוי קבוע של מרזבים וניקוזים",
                  "בדיקת אטימות חלונות לפני עונת הגשמים",
                  "תחזוקה שוטפת של מערכת האינסטלציה",
                  "בדיקת רטיבות מתחת לכיורים ובארונות"
                ].map((tip, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות התחזוקה המונעת</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  <span>חיסכון משמעותי בעלויות תיקון</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">🏠</span>
                  <span>שמירה על ערך הנכס</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">🌿</span>
                  <span>מניעת נזקי רטיבות ועובש</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-2xl">⚡</span>
                  <span>זיהוי בעיות בשלב מוקדם</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Technology Guide Section */}
        <motion.section
          id="technology"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            הטכנולוגיות המתקדמות שלנו לאיתור נזילות
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "מצלמה תרמית FLIR",
                description: "מאפשרת לראות נזילות מוסתרות בקירות ומתחת לריצוף ללא הרס",
                icon: "📸"
              },
              {
                title: "גלאי לחות דיגיטליים",
                description: "מדידה מדויקת של רמות הלחות בקירות ובתקרות",
                icon: "📊"
              },
              {
                title: "מצלמת צנרת",
                description: "בדיקת מצב הצנרת מבפנים ואיתור סדקים ונזילות",
                icon: "🎥"
              },
              {
                title: "מכשור אקוסטי",
                description: "איתור נזילות לפי צליל המים הזורמים",
                icon: "🔊"
              },
              {
                title: "מערכת לחץ אוויר",
                description: "בדיקת אטימות מערכת האינסטלציה",
                icon: "💨"
              },
              {
                title: "סורק דיגיטלי",
                description: "מיפוי תלת מימדי של מערכת האינסטלציה",
                icon: "🔍"
              }
            ].map((tech, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-3xl mb-4"
                >
                  {tech.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tech.title}</h3>
                <p className="text-gray-700">{tech.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* FAQ Section */}
        <MidPageCTA
        title="חשדו בנזילה במעלות?‬"
        subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <section
id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            שאלות ותשובות נפוצות - איתור נזילות במעלות
          </h2>
          <div className="space-y-6">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Warning Signs Section */}
        <motion.section
          id="warning-signs"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            סימני אזהרה לנזילות - מה צריך לחפש?
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={slideIn} className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים ויזואליים</h3>
                <ul className="space-y-3">
                  {[
                    "כתמי רטיבות על הקירות או התקרה",
                    "התקלפות צבע או טפט",
                    "עובש או פטריות",
                    "סדקים בקירות או ברצפה",
                    "שקיעות בריצוף"
                  ].map((sign, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-red-500">⚠️</span>
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים נסתרים</h3>
                <ul className="space-y-3">
                  {[
                    "עלייה חריגה בחשבון המים",
                    "ירידת לחץ המים",
                    "רעשים חריגים בצנרת",
                    "ריח לא נעים",
                    "לחות גבוהה בחדרים"
                  ].map((sign, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-yellow-500">⚠️</span>
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div variants={slideIn} className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">מה לעשות כשמזהים סימן?</h3>
              <ol className="space-y-4">
                {[
                  "לסגור מיד את ברז המים הראשי",
                  "לצלם את הנזק לתיעוד",
                  "להרחיק חפצים יקרי ערך מהאזור",
                  "ליצור קשר עם מומחה לאיתור נזילות",
                  "לא לנסות לתקן לבד - זה עלול להחמיר את הנזק"
                ].map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </div>
        </motion.section>

        {/* Methods Comparison Section */}
        <motion.section
          id="methods"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            השוואת שיטות לאיתור נזילות
          </motion.h2>
          <motion.div
            variants={scaleIn}
            className="overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right">שיטה</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">חסרונות</th>
                  <th className="p-4 text-right">מתי מומלץ?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    method: "מצלמה תרמית",
                    pros: "איתור מדויק, ללא הרס, מהיר",
                    cons: "עלות גבוהה יותר",
                    when: "נזילות בקירות ומתחת לריצוף"
                  },
                  {
                    method: "בדיקת לחץ",
                    pros: "מדויק מאוד, מזהה נזילות קטנות",
                    cons: "דורש זמן רב יותר",
                    when: "בדיקת מערכת שלמה"
                  },
                  {
                    method: "מצלמת צנרת",
                    pros: "מראה את מצב הצנרת מבפנים",
                    cons: "מוגבל לצנרת נגישה",
                    when: "בעיות בצנרת הביוב"
                  },
                  {
                    method: "גלאי לחות",
                    pros: "פשוט לשימוש, זול",
                    cons: "פחות מדויק",
                    when: "בדיקה ראשונית"
                  }
                ].map((row, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-4 font-bold">{row.method}</td>
                    <td className="p-4">{row.pros}</td>
                    <td className="p-4">{row.cons}</td>
                    <td className="p-4">{row.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.section>

        {/* Seasonal Information Section */}
        <motion.section
          id="seasonal"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            מידע עונתי - נזילות לפי עונות השנה במעלות
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={slideIn} className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">חורף</h3>
                <ul className="space-y-3">
                  {[
                    "נזילות גשם דרך הגג והקירות",
                    "בעיות במרזבים וניקוזים",
                    "התפשטות והתכווצות של צנרת",
                    "קפיאת צינורות בלילות קרים"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-blue-500">❄️</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">קיץ</h3>
                <ul className="space-y-3">
                  {[
                    "התייבשות אטמים וגומיות",
                    "עומס על מערכת המיזוג",
                    "שימוש מוגבר במים",
                    "בעיות עקב התפשטות תרמית"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span className="text-yellow-500">☀️</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div variants={slideIn} className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות לפי עונה</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold mb-2">לפני החורף:</h4>
                    <ul className="space-y-2">
                      <li>• בדיקת אטימות גגות וחלונות</li>
                      <li>• ניקוי מרזבים וניקוזים</li>
                      <li>• בידוד צנרת חיצונית</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">לפני הקיץ:</h4>
                    <ul className="space-y-2">
                      <li>• בדיקת מערכת המיזוג</li>
                      <li>• בדיקת אטמים וברזים</li>
                      <li>• כיול מערכת ההשקיה</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">שירות עונתי</h3>
                <p className="text-gray-700 mb-4">
                  אנו מציעים בדיקות עונתיות מקיפות לפני החורף והקיץ למניעת נזילות ובעיות אינסטלציה.
                </p>
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  תיאום בדיקה עונתית
                </a>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Call to Action Section */}
        <motion.section
          id="contact"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={scaleIn}
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              זקוקים לשירות איתור נזילות במעלות?
            </h2>
            <p className="text-xl mb-8">
              צוות המומחים שלנו זמין 24/7 לכל קריאה באזור מעלות תרשיחא והסביבה
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו - 052-4516082
              </a>
              <a
                href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
                className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors"
               target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </motion.div>
        </motion.section>
      </div>
      {/* תוכן מקומי */}
      <section id="maalot-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות במעלות-תרשיחא: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            מעלות-תרשיחא יושבת גבוה בהרי הגליל המערבי. בתרשיחא יש בתי אבן ותיקים, ובמעלות שיכונים מהשנים הראשונות של העיר לצד שכונות חדשות. הגובה והחורף ההררי משפיעים על הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">חורף קר בהרים</h3>
              <p className="text-gray-700 leading-relaxed">
                בלילות הקרים של החורף, צנרת חשופה על הגג או על קיר חיצוני עלולה לקפוא ולהיסדק. הנזילה מתגלה רק כשהמים מפשירים, ככתם בתקרה או כטפטוף מהגג. הנקודות הרגישות הן החיבורים של{' '}<Link href="/water-heaters" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">דוד השמש</Link> וצנרת שאינה מבודדת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתי אבן בתרשיחא</h3>
              <p className="text-gray-700 leading-relaxed">
                בקירות אבן עבים, מים נודדים רחוק מהמקור לפני שהם מופיעים, ולא כל רטיבות בקיר היא נזילה מהצנרת. קודם{' '}<Link href="/leak-detection/moisture" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מאתרים את מקור הרטיבות</Link>, ורק אז מחליטים אם ואיפה לפתוח.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שיכונים ושכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בשיכונים הוותיקים במעלות הצנרת ישנה, ונזילה מחדר הרחצה מגיעה לא פעם לשכן מלמטה. בשכונות החדשות הבעיות מתרכזות בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> ובאיטום.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם ביישובים הסמוכים:{' '}<Link href="/leak-detection/service-areas/kfar-vradim" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כפר ורדים</Link>,{' '}<Link href="/leak-detection/service-areas/shlomi" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שלומי</Link> ו<Link href="/leak-detection/service-areas/nahariya" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נהריה</Link>.
          </p>
        </div>
      </section>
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
            href="/blog/leak-detection/under-floor-moisture"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">רטיבות מתחת לריצוף? כל הסימנים ואיך מתמודדים</h3>
            <p className="mt-2 text-sm text-gray-600">כתמים סביב הפאנלים? אדמה קרה ורטובה? מדריך לזיהוי ותיקון רטיבות תת רצפתית.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
