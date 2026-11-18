"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function FaucetLeakPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "faucet-leak",
    name: "תיקון נזילה בברז",
    description: "שירות מקצועי לתיקון נזילות בברז - זמינות 24/7, הגעה מהירה ואחריות מלאה על כל העבודות",
    shortDescription: "שירות מקצועי לתיקון נזילות בברז עם אחריות מלאה",
    features: [
      "זמינות 24/7 לקריאות חירום",
      "הגעה תוך 30 דקות",
      "צוות מקצועי ומנוסה",
      "שימוש בחלקי חילוף מקוריים",
      "אחריות מלאה על כל תיקון"
    ],
    benefits: [
      "חיסכון בחשבון המים",
      "מניעת נזקי רטיבות",
      "שירות מקצועי ואמין",
      "פתרון מהיר ויעיל",
      "מחירים הוגנים ושקופים"
    ],
    priceRange: "₪₪",
    images: [
      {
        url: "/images/faucet-leak-repair.jpg",
        width: 800,
        height: 600,
        alt: "תיקון נזילה בברז על ידי אינסטלטור מקצועי"
      }
    ]
  };

  // SEO Data
  const seoData = {
    title: "תיקון נזילה בברז | מומחה אינסטלציה מוסמך 24/7 | אשף האינסטלציה",
    description: "שירות מקצועי לתיקון נזילות בברז - זמינות 24/7, הגעה תוך 30 דקות, אחריות מלאה. מומחים בתיקון כל סוגי הברזים: ברז כיור, ברז אמבטיה, ברז מטבח ועוד ✓ מחירים הוגנים ✓ שירות מקצועי",
    keywords: ["תיקון נזילה בברז", "נזילה בברז המטבח", "נזילה בברז האמבטיה", "אינסטלטור מומחה", "תיקון ברזים", "החלפת ברז", "שירותי אינסטלציה", "תיקון נזילות"],
    openGraph: {
      title: "תיקון נזילה בברז - שירות מקצועי 24/7 | אשף האינסטלציה",
      description: "מומחים בתיקון נזילות בברז - שירות מקצועי 24/7, הגעה מהירה, אחריות מלאה. התקשרו עכשיו!",
      url: "https://ashaf-d.com/plumbing/plumbing-problems/faucet-leak",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/faucet-leak-repair.jpg",
          width: 800,
          height: 600,
          alt: "תיקון נזילה בברז על ידי אינסטלטור מקצועי"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // Expert Data
  const expertData: ExpertData = {
    title: "המומחים לתיקון נזילות בברזים",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות האינסטלטורים המקצועי שלנו מתמחה בתיקון כל סוגי הנזילות בברזים, עם ידע וניסיון רב בתחום",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן נזילה בברז"
    },
    features: [
      "מומחיות בכל סוגי הברזים",
      "שימוש בציוד מתקדם",
      "זמינות 24/7",
      "הגעה מהירה",
      "אחריות מלאה"
    ],
    benefits: [
      "חיסכון בזמן וכסף",
      "מניעת נזקים עתידיים",
      "עבודה מקצועית",
      "שירות אמין",
      "תוצאות מובטחות"
    ]
  };

  // נתוני Hero Section
  const heroData: HeroData = {
    title: "תיקון מקצועי לנזילה בברז",
    subtitle: "שירות חירום 24/7",
    description: "סובלים מנזילה בברז? צוות המומחים שלנו יגיע תוך 30 דקות לתיקון מקצועי ומהיר של כל סוגי הנזילות בברזים. עם ניסיון של שנים ואחריות מלאה על כל עבודה.",
    mainImage: {
      src: "/images/faucet-leak-repair.jpg",
      alt: "תיקון נזילה בברז על ידי אינסטלטור מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "בעיות אינסטלציה", href: "/plumbing/plumbing-problems" },
      { label: "תיקון נזילה בברז", href: "/plumbing/plumbing-problems/faucet-leak" }
    ]
  };

  // נתוני Navigation
  const navigationData: NavigationItem[] = [
    { id: "symptoms", label: "סימני נזילה", href: "#symptoms" },
    { id: "faucet-types", label: "סוגי ברזים", href: "#faucet-types" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "solutions", label: "פתרונות", href: "#solutions" },
    { id: "why-us", label: "למה לבחור בנו", href: "#why-us" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "tips", label: "טיפים למניעת נזילות", href: "#tips" },
    { id: "water-savings", label: "חיסכון במים", href: "#water-savings" },
    { id: "standards", label: "תקנים ותקנות", href: "#standards" },
    { id: "stats", label: "נתונים מעניינים", href: "#stats" },
    { id: "warranty", label: "אחריות ותעודות", href: "#warranty" },
    { id: "promotions", label: "מבצעים מיוחדים", href: "#promotions" }
  ];

  // נתוני Main Title
  const mainTitleData: MainTitleData = {
    title: "פתרון מקצועי לכל סוגי הנזילות בברזים",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים פתרון מקיף לכל סוגי הנזילות בברזים, כולל איתור מקור הנזילה, תיקון מקצועי והחלפת חלקים במידת הצורך"
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן עיקרי */}
      <div className="space-y-12">
        {/* סקשן 1: סימני נזילה */}
        <section id="symptoms" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">סימנים לנזילה בברז - איך לזהות את הבעיה?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">טפטוף מתמשך</h3>
                  <p className="text-gray-600">טפטוף קבוע מהברז גם כשהוא סגור לחלוטין</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">רטיבות מסביב לברז</h3>
                  <p className="text-gray-600">סימני רטיבות או חלודה בבסיס הברז</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">רעשים חריגים</h3>
                  <p className="text-gray-600">צלילים חריגים בזמן הפעלת הברז</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">שינויים בלחץ המים</h3>
                  <p className="text-gray-600">ירידה פתאומית בלחץ המים מהברז</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת סוגי ברזים */}
        <section id="faucet-types" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך סוגי ברזים - איך לבחור את הברז המתאים?</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 text-right font-bold text-blue-800 border-b">סוג הברז</th>
                  <th className="p-4 text-right font-bold text-blue-800 border-b">יתרונות</th>
                  <th className="p-4 text-right font-bold text-blue-800 border-b">חסרונות</th>
                  <th className="p-4 text-right font-bold text-blue-800 border-b">מחיר ממוצע</th>
                  <th className="p-4 text-right font-bold text-blue-800 border-b">אורך חיים צפוי</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-semibold">ברז פרח</div>
                    <div className="text-sm text-gray-600">הנפוץ ביותר בכיורים</div>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• קל להתקנה</li>
                      <li>• מחיר משתלם</li>
                      <li>• מגוון עיצובים</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• שחיקה מהירה יותר</li>
                      <li>• פחות יציב</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-600">₪200-500</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-600">5-8 שנים</div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-semibold">ברז נשלף</div>
                    <div className="text-sm text-gray-600">פופולרי במטבחים</div>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• גמישות מקסימלית</li>
                      <li>• נוח לשימוש</li>
                      <li>• מודרני</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• יקר יותר</li>
                      <li>• תחזוקה מורכבת</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-600">₪600-1,200</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-600">8-12 שנים</div>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-semibold">ברז סוללה</div>
                    <div className="text-sm text-gray-600">נפוץ באמבטיות</div>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• שליטה מדויקת</li>
                      <li>• עמידות גבוהה</li>
                      <li>• קל לתחזוקה</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• התקנה מורכבת</li>
                      <li>• מחיר גבוה</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-600">₪800-1,500</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-600">10-15 שנים</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <h3 className="font-semibold text-blue-800 mb-2">טיפ מקצועי</h3>
            <p className="text-gray-600">בחירת הברז המתאים יכולה לחסוך כסף רב בטווח הארוך. מומלץ להשקיע בברז איכותי מלכתחילה ולהימנע מתיקונים תכופים.</p>
          </div>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency" className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך חירום - מה עושים כשיש נזילה?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg">צעדים מיידיים</h3>
                </div>
                <ol className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-600">1.</span>
                    <span>סגרו מיד את ברז המים הראשי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-600">2.</span>
                    <span>פתחו את הברז הנוזל לניקוז המים שנותרו</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-red-600">3.</span>
                    <span>נגבו את האזור ומנעו נזק למשטחים</span>
                  </li>
                </ol>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg">בדיקות מהירות</h3>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדקו אם הנזילה מגיעה מהברז עצמו או מהחיבורים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-yellow-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>צלמו את הנזילה לתיעוד ולהתייעצות עם האינסטלטור</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-4 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg">פתרונות זמניים</h3>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>הדקו את החיבורים בעדינות עם מפתח ברגים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>השתמשו בטפלון לאיטום זמני של הברגות</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg">מתי להתקשר למומחה?</h3>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>כשהנזילה ממשיכה למרות הידוק החיבורים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>כשיש חשש לנזק למבנה או לרכוש</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-red-50 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <h3 className="font-bold text-lg text-red-800">חשוב לזכור!</h3>
            </div>
            <p className="text-gray-700">אל תנסו לבצע תיקונים מורכבים בעצמכם. טיפול לא מקצועי עלול להחמיר את הבעיה ולגרום לנזקים יקרים. במקרה של ספק, תמיד עדיף להתייעץ עם איש מקצוע.</p>
          </div>
        </section>

        {/* סקשן 3: פתרונות */}
        <section id="solutions" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">הפתרונות שלנו לנזילות בברז</h2>
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">איתור מקור הנזילה</h3>
                <p className="text-gray-600">בדיקה מקיפה לאיתור מדויק של מקור הנזילה והערכת היקף הנזק</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">תיקון מקצועי</h3>
                <p className="text-gray-600">תיקון הנזילה תוך שימוש בחלקים מקוריים ואיכותיים</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl">
              <div className="p-3 bg-blue-100 rounded-lg">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">החלפת ברז במידת הצורך</h3>
                <p className="text-gray-600">במקרים של בלאי משמעותי, נמליץ על החלפת הברז לחדש</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="why-us" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg text-white">
          <h2 className="text-2xl font-bold mb-6 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="font-semibold mb-2">זמינות מיידית</h3>
              <p className="text-blue-100">הגעה תוך 30 דקות</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💪</div>
              <h3 className="font-semibold mb-2">מקצועיות</h3>
              <p className="text-blue-100">צוות מוסמך ומנוסה</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🛡️</div>
              <h3 className="font-semibold mb-2">אחריות מלאה</h3>
              <p className="text-blue-100">על כל העבודות</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💰</div>
              <h3 className="font-semibold mb-2">מחיר הוגן</h3>
              <p className="text-blue-100">ללא הפתעות</p>
            </div>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="צריכים אינסטלטור מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
          variant="dark"
        />

        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">כמה עולה תיקון נזילה בברז?</h3>
              <p className="text-gray-600">המחיר משתנה בהתאם לסוג הנזילה והתיקון הנדרש. אנו מספקים הערכת מחיר מדויקת לאחר בדיקה ראשונית.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">כמה זמן לוקח תיקון נזילה?</h3>
              <p className="text-gray-600">רוב התיקונים מתבצעים תוך 30-60 דקות, תלוי בסוג הנזילה ומורכבות התיקון.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">האם כדאי להחליף ברז ישן?</h3>
              <p className="text-gray-600">במקרים של בלאי משמעותי או נזילות חוזרות, החלפת הברז עשויה להיות הפתרון הכלכלי ביותר לטווח הארוך.</p>
            </div>
          </div>
        </section>

        {/* סקשן 6: טיפים */}
        <section id="tips" className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים למניעת נזילות</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-xl shadow-md">
              <h3 className="font-semibold text-gray-900 mb-2">תחזוקה שוטפת</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  בדיקה תקופתית של אטמי הברז
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  ניקוי קבוע של אבנית
                </li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-md">
              <h3 className="font-semibold text-gray-900 mb-2">שימוש נכון</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  הימנעות מהפעלת כוח מוגזם
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  סגירה עדינה של הברז
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חיסכון במים */}
        <section id="water-savings" className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">חיסכון במים - כמה עולה לכם הנזילה?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-blue-800 mb-4">נתוני בזבוז מים שנתי</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">טפטוף קל</span>
                    <span className="font-bold text-blue-600">כ-6,000 ליטר</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">נזילה בינונית</span>
                    <span className="font-bold text-blue-600">כ-20,000 ליטר</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-gray-700">נזילה חזקה</span>
                    <span className="font-bold text-blue-600">כ-60,000 ליטר</span>
                  </div>
                </div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-blue-800 mb-4">עלות כספית שנתית</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-700">טפטוף קל</span>
                    <span className="font-bold text-green-600">כ-150 ₪</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-700">נזילה בינונית</span>
                    <span className="font-bold text-green-600">כ-500 ₪</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-700">נזילה חזקה</span>
                    <span className="font-bold text-green-600">כ-1,500 ₪</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl shadow-md">
                <h3 className="text-xl font-bold text-blue-800 mb-4">השפעה סביבתית</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <svg className="w-6 h-6 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900">חיסכון באנרגיה</h4>
                      <p className="text-sm text-gray-600">נזילות גורמות לבזבוז אנרגיה בשאיבת והובלת מים</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <svg className="w-6 h-6 text-green-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-900">מניעת בזבוז משאבים</h4>
                      <p className="text-sm text-gray-600">חיסכון במים מסייע בשמירה על משאבי הטבע</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-600 to-green-600 p-5 rounded-xl shadow-md text-white">
                <h3 className="text-xl font-bold mb-4">ידעתם?</h3>
                <p className="mb-4">נזילה קטנה של טיפה בשנייה מבזבזת כ-6,000 ליטר מים בשנה - כמות המספיקה ל:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-2xl">🚿</span>
                    <span>60 מקלחות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-2xl">🌳</span>
                    <span>השקיית גינה במשך חודשיים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-2xl">🧺</span>
                    <span>100 מחזורי כביסה</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="standards" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקנים ותקנות באינסטלציה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  תקן ישראלי לברזים
                </h3>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-1">•</span>
                      <span className="text-gray-700">תקן 1347 - דרישות בטיחות ובדיקות לברזי מים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-1">•</span>
                      <span className="text-gray-700">תקן 5452 - בדיקת מוצרים הבאים במגע עם מי שתייה</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  דרישות התקנה
                </h3>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-1">•</span>
                      <span className="text-gray-700">חובת שימוש בחומרים העומדים בתקן הישראלי</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold text-blue-600 mt-1">•</span>
                      <span className="text-gray-700">התקנה על ידי בעל מקצוע מוסמך בלבד</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-50 p-5 rounded-xl">
                <h3 className="text-xl font-bold text-blue-800 mb-4">חשיבות העמידה בתקנים</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">בטיחות המשתמש</h4>
                      <p className="text-sm text-gray-600">הגנה מפני חומרים מזיקים ותקלות בטיחותיות</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">איכות המים</h4>
                      <p className="text-sm text-gray-600">שמירה על איכות מי השתייה ומניעת זיהומים</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">חיסכון לטווח ארוך</h4>
                      <p className="text-sm text-gray-600">מניעת נזקים ותקלות עתידיות</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-50 p-5 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl font-bold text-gray-900">אזהרה חשובה</h3>
                </div>
                <p className="text-gray-700">שימוש בברזים שאינם עומדים בתקן עלול לגרום לנזקים בריאותיים ובטיחותיים. תמיד יש לוודא שהמוצר נושא תו תקן ישראלי.</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 7: סטטיסטיקות */}
        <section id="stats" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-blue-800 mb-6">נתונים מעניינים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">15,000+</div>
              <p className="text-gray-600">ברזים תוקנו</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">98%</div>
              <p className="text-gray-600">לקוחות מרוצים</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">30</div>
              <p className="text-gray-600">דקות זמן הגעה ממוצע</p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אחריות ותעודות */}
        <section id="warranty" className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-blue-800 mb-6">אחריות ותעודות הסמכה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">תעודות והסמכות</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <span className="text-2xl">📜</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">רישיון משרד העבודה</h4>
                      <p className="text-sm text-gray-600">הסמכה רשמית לעבודות אינסטלציה</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <span className="text-2xl">🏆</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">תו תקן ISO 9001</h4>
                      <p className="text-sm text-gray-600">עמידה בתקני איכות בינלאומיים</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <span className="text-2xl">⭐</span>
                    <div>
                      <h4 className="font-semibold text-gray-900">דירוג Google 4.87</h4>
                      <p className="text-sm text-gray-600">מתוך למעלה מ-782 ביקורות</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-5 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">האחריות שלנו</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">אחריות על כל עבודה</h4>
                    <ul className="space-y-2 text-gray-600 text-sm">
                      <li className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        6 חודשי אחריות על תיקונים
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        שנה אחריות על התקנות חדשות
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        אחריות יצרן על חלקי חילוף
                      </li>
                    </ul>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">התחייבות לשירות</h4>
                    <p className="text-sm text-gray-600">אנו מתחייבים לספק את השירות המקצועי והאמין ביותר, עם שקיפות מלאה ומחירים הוגנים</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מבצעים עונתיים */}
        <section id="promotions" className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-blue-800">מבצעים מיוחדים</h2>
            <div className="px-4 py-2 bg-red-100 text-red-600 rounded-lg font-bold text-sm animate-pulse">
              מוגבל בזמן!
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
                <h3 className="text-xl font-bold mb-2">מבצע חורף</h3>
                <p className="text-sm opacity-90">הגנה מפני נזילות בחורף</p>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-blue-600 mb-2">20% הנחה</div>
                <p className="text-gray-600 text-sm mb-4">על בדיקת מערכת האינסטלציה המלאה</p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    בדיקת כל הברזים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    איתור נזילות
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    דוח מצב מפורט
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-green-600 to-green-700 p-4 text-white">
                <h3 className="text-xl font-bold mb-2">חבילת פרימיום</h3>
                <p className="text-sm opacity-90">שדרוג מערכת מלא</p>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-green-600 mb-2">15% הנחה</div>
                <p className="text-gray-600 text-sm mb-4">על החלפת ברזים ישנים לחדשים</p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    ברזים איכותיים
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    התקנה מקצועית
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אחריות מורחבת
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 text-white">
                <h3 className="text-xl font-bold mb-2">חבילת בסיס</h3>
                <p className="text-sm opacity-90">תיקון נזילות מהיר</p>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-purple-600 mb-2">10% הנחה</div>
                <p className="text-gray-600 text-sm mb-4">על קריאת שירות ראשונה</p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    הגעה מהירה
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    אבחון מקצועי
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    תיקון במקום
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-yellow-100 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="font-bold text-lg text-yellow-800">המבצעים בתוקף עד סוף החודש!</h3>
            </div>
            <p className="text-gray-700">התקשרו עכשיו לקבלת ייעוץ חינם והצעת מחיר משתלמת</p>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-lg text-white text-center">
          <h2 className="text-3xl font-bold mb-4">סובלים מנזילה בברז?</h2>
          <p className="text-xl mb-6">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
          <a href="tel:+972524516082" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors">
            התקשרו עכשיו
          </a>
        </section>
      </div>
    </PlumberLayout>
  );
}
