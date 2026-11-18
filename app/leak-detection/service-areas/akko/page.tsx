"use client";

import React from 'react';
import Link from 'next/link';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                question: "כמה עולה איתור נזילות בעכו?",
                answer: "עלות איתור נזילות בעכו נעה בדרך כלל בין 1,200 ל-2,400 ש\"ח, בהתאם להיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). אנו מציעים הצעת מחיר מדויקת לאחר הבנת צרכי הלקוח."
              },
              { question: "יש רטיבות בקיר של בית אבן בעיר העתיקה. זו בטוח נזילה?", answer: "לא בהכרח. בקירות אבן עבים חלק מהרטיבות עולה מהאדמה או מגיעה מהים. קודם בודקים אם יש בכלל נזילה בצנרת, ורק אם יש, מאתרים את הנקודה המדויקת כדי לפתוח במקום אחד בלבד." },
              { question: "יש ריח ביוב בדירה בבניין ותיק בעכו. מה עושים?", answer: "בבניינים הוותיקים בעכו קווי הביוב הוחלפו לא פעם בשלבים, וחלקים ישנים נשארו ברצפה. מצלמה שמוכנסת לקו מראה סדקים, שורשים או חיבורים פתוחים בלי לשבור ריצוף." },
              { question: "אתם מגיעים גם לשכונות החדשות של עכו?", answer: "כן, אנחנו נותנים שירות בכל עכו, מהעיר העתיקה ועד השכונות החדשות בצפון ובמזרח העיר. העסק שלנו נמצא בקריית אתא, לא רחוק מעכו." }
            ];

export default function AkkoLeakDetectionPage() {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 1, y: 60 },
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
    initial: { opacity: 1, x: -20 },
    animate: { opacity: 1, x: 0 }
  };

  const tableRowVariant = {
    initial: { opacity: 1, x: -20 },
    animate: { opacity: 1, x: 0 }
  };

  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בעכו והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית מתקדמת.',
    shortDescription: 'איתור מדויק של נזילות מים בעכו',
    features: [
      'איתור נזילות בקירות',
      'איתור נזילות מתחת לריצוף',
      'שימוש במצלמה תרמית',
      'איתור נזילות בצנרת',
      'בדיקת נזילות ללא הרס',
      'שירות מקצועי 24/7'
    ],
    benefits: [
      'הגעה בין חצי שעה לשעה',
      'מחירים הוגנים',
      'ניסיון עשיר מ-2018',
      'ציוד מתקדם'
    ],
    images: [
      {
        url: '/images/akko-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בעכו'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'akko',
    name: 'עכו',
    nameInEnglish: 'Akko',
    region: 'צפון',
    description: 'עכו היא עיר נמל עתיקה בצפון ישראל, המשלבת היסטוריה עשירה עם חיי היומיום המודרניים',
    coordinates: {
      latitude: 32.9281,
      longitude: 35.0820
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בעכו | מצלמה תרמית | ללא שבירת קיר',
    description: 'ריח עובש בעכו? נזילה סמויה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בעכו', 'איתור נזילה בעכו', 'מצלמה תרמית בעכו', 'איתור נזילות מים בעכו', 'בדיקת נזילות בעכו', 'מאתר נזילות בעכו', 'חברת איתור נזילות בעכו', 'איתור נזילות בקירות בעכו', 'איתור נזילות מתחת לריצוף בעכו'],
    openGraph: {
      title: 'איתור נזילות בעכו | מצלמה תרמית | ללא שבירת קיר',
      description: 'ריח עובש בעכו? נזילה סמויה? מאתרים עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/akko',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/akko-leak-detection.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בעכו'
        }
      ]
    },
    other: {
      'format-detection': 'telephone=yes',
      'revisit-after': '7 days'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בעכו',
    subtitle: 'מומחים לאיתור נזילות מים בעכו והסביבה',
    description: 'בנייה עתיקה בעיר העתיקה, מבנים היסטוריים ולחות גבוהה מהים — עכו מאתגרת אינסטלטורים רגילים. מאתרי נזילות מוסמכים עם ציוד תרמי ואקוסטי, מנוסים בבנייה ישנה. לא מאתרים — לא משלמים.',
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
      alt: 'צוות המומחים לאיתור נזילות בעכו'
    },
    features: [
      'איתור נזילות באמצעות מצלמה תרמית',
      'בדיקת נזילות ללא הרס',
      'איתור נזילות בקירות',
      'איתור נזילות מתחת לריצוף',
      'שימוש בציוד מתקדם',
      'צוות מקצועי ומיומן'
    ],
    benefits: [
      'הגעה בחצי שעה-שעה',
      'שירות 24/7',
      'אחריות על העבודה',
      'מחירים הוגנים',
      '15 שנות ניסיון',
      'ציוד מתקדם ביותר'
    ]
  };

  const mainTitleData = {
    title: 'איתור נזילות בעכו',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילות',
    description: 'צוות המומחים שלנו בעכו מספק שירות מקצועי לאיתור נזילות בבתים, בניינים ועסקים. אנו משתמשים בטכנולוגיה המתקדמת ביותר לאיתור מדויק של נזילות.'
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
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'מוחמד עבאס', rating: 5, text: 'מקצועיים ומהירים, איתרו נזילה בקיר ללא שום הרס. שירות מצוין!', location: 'הוואדי, עכו' },
        { name: 'רינה גולדשטיין', rating: 5, text: 'הגיעו תוך חצי שעה ופתרו את הבעיה מיד. מחיר הוגן ושירות אדיב.', location: 'שכונת וולפסון, עכו' },
        { name: 'כרים חלבי', rating: 5, text: 'ממליץ בחום! איתרו נזילה מסתורית שסבלתי ממנה חודשים.', location: 'שכונת נווה אור, עכו' },
      ]}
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
              <p className="text-gray-600">הגעה בחצי שעה-שעה לכל מקום בעכו והסביבה</p>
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
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10"></div>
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
                  href="tel:+972524516082"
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
                  <p className="text-gray-600">הגעה בחצי שעה-שעה לכל מקום בעכו, 24/7</p>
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
                href="tel:+972524516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו: 052-4516082
              </a>
              <a
                href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
                className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors"
               target="_blank" rel="noopener noreferrer">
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
                <MidPageCTA
                  title="חשדו בנזילה בעכו?‬"
                  subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
                />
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
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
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
      {/* תוכן מקומי */}
      <section id="akko-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בעכו: עיר עתיקה ושכונות חדשות</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            בעכו יש שני עולמות בנייה שונים לגמרי: העיר העתיקה, עם בתי אבן בני מאות שנים שמוקפים בים, והשכונות החדשות במזרח ובצפון העיר. האיתור בכל אחד מהם נראה אחרת:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בתי אבן בעיר העתיקה</h3>
              <p className="text-gray-700 leading-relaxed">
                בקירות אבן עבים, מים יכולים לנדוד מרחק רב לפני שהם מופיעים ככתם, ולא כל רטיבות בקיר כזה היא נזילה מהצנרת. חלק מהרטיבות מגיעה מהאדמה או מהים. לכן קודם{' '}<Link href="/leak-detection/moisture" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מאתרים את מקור הרטיבות</Link>, ורק אז מחליטים אם ואיפה לפתוח. מצלמה תרמית ו<Link href="/leak-detection/non-destructive" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שיטות ללא הרס</Link> חשובות כאן במיוחד, כי שבירה בקיר היסטורי יקרה ומסובכת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">צנרת וביוב ותיקים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים הוותיקים של עכו, צנרת המים והביוב הוחלפה לא פעם בשלבים, וחלקים ישנים נשארו בתוך הקירות והרצפות. כשיש ריח או רטיבות סביב קו ביוב, לפעמים צריך{' '}<Link href="/leak-detection/sewer-inspection" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">צילום קווי ביוב</Link> כדי למצוא את המקור.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">שכונות חדשות</h3>
              <p className="text-gray-700 leading-relaxed">
                בבנייה החדשה הצנרת עצמה בדרך כלל תקינה, והבעיות מתרכזות בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link>, ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link> ובאיטום חדרי הרחצה.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            עכו נמצאת בין קריית אתא לנהריה, ואנחנו נותנים שירות גם ב<Link href="/leak-detection/service-areas/krayot" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">קריות</Link> וב<Link href="/leak-detection/service-areas/nahariya" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נהריה</Link>.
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
