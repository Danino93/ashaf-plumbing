"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function UnderfloorDryingPage() {
  // SEO Configuration
  const seoData = {
    title: 'ייבוש תת רצפתי מקצועי | ייבוש רטיבות מתחת לריצוף | אשף האינסטלציה',
    description: 'שירות מקצועי לייבוש תת רצפתי ✓ טיפול בנזקי רטיבות מתחת לריצוף ✓ טכנולוגיה מתקדמת ✓ 20 שנות ניסיון ✓ אחריות מלאה ✓ הגעה תוך 30 דקות',
    keywords: 'ייבוש תת רצפתי, ייבוש רטיבות מתחת לריצוף, טיפול ברטיבות תת רצפתית, ייבוש מקצועי, ייבוש נזקי מים',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/underfloor-drying',
    openGraph: {

      title: 'ייבוש תת רצפתי מקצועי | מומחים לטיפול ברטיבות מתחת לריצוף',
      url: 'https://ashaf-d.com/leak-detection/underfloor-drying',
      description: 'שירות מקצועי לייבוש תת רצפתי עם טכנולוגיה מתקדמת. מומחים בטיפול בנזקי רטיבות מתחת לריצוף. הגעה מהירה, מחירים הוגנים ותוצאות מובטחות.',

      image: 'https://ashaf-d.com/images/underfloor-drying.jpg'
    }
  };


  // Service Info
  const serviceInfo = {
    id: 'underfloor-drying',
    name: 'ייבוש תת רצפתי מקצועי',
    description: 'שירות מקצועי לייבוש תת רצפתי וטיפול בנזקי רטיבות מתחת לריצוף. שימוש בטכנולוגיה מתקדמת ומומחיות של 20+ שנות ניסיון.',
    shortDescription: 'ייבוש מקצועי של רטיבות מתחת לריצוף',
    features: [
      'ייבוש מהיר ויעיל',
      'טיפול ללא הרס',
      'מניעת נזקים עתידיים',
      'ציוד מתקדם'
    ],
    benefits: [
      'חיסכון בעלויות תיקון',
      'שמירה על הריצוף הקיים',
      'מניעת עובש ופטריות',
      'תוצאות מהירות'
    ],
    equipment: [
      'מערכת Drymatic',
      'חיישני לחות מתקדמים',
      'מערכות ייבוש תעשייתיות'
    ],
    images: [
      {
        url: 'https://ashaf-insta.co.il/images/underfloor-drying.jpg',
        alt: 'ייבוש תת רצפתי מקצועי',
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
    description: 'שירות ייבוש תת רצפתי מקצועי בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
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
    title: 'ייבוש תת רצפתי מקצועי',
    subtitle: 'פתרון מקיף לבעיות רטיבות מתחת לריצוף',
    description: 'שירות מקצועי לייבוש תת רצפתי עם טכנולוגיה מתקדמת וניסיון של 20+ שנים. אנחנו מתמחים בטיפול בנזקי רטיבות מתחת לריצוף, עם הגעה מהירה ותוצאות מובטחות.',
    mainImage: {
      src: '/images/underfloor-drying-hero.jpg',
      alt: 'ייבוש תת רצפתי מקצועי'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'ייבוש תת רצפתי', href: '/leak-detection/underfloor-drying' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'המומחים לייבוש תת רצפתי',
    subtitle: 'טכנולוגיה מתקדמת לייבוש מהיר ויעיל',
    description: 'אנחנו משתמשים בטכנולוגיה המתקדמת ביותר לייבוש תת רצפתי, המאפשרת טיפול יעיל ומהיר בבעיות רטיבות מתחת לריצוף. הצוות המקצועי שלנו מצויד במיטב הציוד והידע לטיפול בכל סוגי הרטיבות.',
    image: {
      src: '/images/underfloor-drying-expert.jpg',
      alt: 'מומחה ייבוש תת רצפתי'
    },
    features: [
      'ייבוש מהיר ויעיל',
      'שימוש בטכנולוגיה מתקדמת',
      'צוות מקצועי ומנוסה'
    ],
    benefits: [
      'חיסכון בעלויות',
      'שמירה על הרכוש',
      'מניעת נזקים עתידיים'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'damage-guide', label: 'מדריך נזקים', href: '#damage-guide' },
    { id: 'cost-calculator', label: 'מחשבון עלויות', href: '#cost-calculator' },
    { id: 'experts', label: 'המומחים מסבירים', href: '#experts' },
    { id: 'drying-methods', label: 'השוואת שיטות', href: '#drying-methods' },
    { id: 'knowledge-center', label: 'מרכז ידע ומניעה', href: '#knowledge-center' },
    { id: 'health-warnings', label: 'אזהרות בריאות', href: '#health-warnings' },
    { id: 'cases', label: 'מקרי הצלחה', href: '#cases' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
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
        {/* תהליך העבודה */}
        <section id="process" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">תהליך הייבוש התת רצפתי</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* תהליך העבודה - צד ימין */}
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">שלבי הטיפול:</h3>
                  <ol className="space-y-4">
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                      <div>
                        <h4 className="font-bold text-gray-900">אבחון ראשוני</h4>
                        <p className="text-gray-600">בדיקה מקיפה של האזור הרטוב ואיתור מקור הרטיבות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                      <div>
                        <h4 className="font-bold text-gray-900">התקנת מערכת הייבוש</h4>
                        <p className="text-gray-600">הצבת מערכת ייבוש מתקדמת בנקודות אסטרטגיות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                      <div>
                        <h4 className="font-bold text-gray-900">תהליך הייבוש</h4>
                        <p className="text-gray-600">ייבוש מבוקר ומתמשך עד להעלמות מוחלטת של הרטיבות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">4</div>
                      <div>
                        <h4 className="font-bold text-gray-900">בדיקה סופית ואיטום</h4>
                        <p className="text-gray-600">וידוא ייבוש מלא וביצוע איטום מונע</p>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>

              {/* תהליך העבודה - צד שמאל */}
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות השיטה:</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">ייבוש מהיר ויעיל</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">ללא צורך בפירוק הריצוף</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">מניעת נזקים עתידיים</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">חיסכון בעלויות תיקון</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">חשוב לדעת!</h3>
                  <p className="text-gray-700">
                    טיפול מהיר ברטיבות תת רצפתית מונע נזקים חמורים למבנה ומונע התפתחות עובש ופטריות המסוכנים לבריאות.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* טכנולוגיה */}
        <section id="technology" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">הטכנולוגיה המתקדמת ביותר</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* מערכות ייבוש */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">מערכות ייבוש מתקדמות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">מערכת Drymatic</h4>
                      <p className="text-gray-600">טכנולוגיה חדשנית לייבוש מהיר ויעיל</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="p-2 bg-blue-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">חיישני לחות מתקדמים</h4>
                      <p className="text-gray-600">ניטור רציף של רמת הלחות</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* יתרונות הטכנולוגיה */}
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">יתרונות הטכנולוגיה</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-blue-500 mb-2">98%</div>
                    <div className="text-gray-600">יעילות בייבוש</div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-blue-500 mb-2">24/7</div>
                    <div className="text-gray-600">פעילות רציפה</div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-blue-500 mb-2">3-5</div>
                    <div className="text-gray-600">ימי ייבוש בממוצע</div>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-3xl font-bold text-blue-500 mb-2">0%</div>
                    <div className="text-gray-600">נזק לריצוף</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* מקרי הצלחה */}
        <section id="cases" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">סיפורי הצלחה</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "דירת מגורים בחיפה",
                  description: "טיפול ברטיבות תת רצפתית בדירת 4 חדרים",
                  duration: "3 ימים",
                  result: "ייבוש מלא ללא פירוק הריצוף"
                },
                {
                  title: "בית פרטי בקריות",
                  description: "ייבוש רטיבות מתחת לפרקט",
                  duration: "4 ימים",
                  result: "מניעת נזק לפרקט והצלת הריצוף"
                },
                {
                  title: "משרדים בחיפה",
                  description: "טיפול בהצפה תת רצפתית",
                  duration: "5 ימים",
                  result: "חזרה מהירה לשגרה ללא נזקים"
                }
              ].map((case_, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{case_.title}</h3>
                  <p className="text-gray-600 mb-4">{case_.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">משך הטיפול: {case_.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{case_.result}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


        {/* שאלות נפוצות */}
        <section id="faq" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  q: "כמה זמן לוקח תהליך הייבוש?",
                  a: "תהליך הייבוש אורך בממוצע 3-5 ימים, תלוי בחומרת הרטיבות ובתנאי השטח."
                },
                {
                  q: "האם חייבים לפרק את הריצוף?",
                  a: "לא! הטכנולוגיה שלנו מאפשרת ייבוש יעיל ללא צורך בפירוק הריצוף."
                },
                {
                  q: "האם הטיפול מכוסה על ידי ביטוח?",
                  a: "ברוב המקרים, חברות הביטוח מכסות את הטיפול במסגרת ביטוח דירה."
                },
                {
                  q: "מה קורה אם לא מטפלים ברטיבות?",
                  a: "אי טיפול עלול לגרום לנזקים חמורים למבנה, עובש, ובעיות בריאותיות."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* מדריך נזקי רטיבות אינטראקטיבי */}
        <section id="damage-guide" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך נזקי רטיבות מקיף</h2>
            
            {/* שכבות הרצפה - תצוגה אינטראקטיבית */}
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden">
                <div className="absolute inset-0 p-6">
                  {/* שכבות הרצפה - אנימציה */}
                  <div className="relative h-full">
                    {[
                      { color: 'bg-stone-300', label: 'ריצוף' },
                      { color: 'bg-stone-400', label: 'טיט' },
                      { color: 'bg-stone-500', label: 'מדה' },
                      { color: 'bg-stone-600', label: 'בידוד' },
                      { color: 'bg-stone-700', label: 'בטון' }
                    ].map((layer, index) => (
                      <motion.div
                        key={index}
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.2 }}
                        className={`absolute left-0 right-0 ${layer.color} h-1/5`}
                        style={{ top: `${index * 20}%` }}
                      >
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 px-3 py-1 rounded-lg text-sm font-medium">
                          {layer.label}
                        </div>
                      </motion.div>
                    ))}
                    
                    {/* אנימציית חדירת מים */}
                    <motion.div
                      className="absolute inset-0 bg-blue-500/20"
                      animate={{
                        opacity: [0.2, 0.4, 0.2],
                        height: ['0%', '100%', '0%']
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">סימני נזקי רטיבות</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: 'התנפחות והתרוממות',
                        description: 'ריצוף מתרומם ומתנפח בגלל חדירת מים',
                        icon: '🔍'
                      },
                      {
                        title: 'כתמי רטיבות',
                        description: 'כתמים כהים וסימני מים על הריצוף',
                        icon: '💧'
                      },
                      {
                        title: 'עובש ופטריות',
                        description: 'התפתחות עובש בחיבורים ובפוגות',
                        icon: '🦠'
                      },
                      {
                        title: 'ריח לא נעים',
                        description: 'ריח טחב ועובש באזור הרטיבות',
                        icon: '👃'
                      }
                    ].map((sign, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                          {sign.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{sign.title}</h4>
                          <p className="text-gray-600">{sign.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים למניעה</h3>
                  <ul className="space-y-3">
                    {[
                      'בדיקת איטום תקופתית',
                      'טיפול מיידי בנזילות',
                      'אוורור נכון של החדרים',
                      'תחזוקה שוטפת של מערכת האינסטלציה'
                    ].map((tip, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span className="text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* מחשבון עלויות חכם */}
        <section id="cost-calculator" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מחשבון עלויות ייבוש תת רצפתי</h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* טופס חישוב */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">חשב עלות משוערת</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">גודל השטח הרטוב (במ"ר)</label>
                    <div className="relative">
                      <input
                        type="number"
                        className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        placeholder="הכנס גודל שטח"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <span className="text-gray-500">מ"ר</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">סוג הריצוף</label>
                    <select className="block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500">
                      <option>קרמיקה</option>
                      <option>פרקט</option>
                      <option>שיש</option>
                      <option>גרניט פורצלן</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">חומרת הרטיבות</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['קלה', 'בינונית', 'חמורה'].map((severity) => (
                        <button
                          key={severity}
                          className="bg-white border border-gray-300 rounded-lg py-2 px-4 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          {severity}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    חשב עלות
                  </button>
                </div>
              </div>

              {/* תוצאות והשוואה */}
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">עלות משוערת</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">טיפול מיידי</div>
                      <div className="text-3xl font-bold text-blue-600">₪2,500</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">עלות נזק עתידי</div>
                      <div className="text-3xl font-bold text-red-600">₪15,000+</div>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">חיסכון פוטנציאלי</h3>
                  <ul className="space-y-3">
                    {[
                      'מניעת נזק לריצוף - ₪8,000',
                      'מניעת נזקי עובש - ₪3,000',
                      'חיסכון בחשבון המים - ₪1,500',
                      'מניעת נזק למבנה - ₪2,500'
                    ].map((saving, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{saving}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* המומחים מסבירים */}
        <section id="experts" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המומחים מסבירים</h2>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* וידאו הסבר */}
              <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="text-gray-600">לחץ לצפייה בסרטון ההדרכה</div>
                  </div>
                </div>
              </div>

              {/* תעודות והסמכות */}
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">הסמכות ותעודות</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      {
                        title: 'תעודת מקצוע',
                        org: 'משרד העבודה',
                        year: '2023',
                        icon: '🎓'
                      },
                      {
                        title: 'הסמכת מומחה',
                        org: 'מכון התקנים',
                        year: '2022',
                        icon: '📜'
                      },
                      {
                        title: 'רישיון קבלן',
                        org: 'רשם הקבלנים',
                        year: '2021',
                        icon: '👷‍♂️'
                      },
                      {
                        title: 'תו תקן',
                        org: 'מכון התקנים',
                        year: '2023',
                        icon: '✅'
                      }
                    ].map((cert, index) => (
                      <div key={index} className="bg-white rounded-lg p-4">
                        <div className="text-2xl mb-2">{cert.icon}</div>
                        <div className="font-bold text-gray-900">{cert.title}</div>
                        <div className="text-sm text-gray-600">{cert.org}</div>
                        <div className="text-sm text-gray-500">{cert.year}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים מקצועיים</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        tip: 'זיהוי מוקדם של רטיבות',
                        description: 'בדקו סימני רטיבות ראשוניים כמו ריח או כתמים'
                      },
                      {
                        tip: 'בחירת ציוד מתאים',
                        description: 'שימוש במשאבות ייעודיות לסוג הרטיבות'
                      },
                      {
                        tip: 'תהליך ייבוש נכון',
                        description: 'ייבוש הדרגתי למניעת נזק לריצוף'
                      }
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{item.tip}</h4>
                          <p className="text-gray-600">{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* השוואת שיטות ייבוש */}
        <section id="drying-methods" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השוואת שיטות ייבוש</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-4 text-right font-bold text-gray-900">קריטריון</th>
                    <th className="px-6 py-4 text-center font-bold text-blue-600">הטכנולוגיה שלנו</th>
                    <th className="px-6 py-4 text-center font-bold text-gray-600">שיטה מסורתית</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    {
                      criterion: 'זמן ייבוש',
                      modern: { text: '3-5 ימים', icon: '⚡' },
                      traditional: { text: '14-21 ימים', icon: '🐌' }
                    },
                    {
                      criterion: 'פירוק ריצוף',
                      modern: { text: 'לא נדרש', icon: '✅' },
                      traditional: { text: 'נדרש ברוב המקרים', icon: '❌' }
                    },
                    {
                      criterion: 'עלות כוללת',
                      modern: { text: 'נמוכה יחסית', icon: '💰' },
                      traditional: { text: 'גבוהה מאוד', icon: '💸' }
                    },
                    {
                      criterion: 'יעילות הייבוש',
                      modern: { text: '98% הצלחה', icon: '📈' },
                      traditional: { text: '60-70% הצלחה', icon: '📉' }
                    },
                    {
                      criterion: 'מניעת נזקים עתידיים',
                      modern: { text: 'מניעה מלאה', icon: '🛡️' },
                      traditional: { text: 'מניעה חלקית', icon: '⚠️' }
                    }
                  ].map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-right">
                        <div className="font-medium text-gray-900">{row.criterion}</div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span>{row.modern.icon}</span>
                          <span className="text-blue-600">{row.modern.text}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span>{row.traditional.icon}</span>
                          <span className="text-gray-600">{row.traditional.text}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* מרכז ידע ומניעה */}
        <section id="knowledge-center" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מרכז ידע ומניעה</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* מדריכים ומאמרים */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">מדריכים ומאמרים</h3>
                
                <div className="space-y-4">
                  {[
                    {
                      title: 'איך למנוע רטיבות תת רצפתית?',
                      description: 'מדריך מקיף למניעת רטיבות מתחת לריצוף',
                      icon: '📚'
                    },
                    {
                      title: 'סימנים מוקדמים לרטיבות',
                      description: 'למה חשוב לזהות רטיבות בשלב מוקדם',
                      icon: '🔍'
                    },
                    {
                      title: 'תחזוקה נכונה של ריצוף',
                      description: 'טיפים לשמירה על ריצוף תקין לאורך זמן',
                      icon: '🛠️'
                    }
                  ].map((article, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-start gap-4">
                        <div className="text-2xl">{article.icon}</div>
                        <div>
                          <h4 className="font-bold text-gray-900">{article.title}</h4>
                          <p className="text-gray-600">{article.description}</p>
                          <button className="mt-2 text-blue-600 font-medium hover:text-blue-700">
                            קרא עוד →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* טיפים למניעה */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">טיפים חשובים למניעה</h3>
                
                <div className="bg-blue-50 rounded-xl p-6">
                  <ul className="space-y-4">
                    {[
                      {
                        title: 'בדיקות תקופתיות',
                        description: 'בצעו בדיקת איטום כל שנה',
                        icon: '📅'
                      },
                      {
                        title: 'תחזוקה שוטפת',
                        description: 'טפלו בנזילות מיד עם הופעתן',
                        icon: '🔧'
                      },
                      {
                        title: 'איטום מקצועי',
                        description: 'השתמשו בחומרי איטום איכותיים',
                        icon: '🛡️'
                      },
                      {
                        title: 'ניקוז תקין',
                        description: 'ודאו שמערכת הניקוז פועלת כראוי',
                        icon: '💧'
                      }
                    ].map((tip, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl">
                          {tip.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{tip.title}</h4>
                          <p className="text-gray-600">{tip.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-yellow-50 rounded-xl p-6">
                  <h4 className="font-bold text-gray-900 mb-2">💡 ידעתם?</h4>
                  <p className="text-gray-700 mb-4">
                    90% מבעיות הרטיבות התת רצפתית ניתנות למניעה על ידי תחזוקה נכונה ובדיקות תקופתיות.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* אזהרות בריאות */}
        <section id="health-warnings" className="scroll-mt-32">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">אזהרות בריאות - חשיפה לרטיבות</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* סיכונים בריאותיים */}
              <div className="space-y-6">
                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">סיכונים בריאותיים</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: 'בעיות נשימה',
                        description: 'חשיפה לעובש עלולה לגרום לקשיי נשימה ואסטמה',
                        severity: 'חמור'
                      },
                      {
                        title: 'אלרגיות',
                        description: 'תגובות אלרגיות מוגברות בשל נוכחות עובש',
                        severity: 'בינוני'
                      },
                      {
                        title: 'כאבי ראש',
                        description: 'חשיפה לרטיבות עלולה לגרום לכאבי ראש כרוניים',
                        severity: 'קל'
                      }
                    ].map((risk, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-red-600 font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-gray-900">{risk.title}</h4>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              risk.severity === 'חמור' ? 'bg-red-100 text-red-700' :
                              risk.severity === 'בינוני' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {risk.severity}
                            </span>
                          </div>
                          <p className="text-gray-600">{risk.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">אוכלוסיות בסיכון</h3>
                  <ul className="space-y-3">
                    {[
                      'תינוקות וילדים קטנים',
                      'קשישים',
                      'אנשים עם מערכת חיסון חלשה',
                      'חולי אסטמה ואלרגיות'
                    ].map((group, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-gray-700">{group}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* המלצות ופתרונות */}
              <div className="space-y-6">
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות למניעת בעיות בריאות</h3>
                  <ul className="space-y-4">
                    {[
                      {
                        title: 'טיפול מיידי',
                        description: 'טפלו ברטיבות מיד עם זיהויה למניעת התפתחות עובש',
                        icon: '⚡'
                      },
                      {
                        title: 'אוורור',
                        description: 'אווררו את הבית באופן קבוע להפחתת לחות',
                        icon: '💨'
                      },
                      {
                        title: 'ניטור',
                        description: 'בדקו באופן קבוע סימני רטיבות ועובש',
                        icon: '🔍'
                      },
                      {
                        title: 'ייעוץ רפואי',
                        description: 'פנו לרופא בהופעת תסמינים חשודים',
                        icon: '👨‍⚕️'
                      }
                    ].map((recommendation, index) => (
                      <li key={index} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl">
                          {recommendation.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{recommendation.title}</h4>
                          <p className="text-gray-600">{recommendation.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-orange-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">⚠️ חשוב לדעת</h3>
                  <p className="text-gray-700 mb-4">
                    חשיפה ממושכת לרטיבות ועובש עלולה לגרום לנזקים בריאותיים מצטברים. אל תזניחו טיפול ברטיבות!
                  </p>
                  <button className="w-full bg-orange-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-orange-700 transition-colors">
                    צור קשר לייעוץ מיידי
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
