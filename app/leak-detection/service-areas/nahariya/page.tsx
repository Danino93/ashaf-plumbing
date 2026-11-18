"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                question: "כמה זמן לוקח לאתר נזילה?",
                answer: "זמן האיתור תלוי בסוג הנזילה ומיקומה. בממוצע, איתור נזילה אורך בין 30 דקות לשעתיים. אנחנו משתמשים בציוד מתקדם כדי לקצר את זמן האיתור ולהגיע לתוצאות מדויקות."
              },
              {
                question: "האם חייבים לשבור את הקיר כדי לאתר נזילה?",
                answer: "לא בהכרח. באמצעות הטכנולוגיה המתקדמת שלנו (מצלמה תרמית ומכשור מתקדם) אנחנו יכולים לאתר את מיקום הנזילה המדויק ללא צורך בהרס מיותר."
              },
              {
                question: "כמה עולה איתור נזילה בנהריה?",
                answer: "המחיר משתנה בהתאם לסוג הנזילה ומורכבות האיתור. אנחנו מציעים הערכת מחיר ללא עלות ומחירים הוגנים. צרו קשר לקבלת הצעת מחיר מדויקת."
              },
              {
                question: "האם אתם מכסים את כל שכונות נהריה?",
                answer: "כן, אנחנו מספקים שירות בכל שכונות נהריה כולל עין שרה, קריית נורדאו, גבעת טרומפלדור ועוד. זמן ההגעה הממוצע הוא 30 דקות."
              },
              {
                question: "מה קורה אם לא מטפלים בנזילה?",
                answer: "נזילה לא מטופלת יכולה לגרום לנזקים משמעותיים כמו עובש, ריקבון, נזק למבנה, חשבונות מים גבוהים ובעיות בריאותיות. מומלץ לטפל בנזילה מיד עם איתורה."
              }
            ];

export default function LeakDetectionNahariyaPage() {
  // אנימציות בסיסיות
  const fadeInUp = {
    hidden: { opacity: 1, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerChildren = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  // הגדרת אנימציית טבלה
  const tableAnimation = {
    hidden: { opacity: 1, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  // הגדרת אנימציית כרטיסיות
  const cardAnimation = {
    hidden: { opacity: 1, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בנהריה והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
    shortDescription: 'שירות מקצועי לאיתור נזילות בנהריה עם מצלמה תרמית וציוד מתקדם',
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
        url: '/images/nahariya-leak-detection.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בנהריה'
      }
    ],
    priceRange: '₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'nahariya',
    name: 'נהריה',
    nameInEnglish: 'Nahariya',
    region: 'צפון',
    description: 'נהריה היא עיר חוף בצפון ישראל, המשלבת אזורי מגורים, תיירות ומסחר. העיר מאופיינת בבנייה מגוונת ותשתיות מודרניות.',
    coordinates: {
      latitude: 33.005859,
      longitude: 35.098152
    }
  };

  // SEO Data
  const seoData = {
    title: 'איתור נזילות בנהריה | לא מאתרים לא משלמים | 24/7',
    description: 'כתמי רטיבות בנהריה? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: [
      'איתור נזילות בנהריה',
      'איתור נזילה בנהריה',
      'מאתר נזילות נהריה',
      'חברה לאיתור נזילות בנהריה',
      'בדיקת נזילות בנהריה',
      'איתור נזילות בקירות נהריה',
      'איתור נזילות מתחת לריצוף נהריה',
      'מצלמה תרמית נהריה'
    ],
    openGraph: {
      title: 'איתור נזילות בנהריה | לא מאתרים לא משלמים | 24/7',
      description: 'כתמי רטיבות בנהריה? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/nahariya',
      images: [
        {
          url: '/images/nahariya-leak-detection.jpg',
          alt: 'איתור נזילות בנהריה'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/nahariya'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בנהריה',
    subtitle: 'המומחים לאיתור נזילה בנהריה',
    description: 'הקרבה לים בנהריה גורמת לשחיקת צנרת מהירה ולנזילות סמויות. מאתרים בכל שכונות נהריה: מרכז, גבעת זיו, נאות רבין. ציוד תרמי מתקדם, ללא הרס, ערבות: לא מאתרים — לא משלמים.'
  };

  // Hero Section Data
  const heroData = {
    title: 'איתור נזילות בנהריה',
    subtitle: 'שירות מקצועי 24/7 לתושבי נהריה',
    description: 'צוות מומחים מקצועי עם ציוד מתקדם לאיתור נזילות מים בנהריה. הגעה מהירה בחצי שעה-שעה לכל שכונה בנהריה, מחירים הוגנים ושירות אמין.',
    mainImage: {
      src: '/images/nahariya-leak-detection.jpg',
      alt: 'איתור נזילות בנהריה - שירות מקצועי לתושבי נהריה',
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: 'נהריה', href: '/leak-detection/service-areas/nahariya' },
    ],
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לאיתור נזילות בנהריה',
    subtitle: 'איתור נזילות מקצועי עם מצלמה תרמית',
    description: 'צוות המומחים שלנו מתמחה באיתור נזילות בכל שכונות נהריה. אנחנו משתמשים בטכנולוגיה המתקדמת ביותר כדי לאתר נזילות בצורה מדויקת ולא הרסנית.',
    image: {
      src: '/images/leak-detection-expert-nahariya.jpg',
      alt: 'מומחה לאיתור נזילות בנהריה עם מצלמה תרמית'
    },
    features: [
      'שימוש במצלמה תרמית מתקדמת',
      'איתור נזילות בקירות ומתחת לריצוף',
      'שירות מקצועי 24/7',
      'הגעה מהירה בחצי שעה-שעה',
      'צוות מומחים עם ניסיון עשיר מאז 2018',
      'מחירים הוגנים וללא הפתעות'
    ],
    benefits: [
      'איתור נזילות ללא הרס וקידוחים מיותרים',
      'חיסכון בזמן וכסף על ידי איתור מדויק של הנזילה',
      'מניעת נזקי רטיבות ועובש לטווח ארוך',
      'שקט נפשי עם אחריות מלאה על העבודה'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'services', label: 'השירותים שלנו', href: '#services' },
    { id: 'areas', label: 'אזורי שירות', href: '#areas' },
    { id: 'technology', label: 'הטכנולוגיה שלנו', href: '#technology' },
    { id: 'emergency', label: 'שירות חירום', href: '#emergency' },
    { id: 'neighborhood-guide', label: 'מדריך שכונתי', href: '#neighborhood-guide' },
    { id: 'technology-comparison', label: 'השוואת טכנולוגיות', href: '#technology-comparison' },
    { id: 'water-savings', label: 'חיסכון במים', href: '#water-savings' },
    { id: 'prevention-tips', label: 'טיפים ומניעה', href: '#prevention-tips' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'חנה סבח', rating: 5, text: 'שירות מעולה בנהריה! הגיעו תוך חצי שעה ואיתרו נזילה ליד הים ללא הרס.', location: 'מרכז נהריה' },
        { name: 'מרדכי שחר', rating: 5, text: 'מקצועיים ואדיבים. פתרו בעיה שהייתה לי שנה שלמה תוך שעה.', location: 'שכונת נווה נהריה' },
        { name: 'פאטמה עלי', rating: 5, text: 'עבודה נקייה ויסודית. ממליצה לכל תושבי נהריה!', location: 'שכונת תל ניר, נהריה' },
      ]}
    >
      {/* Main Content Sections */}
      <div className="space-y-16">
        {/* About Section */}
        <section id="about" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
              איתור נזילות מקצועי בנהריה והסביבה
            </h2>
            <div className="prose max-w-none">
              <p>
                אנו מספקים שירות מקצועי לאיתור נזילות בנהריה והסביבה, עם דגש על איכות, מקצועיות ושירות אמין. 
                הצוות שלנו מצויד במיטב הטכנולוגיה המתקדמת, כולל מצלמה תרמית FLIR E96 לאיתור מדויק של נזילות סמויות.
              </p>
              <p>
                השירות שלנו מכסה את כל אזור נהריה, כולל שכונות כמו גבעת טרומפלדור, קריית נורדאו, עין שרה ועוד. 
                אנו מתמחים באיתור נזילות בבתים פרטיים, בנייני מגורים ועסקים, עם יכולת להגיע בחצי שעה-שעה לכל קריאת חירום.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>הגעה מהירה בחצי שעה-שעה</span>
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
                    <span>צוות מקצועי ומנוסה</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">השירותים שלנו</h3>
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
        </section>

        {/* Local Service Areas Section */}
        <section id="areas" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            אזורי שירות בנהריה והסביבה
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                area: "מרכז העיר",
                neighborhoods: ["רחוב הרצל", "רחוב ויצמן", "רחוב געתון"],
                response: "20-30 דקות"
              },
              {
                area: "שכונות מזרחיות",
                neighborhoods: ["עין שרה", "גבעת טרומפלדור", "רמת אשכול"],
                response: "25-35 דקות"
              },
              {
                area: "אזור החוף",
                neighborhoods: ["שכונת סער", "קריית נורדאו", "חוף סירונית"],
                response: "15-25 דקות"
              }
            ].map((area, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{area.area}</h3>
                <ul className="space-y-2 mb-4">
                  {area.neighborhoods.map((neighborhood, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {neighborhood}
                    </li>
                  ))}
                </ul>
                <div className="text-sm text-gray-600">
                  <span className="font-bold">זמן הגעה ממוצע:</span> {area.response}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section id="technology" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            הטכנולוגיה המתקדמת שלנו
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-blue-50 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">מצלמה תרמית FLIR E96</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>רזולוציה תרמית גבוהה</span>
                  </li>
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
                    <span>זיהוי נזילות סמויות</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">ציוד מתקדם נוסף</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מערכת גז חנקן לאיתור דליפות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מצלמת אינספקציה לצנרת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>מכשירי בדיקת לחץ דיגיטליים</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">היתרונות שלנו</h3>
                <div className="grid gap-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">איתור מדויק</h4>
                      <p className="text-gray-600 text-sm">זיהוי מדויק של מיקום הנזילה ללא צורך בהרס מיותר</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">חיסכון בזמן</h4>
                      <p className="text-gray-600 text-sm">איתור מהיר ויעיל של נזילות באמצעות טכנולוגיה מתקדמת</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">אחריות מלאה</h4>
                      <p className="text-gray-600 text-sm">אחריות על העבודה ותמיכה מקצועית לאורך כל הדרך</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Services Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              שירות חירום 24/7 בנהריה
            </h2>
            <p className="text-xl mb-8">
              זיהיתם נזילה? אנחנו כאן בשבילכם 24 שעות ביממה, 7 ימים בשבוע
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">30</div>
                <div className="text-sm">דקות זמן הגעה</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-sm">זמינות מלאה</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-sm">שביעות רצון</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section className="bg-gray-50 rounded-2xl p-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              צריכים עזרה באיתור נזילה בנהריה?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              צוות המומחים שלנו זמין עבורכם 24/7. התקשרו עכשיו וקבלו שירות מקצועי ואמין.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+972524516082"
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors"
              >
                התקשרו עכשיו - 052-4516082
              </a>
              <a
                href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold border-2 border-blue-600 hover:bg-blue-50 transition-colors"
               target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </div>
        </section>

        {/* מדריך נזילות שכונתי */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="neighborhood-guide"
          className="bg-white rounded-2xl p-8 shadow-lg my-8"
        >
          <motion.h2 
            variants={fadeInUp} 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
          >
            מדריך נזילות שכונתי - נהריה
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                area: "עין שרה",
                commonIssues: ["נזילות בצנרת ישנה", "בעיות איטום במרפסות", "נזילות במערכת הביוב"],
                buildingType: "בניינים משנות ה-80",
                tips: "בדיקה תקופתית של צנרת ראשית"
              },
              {
                area: "קריית נורדאו",
                commonIssues: ["נזילות גג בחורף", "בעיות בצנרת מים חמים", "נזילות בחדרי רחצה"],
                buildingType: "בתים פרטיים ודו משפחתיים",
                tips: "מומלץ לבצע איטום גגות לפני החורף"
              },
              {
                area: "גבעת טרומפלדור",
                commonIssues: ["נזילות במערכת השקיה", "בעיות בצנרת תת קרקעית", "נזילות במרתפים"],
                buildingType: "בנייה חדשה ומודרנית",
                tips: "בדיקת מערכות השקיה באופן שוטף"
              }
            ].map((neighborhood, index) => (
              <motion.div
                key={index}
                variants={cardAnimation}
                className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{neighborhood.area}</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">בעיות נפוצות:</h4>
                    <ul className="list-disc list-inside text-gray-700">
                      {neighborhood.commonIssues.map((issue, i) => (
                        <li key={i}>{issue}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">סוג בנייה:</h4>
                    <p className="text-gray-700">{neighborhood.buildingType}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">טיפ מקצועי:</h4>
                    <p className="text-gray-700">{neighborhood.tips}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* השוואת טכנולוגיות */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          id="technology-comparison"
          className="bg-white rounded-2xl p-8 shadow-lg my-8"
        >
          <motion.h2 
            variants={fadeInUp} 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
          >
            השוואת טכנולוגיות לאיתור נזילות
          </motion.h2>
          <motion.div
            variants={tableAnimation}
            className="overflow-x-auto"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right">טכנולוגיה</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">חסרונות</th>
                  <th className="p-4 text-right">מתי משתמשים?</th>
                  <th className="p-4 text-right">דיוק</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-semibold">מצלמה תרמית FLIR</td>
                  <td className="p-4">איתור מדויק, ללא הרס, זיהוי מהיר</td>
                  <td className="p-4">מחיר גבוה, דורש מומחיות</td>
                  <td className="p-4">נזילות בקירות ותקרות</td>
                  <td className="p-4">גבוה מאוד</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold">בדיקת גז חנקן</td>
                  <td className="p-4">יעיל לצנרת נסתרת, מדויק</td>
                  <td className="p-4">תהליך ארוך יותר</td>
                  <td className="p-4">צנרת תת קרקעית</td>
                  <td className="p-4">גבוה</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold">מצלמת אינספקציה</td>
                  <td className="p-4">צפייה ישירה בבעיה</td>
                  <td className="p-4">מוגבל לצנרת נגישה</td>
                  <td className="p-4">ביוב וניקוז</td>
                  <td className="p-4">בינוני-גבוה</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </motion.section>

        {/* חיסכון במים */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="water-savings"
          className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 shadow-lg my-8"
        >
          <motion.h2 
            variants={fadeInUp} 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
          >
            חיסכון במים וההשפעה הסביבתית
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              variants={cardAnimation}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">מחשבון עלות נזילה</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-700 mb-2">נזילה קטנה (טפטוף):</p>
                  <ul className="list-disc list-inside text-gray-600">
                    <li>כ-20 ליטר ביום</li>
                    <li>600 ליטר בחודש</li>
                    <li>עלות שנתית: כ-1,000 ₪</li>
                  </ul>
                </div>
                <div>
                  <p className="text-gray-700 mb-2">נזילה בינונית:</p>
                  <ul className="list-disc list-inside text-gray-600">
                    <li>כ-100 ליטר ביום</li>
                    <li>3,000 ליטר בחודש</li>
                    <li>עלות שנתית: כ-5,000 ₪</li>
                  </ul>
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={cardAnimation}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">השפעה סביבתית</h3>
              <div className="space-y-4">
                <p className="text-gray-700">נזילת מים לא מטופלת יכולה לגרום ל:</p>
                <ul className="list-disc list-inside text-gray-600">
                  <li>בזבוז של אלפי ליטרים של מים נקיים</li>
                  <li>נזק למבנה ולסביבה</li>
                  <li>התפתחות עובש ופטריות</li>
                  <li>פגיעה בתשתיות העירוניות</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* מניעה וטיפים */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="prevention-tips"
          className="bg-white rounded-2xl p-8 shadow-lg my-8"
        >
          <motion.h2 
            variants={fadeInUp} 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
          >
            מניעת נזילות וטיפים מקצועיים
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={cardAnimation}>
              <h3 className="text-xl font-bold text-gray-900 mb-4">צ'קליסט לבדיקה עצמאית</h3>
              <div className="bg-blue-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
                <ul className="space-y-3">
                  {[
                    "בדיקת מד מים כשאין צריכה",
                    "חיפוש כתמי רטיבות בקירות ובתקרות",
                    "בדיקת ברזים ואסלות לטפטופים",
                    "בדיקת צנרת גלויה לסימני קורוזיה",
                    "בדיקת איטום סביב חלונות ודלתות"
                  ].map((tip, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <motion.div variants={cardAnimation}>
              <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים עונתיים</h3>
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-2">חורף</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• בדיקת איטום גגות לפני הגשמים</li>
                    <li>• ניקוי מרזבים ותעלות ניקוז</li>
                    <li>• בידוד צנרת חיצונית מפני קור</li>
                  </ul>
                </div>
                <div className="bg-orange-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-2">קיץ</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• בדיקת מערכת השקיה</li>
                    <li>• טיפול במזגנים ומניעת נזילות</li>
                    <li>• בדיקת צנרת בעליית הגג</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* שאלות נפוצות */}
        <MidPageCTA
          title="חשדו בנזילה בנהריה?‬"
          subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          
id="faq"
          className="bg-white rounded-2xl p-8 shadow-lg my-8"
        >
          <motion.h2 
            variants={fadeInUp} 
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
          >
            שאלות נפוצות על איתור נזילות בנהריה
          </motion.h2>
          <motion.div variants={staggerChildren} className="space-y-4">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((faq, index) => (
              <motion.div
                key={index}
                variants={cardAnimation}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>
      </div>
      {/* תוכן מקומי */}
      <section id="nahariya-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בנהריה: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            נהריה היא עיר חוף. בחלקים הוותיקים שלה עומדים עדיין בתים ובניינים מהעשורים הראשונים של העיר, לצד שכונות ומגדלים חדשים. שלושה דברים משפיעים כאן על הנזילות:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">הקרבה לים</h3>
              <p className="text-gray-700 leading-relaxed">
                האוויר הלח והמלוח מאיץ חלודה בצנרת חשופה, ובמיוחד בצנרת ובחיבורים של{' '}<Link href="/water-heaters" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">דוד השמש על הגג</Link>. נזילה מחיבור כזה מופיעה בדרך כלל ככתם בתקרה של הקומה העליונה.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">גשמי החורף</h3>
              <p className="text-gray-700 leading-relaxed">
                בחורף, גשם חזק ורוח מהים מכים בחזיתות ובגגות, ומים חודרים דרך סדקים ואיטום שהתיישן. לכן חלק מהקריאות בעיר הן בעצם{' '}<Link href="/leak-detection/rain-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">חדירת מי גשמים</Link> או{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">כשל באיטום</Link>, ולא נזילה מהצנרת.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים ותיקים מול בנייה חדשה</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים ותיקים נפוצה צנרת מתכת ישנה בתוך הקירות, שיוצרת{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילות סמויות</Link>. בבנייה חדשה הנזילה נמצאת לרוב בחיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link> או ב<Link href="/plumbing/water-manifold" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">מחלק המים (החנוכייה)</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו מגיעים לנהריה מקריית אתא, דרך{' '}<Link href="/leak-detection/service-areas/akko" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">עכו</Link>.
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
            href="/blog/leak-detection/wall-leaks"
            className="block rounded-lg bg-white border border-blue-100 p-4 hover:border-blue-300 hover:shadow-md transition"
          >
            <h3 className="font-bold text-blue-800">איתור נזילות בקירות: מדריך מקיף לזיהוי וטיפול</h3>
            <p className="mt-2 text-sm text-gray-600">סימנים מחשידים, שיטות איתור מתקדמות ופתרונות לנזילות בקירות.</p>
          </a>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
