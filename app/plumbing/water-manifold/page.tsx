"use client";
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function WaterManifoldPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "water-manifold-installation",
    name: "התקנה ותיקון חנוכיות מים",
    description: "שירות מקצועי להתקנה, תיקון והחלפת חנוכיות מים בדירות ובבניינים. מומחים בהתקנת חנוכיות מים, פתרון נזילות וטיפול בלחץ מים.",
    shortDescription: "התקנה ותיקון מקצועי של חנוכיות מים",
    features: [
      "התקנת חנוכיית מים חדשה",
      "תיקון נזילות וחלקים פגומים",
      "החלפת חנוכיית מים ישנה",
      "כיול לחץ מים",
      "שירות חירום 24/7"
    ],
    benefits: [
      "שליטה מלאה על אספקת המים",
      "חיסכון בעלויות תחזוקה",
      "מניעת נזקי מים",
      "שירות מקצועי ואמין"
    ],
    priceRange: "₪₪",
    images: [
      {
        url: "/images/water-manifold-main.jpg",
        alt: "התקנת חנוכיית מים מקצועית",
        width: 800,
        height: 600
      }
    ]
  };

  // SEO Data
  const seoData = {
    title: "חנוכיית מים | התקנה ותיקון מקצועי | אשף האינסטלציה",
    description: "שירות מקצועי להתקנה, תיקון והחלפת חנוכיות מים בדירות ובבניינים. מומחים בהתקנת חנוכיות מים, פתרון נזילות וטיפול בלחץ מים. זמינים 24/7 בפריסה ארצית ✓ מחירים הוגנים ✓ שירות מהיר ✓",
    keywords: ["חנוכיית מים", "התקנת חנוכיית מים", "תיקון חנוכיית מים", "החלפת חנוכיית מים", "נזילה בחנוכיית מים", "אינסטלטור חנוכיית מים", "מחיר חנוכיית מים"],
    openGraph: {
      title: "התקנה ותיקון חנוכיות מים - שירות מקצועי ואמין",
      description: "שירות מקצועי להתקנה ותיקון חנוכיות מים. מומחים עם ניסיון רב, זמינים 24/7, מחירים הוגנים ושירות מהיר.",
      url: "https://ashaf-d.com/plumbing/water-manifold",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/water-manifold-main.jpg",
          width: 800,
          height: 600,
          alt: "התקנת חנוכיית מים מקצועית"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // Hero Section Data
  const heroData: HeroData = {
    title: "התקנה ותיקון חנוכיות מים",
    subtitle: "שירות מקצועי 24/7",
    description: "מומחים בהתקנה, תיקון והחלפת חנוכיות מים בדירות ובבניינים. עם ניסיון של שנים ומאות לקוחות מרוצים.",
    mainImage: {
      src: "/images/water-manifold-hero.jpg",
      alt: "התקנת חנוכיית מים מקצועית"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "חנוכיית מים", href: "/plumbing/water-manifold" }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים לחנוכיות מים",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בכל סוגי חנוכיות המים, עם ידע וניסיון רב בתחום",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקין חנוכיית מים"
    },
    features: [
      "מומחיות בכל סוגי חנוכיות המים",
      "זמינות 24/7 לקריאות דחופות",
      "צוות מקצועי ומיומן",
      "שירות מהיר ואדיב"
    ],
    benefits: [
      "שירות מקצועי ואמין",
      "אחריות על כל העבודות",
      "מחירים הוגנים",
      "זמינות גבוהה"
    ]
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    { id: "problems", label: "בעיות נפוצות", href: "#problems" },
    { id: "comparison", label: "השוואת מחירים", href: "#comparison" },
    { id: "regulations", label: "חוקים ותקנות", href: "#regulations" },
    { id: "environment", label: "חיסכון וסביבה", href: "#environment" },
    { id: "guide", label: "מדריך בחירה", href: "#guide" },
    { id: "warranty", label: "אחריות ושירות", href: "#warranty" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "gallery", label: "גלריה", href: "#gallery" },
    { id: "areas", label: "אזורי שירות", href: "#areas" }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "שירות מקצועי לחנוכיות מים",
    subtitle: "התקנה, תיקון והחלפה",
    description: "אנחנו מספקים שירות מקיף לכל סוגי חנוכיות המים, כולל התקנה, תיקון, החלפה ותחזוקה שוטפת. הצוות המקצועי שלנו זמין 24/7 לכל קריאה."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן הדף */}
      <div className="space-y-12 md:space-y-16">
        {/* סקשן 1: מידע כללי על חנוכיות מים */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">חנוכיית מים - מה זה ולמה זה חשוב?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed">
              חנוכיית מים היא מערכת חלוקת מים מרכזית בבניין או בדירה, המאפשרת שליטה מלאה על אספקת המים לכל הדירות או לכל החדרים. 
              המערכת מורכבת ממספר ברזים המחוברים למערכת צנרת מרכזית, ומאפשרת ניתוק אספקת המים באופן נקודתי במקרה של תקלה או טיפול.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">יתרונות חנוכיית מים</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    <span>שליטה מלאה על אספקת המים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    <span>חיסכון בעלויות תחזוקה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    <span>מניעת נזקי מים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-900 mb-4">למה לבחור בנו?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>ניסיון של שנים בתחום</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>צוות מקצועי ומיומן</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>אחריות מלאה על העבודה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: שירותים */}
        <section id="services" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">השירותים שלנו</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🔧</div>
              <h3 className="text-xl font-semibold mb-3">התקנת חנוכיית מים</h3>
              <p className="text-gray-600">התקנה מקצועית של חנוכיות מים חדשות, כולל ייעוץ לבחירת המערכת המתאימה ביותר</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🛠️</div>
              <h3 className="text-xl font-semibold mb-3">תיקון נזילות</h3>
              <p className="text-gray-600">איתור ותיקון נזילות בחנוכיית המים, כולל החלפת אטמים וחלקים פגומים</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🔄</div>
              <h3 className="text-xl font-semibold mb-3">החלפת חנוכיית מים</h3>
              <p className="text-gray-600">החלפת חנוכיות מים ישנות או פגומות במערכות חדשות ואיכותיות</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: בעיות נפוצות ופתרונן */}
        <section id="problems" className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">בעיות נפוצות בחנוכיות מים ופתרונן</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-100 rounded-lg">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">נזילות ודליפות</h3>
                    <p className="text-gray-600 mb-3">נזילות בחיבורים או באטמים הן בעיה נפוצה שעלולה לגרום לנזק משמעותי</p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">פתרון מומלץ:</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>בדיקת אטמים והחלפתם במידת הצורך</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>הידוק חיבורים רופפים</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>בדיקת תקינות הברזים</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-100 rounded-lg">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">לחץ מים נמוך</h3>
                    <p className="text-gray-600 mb-3">לחץ מים נמוך יכול לנבוע ממספר גורמים ולהשפיע על איכות החיים</p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">פתרון מומלץ:</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>ניקוי מסנני מים</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>בדיקת ווסת לחץ</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>איתור חסימות בצנרת</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-yellow-100 rounded-lg">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">רעשים חריגים</h3>
                    <p className="text-gray-600 mb-3">רעשי נקישות או שריקות מהמערכת יכולים להעיד על בעיות שונות</p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">פתרון מומלץ:</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>בדיקת אוויר בצנרת</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>כיוון לחץ מים</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>חיזוק תפסני צנרת</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">קורוזיה וחלודה</h3>
                    <p className="text-gray-600 mb-3">קורוזיה יכולה לפגוע בתפקוד המערכת ולגרום לנזילות</p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">פתרון מומלץ:</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>החלפת חלקים פגומים</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>טיפול נגד חלודה</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span>התקנת מערכת סינון</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מחירים וסוגים */}
        <section id="comparison" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">השוואת סוגי חנוכיות מים</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right font-semibold">סוג חנוכיית מים</th>
                  <th className="p-4 text-right font-semibold">מחיר משוער</th>
                  <th className="p-4 text-right font-semibold">יתרונות</th>
                  <th className="p-4 text-right font-semibold">חסרונות</th>
                  <th className="p-4 text-right font-semibold">מומלץ עבור</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium">חנוכיית מים בסיסית</div>
                    <div className="text-sm text-gray-500">דגם סטנדרטי</div>
                  </td>
                  <td className="p-4">₪800-1,200</td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>• מחיר משתלם</li>
                      <li>• קל לתחזוקה</li>
                      <li>• זמין במלאי</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>• פחות עמיד</li>
                      <li>• אפשרויות מוגבלות</li>
                    </ul>
                  </td>
                  <td className="p-4">דירות קטנות ובתים פרטיים</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium">חנוכיית מים מקצועית</div>
                    <div className="text-sm text-gray-500">דגם משופר</div>
                  </td>
                  <td className="p-4">₪1,500-2,500</td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>• איכות גבוהה</li>
                      <li>• עמידות משופרת</li>
                      <li>• אפשרויות מתקדמות</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>• מחיר גבוה יותר</li>
                      <li>• התקנה מורכבת</li>
                    </ul>
                  </td>
                  <td className="p-4">בניינים משותפים ועסקים</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium">חנוכיית מים חכמה</div>
                    <div className="text-sm text-gray-500">דגם מתקדם</div>
                  </td>
                  <td className="p-4">₪3,000-5,000</td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>• בקרה חכמה</li>
                      <li>• התראות בזמן אמת</li>
                      <li>• חיסכון במים</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      <li>• מחיר גבוה</li>
                      <li>• דורש תחזוקה מקצועית</li>
                    </ul>
                  </td>
                  <td className="p-4">פרויקטים יוקרתיים ומבני ציבור</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">* המחירים המוצגים הם להערכה בלבד וכוללים התקנה בסיסית. המחיר הסופי תלוי בגורמים נוספים כגון מורכבות ההתקנה, תנאי השטח וצרכים מיוחדים.</p>
          </div>
        </section>

        {/* סקשן חדש: חוקים ותקנות */}
        <section id="regulations" className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">חוקים ותקנות בהתקנת חנוכיות מים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-indigo-100 rounded-lg">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">תקן ישראלי</h3>
                    <p className="text-gray-600 mb-3">התקנת חנוכיית מים חייבת לעמוד בתקן הישראלי 1205 למערכות שרברבות</p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-indigo-500">•</span>
                        <span>עמידה בדרישות בטיחות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-indigo-500">•</span>
                        <span>שימוש בחומרים מאושרים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-indigo-500">•</span>
                        <span>התקנה על ידי בעל מקצוע מוסמך</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">דרישות בנייה</h3>
                    <p className="text-gray-600 mb-3">התקנת חנוכיית מים בבניין משותף דורשת עמידה בתקנות הבנייה</p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">•</span>
                        <span>אישור ועד הבית</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">•</span>
                        <span>התאמה לתשתיות הבניין</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-blue-500">•</span>
                        <span>נגישות לתחזוקה</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">אישורים נדרשים</h3>
                    <p className="text-gray-600 mb-3">רשימת האישורים הנדרשים להתקנת חנוכיית מים</p>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>רישיון עבודה מקצועי</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>אישור מהנדס אינסטלציה</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>אישור בטיחות</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-100 to-blue-50 p-6 rounded-xl">
                <h3 className="text-lg font-semibold mb-4">חשוב לדעת!</h3>
                <div className="space-y-4 text-gray-700">
                  <p>• כל התקנה חייבת להתבצע על ידי אינסטלטור מוסמך בעל רישיון</p>
                  <p>• יש לשמור על מרחקי בטיחות מחיבורי חשמל</p>
                  <p>• נדרשת בדיקת תקינות שנתית</p>
                  <p>• חובה לתעד את כל העבודות והבדיקות</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חיסכון וסביבה */}
        <section id="environment" className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">חיסכון וסביבה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">💧</div>
              <h3 className="text-xl font-semibold mb-3">חיסכון במים</h3>
              <div className="space-y-4">
                <p className="text-gray-600">חנוכיית מים מודרנית מאפשרת שליטה מדויקת על צריכת המים ומניעת בזבוז</p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">יתרונות:</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>חיסכון של עד 30% בצריכת המים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>מניעת נזילות ודליפות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>בקרת לחץ מים חכמה</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-3">איכות הסביבה</h3>
              <div className="space-y-4">
                <p className="text-gray-600">שימוש בחנוכיית מים חדישה תורם לשמירה על הסביבה ומשאבי הטבע</p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">תרומה לסביבה:</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>הפחתת פליטת פחמן</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>שימוש בחומרים ידידותיים לסביבה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>מניעת זיהום מי תהום</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="text-3xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-3">חיסכון כלכלי</h3>
              <div className="space-y-4">
                <p className="text-gray-600">התקנת חנוכיית מים חכמה מובילה לחיסכון משמעותי בהוצאות המים והתחזוקה</p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">חיסכון בעלויות:</h4>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>הפחתת חשבון המים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>מניעת נזקי רטיבות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      <span>הארכת חיי המערכת</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-gradient-to-r from-green-100 to-green-50 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">טיפים לחיסכון במים</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">בדיקות תקופתיות:</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">1.</span>
                    <span>בדיקת נזילות חודשית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">2.</span>
                    <span>כיול מדי מים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">3.</span>
                    <span>ניקוי מסננים</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">המלצות לשימוש:</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">1.</span>
                    <span>התקנת חסכמים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">2.</span>
                    <span>כיוון לחץ מים אופטימלי</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">3.</span>
                    <span>שימוש במערכת בקרה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בחירה */}
        <section id="guide" className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מדריך לבחירת חנוכיית מים</h2>
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-xl font-semibold mb-4">שלבים לבחירה נכונה</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-semibold">1</div>
                    <div>
                      <h4 className="font-medium mb-2">הערכת צרכים</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li>• גודל הנכס</li>
                        <li>• מספר נקודות מים</li>
                        <li>• דרישות לחץ מים</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-semibold">2</div>
                    <div>
                      <h4 className="font-medium mb-2">תקציב</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li>• עלות המערכת</li>
                        <li>• עלות ההתקנה</li>
                        <li>• תחזוקה שוטפת</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-semibold">3</div>
                    <div>
                      <h4 className="font-medium mb-2">תנאי השטח</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li>• מיקום ההתקנה</li>
                        <li>• נגישות לתחזוקה</li>
                        <li>• תשתיות קיימות</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-semibold">4</div>
                    <div>
                      <h4 className="font-medium mb-2">תכונות נדרשות</h4>
                      <ul className="text-gray-600 space-y-2">
                        <li>• אפשרויות בקרה</li>
                        <li>• חומרי בנייה</li>
                        <li>• אפשרויות הרחבה</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl mb-4">🏠</div>
                <h4 className="text-lg font-semibold mb-3">לדירות פרטיות</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>חנוכיית מים קומפקטית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>2-4 יציאות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>התקנה פשוטה</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl mb-4">🏢</div>
                <h4 className="text-lg font-semibold mb-3">לבניינים משותפים</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>חנוכיית מים מורחבת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>6-12 יציאות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>מערכת בקרה מתקדמת</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-3xl mb-4">🏭</div>
                <h4 className="text-lg font-semibold mb-3">למבני תעשייה</h4>
                <ul className="text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>חנוכיית מים תעשייתית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>12+ יציאות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-purple-500">•</span>
                    <span>עמידות גבוהה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אחריות ושירות */}
        <section id="warranty" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אחריות ושירות</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">חבילת אחריות מקיפה</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">אחריות על העבודה</h4>
                      <p className="text-gray-600">אחריות מלאה על טיב העבודה למשך שנה מיום ההתקנה</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">אחריות יצרן</h4>
                      <p className="text-gray-600">אחריות על כל החלקים והרכיבים בהתאם לתנאי היצרן</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">שירות חירום</h4>
                      <p className="text-gray-600">זמינות 24/7 לקריאות חירום ותקלות דחופות</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4">הטבות ללקוחות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    <span>בדיקת תקינות שנתית חינם</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    <span>10% הנחה על חלקי חילוף</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">✓</span>
                    <span>קדימות בתור לקריאות שירות</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">שירותי תחזוקה</h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">תחזוקה מונעת</h4>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>בדיקות תקופתיות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>ניקוי מסננים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>כיול ברזים</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">תיקונים</h4>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>החלפת חלקים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>תיקון נזילות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">•</span>
                        <span>שדרוג מערכות</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">תמיכה טכנית</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">מוקד תמיכה טלפוני</p>
                      <p className="text-gray-600">זמין 24/7 לפתרון בעיות</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h2v4l.586-.586z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium">ייעוץ מקצועי</p>
                      <p className="text-gray-600">מומחים זמינים לכל שאלה</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">תהליך העבודה שלנו</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1</span>
              </div>
              <h3 className="font-semibold mb-2">פנייה ראשונית</h3>
              <p className="text-gray-600 text-sm">יצירת קשר וקבלת הצעת מחיר ראשונית</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2</span>
              </div>
              <h3 className="font-semibold mb-2">בדיקה מקצועית</h3>
              <p className="text-gray-600 text-sm">הגעה לשטח ובדיקת המערכת</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3</span>
              </div>
              <h3 className="font-semibold mb-2">ביצוע העבודה</h3>
              <p className="text-gray-600 text-sm">התקנה או תיקון מקצועי</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">4</span>
              </div>
              <h3 className="font-semibold mb-2">בדיקה סופית</h3>
              <p className="text-gray-600 text-sm">בדיקת תקינות ומתן אחריות</p>
            </div>
          </div>
        </section>

        {/* סקשן 4: שאלות נפוצות */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="צריכים אינסטלטור מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
          variant="dark"
        />

        <section id="faq" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">שאלות נפוצות</h2>
          <div className="space-y-4">
            <details className="bg-white p-4 rounded-lg">
              <summary className="font-semibold cursor-pointer">מה העלות של התקנת חנוכיית מים?</summary>
              <p className="mt-2 text-gray-600">העלות משתנה בהתאם לסוג המערכת והמורכבות של ההתקנה. אנחנו מציעים הצעות מחיר תחרותיות ושקופות.</p>
            </details>
            <details className="bg-white p-4 rounded-lg">
              <summary className="font-semibold cursor-pointer">כמה זמן לוקחת ההתקנה?</summary>
              <p className="mt-2 text-gray-600">התקנה סטנדרטית אורכת בין 2-4 שעות, תלוי במורכבות העבודה ובתנאי השטח.</p>
            </details>
            <details className="bg-white p-4 rounded-lg">
              <summary className="font-semibold cursor-pointer">האם אתם נותנים אחריות?</summary>
              <p className="mt-2 text-gray-600">כן, אנחנו מעניקים אחריות מלאה על כל העבודות שלנו, כולל אחריות יצרן על החלקים.</p>
            </details>
          </div>
        </section>

        {/* סקשן 5: גלריית עבודות */}
        <section id="gallery" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">גלריית עבודות</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* כאן יבואו תמונות של עבודות קודמות */}
          </div>
        </section>

        {/* סקשן 6: המלצות לקוחות */}
        <section id="testimonials" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">מה הלקוחות אומרים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2 text-gray-600">לפני שבוע</div>
              </div>
              <p className="text-gray-700 mb-4">"שירות מעולה ומקצועי. הגיעו בזמן, עבדו נקי ומסודר, והמחיר היה הוגן."</p>
              <div className="font-semibold">- דני כהן, חיפה</div>
            </div>
            {/* עוד המלצות */}
          </div>
        </section>

        {/* סקשן 7: אזורי שירות */}
        <section id="areas" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אזורי שירות</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <h3 className="font-semibold">חיפה</h3>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <h3 className="font-semibold">קריות</h3>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <h3 className="font-semibold">נשר</h3>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <h3 className="font-semibold">טירת כרמל</h3>
            </div>
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">צור קשר</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="mb-4">צריכים עזרה עם חנוכיית המים? אנחנו כאן בשבילכם!</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>052-4516082</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>danino93@gmail.com</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <form onSubmit={handleInlineLeadSubmit} className="space-y-4" role="form" aria-label="טופס יצירת קשר">
                <div>
                  <label htmlFor="fullname" className="sr-only">שם מלא</label>
                  <input 
                    type="text" 
                    id="fullname"
                    placeholder="שם מלא" 
                    className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">טלפון</label>
                  <input 
                    type="tel" 
                    id="phone"
                    placeholder="טלפון" 
                    className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70"
                    aria-required="true"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">הודעה</label>
                  <textarea 
                    id="message"
                    placeholder="הודעה" 
                    rows={4} 
                    className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70"
                    aria-required="true"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
                  aria-label="שלח טופס"
                >
                  שלח
                </button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </form>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
