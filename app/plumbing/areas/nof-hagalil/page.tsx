"use client";

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function NofHagalilPlumberPage() {
  const serviceInfo: ServiceInfo = {
    id: "plumber-nof-hagalil",
    name: "שירותי אינסטלציה בנוף הגליל",
    description: "שירותי אינסטלציה מקצועיים בנוף הגליל והסביבה. זמינות 24/7, הגעה מהירה, ומחירים הוגנים.",
    priceRange: "₪₪",
    images: [{
      url: "/images/plumber-nof-hagalil-hero.jpg",
      width: 1200,
      height: 800,
      alt: "שירותי אינסטלציה מקצועיים בנוף הגליל"
    }],
    features: [
      "מומחיות מקצועית",
      "שירות מהיר ואמין",
      "ציוד מתקדם",
      "אחריות מלאה"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "שירות מקצועי"
    ]
  };

  const cityInfo: CityInfo = {
    id: "nof-hagalil",
    name: "נוף הגליל",
    nameInEnglish: "Nof HaGalil",
    region: "צפון",
    description: "נוף הגליל היא עיר במחוז הצפון, הממוקמת בגליל התחתון. העיר מציעה שירותים מקצועיים ואיכותיים לתושביה.",
    coordinates: {
      latitude: 32.7225,
      longitude: 35.3354
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בנוף הגליל | שירות 24/7 | הגעה מהירה",
    description: "תקלת אינסטלציה בנוף הגליל? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      "אינסטלטור בנוף הגליל",
      "שירותי אינסטלציה בנוף הגליל",
      "פתיחת סתימות בנוף הגליל",
      "תיקון נזילות בנוף הגליל",
      "החלפת צנרת בנוף הגליל",
      "ביובית בנוף הגליל"
    ],
    openGraph: {
      title: "אינסטלטור בנוף הגליל | שירות 24/7 | הגעה מהירה",
      description: "תקלת אינסטלציה בנוף הגליל? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      image: "/images/plumber-nof-hagalil.jpg",
      url: "https://ashaf-d.com/plumbing/areas/nof-hagalil"
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/nof-hagalil",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בנוף הגליל",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "שירות אינסטלציה מקצועי בנוף הגליל — שכונת ספיר, מצפה ואזורי המגורים החדשים. בניינים מתקופת הקמת העיר דורשים מומחה בצנרת ישנה. הגעה תוך 30 דקות, מחיר שקוף.",
    mainImage: {
      src: "/images/plumber-nof-hagalil-hero.jpg",
      alt: "אינסטלטור מקצועי בנוף הגליל"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "נוף הגליל", href: "/plumbing/areas/nof-hagalil" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "האינסטלטור המקצועי שלך בנוף הגליל",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות האינסטלטורים המנוסה שלנו מספק שירות מקצועי ואיכותי לכל תושבי נוף הגליל והסביבה",
    image: {
      src: "/images/plumber-nof-hagalil-expert.jpg",
      alt: "צוות האינסטלטורים שלנו בנוף הגליל"
    },
    features: [
      "מקצועיות",
      "זמינות",
      "שירות מהיר",
      "אחריות מלאה"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "שירות מקצועי"
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "אודות",
      href: "#about"
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency"
    },
    {
      id: "pricing",
      label: "מחירון",
      href: "#pricing"
    },
    {
      id: "guide",
      label: "בחירת אינסטלטור",
      href: "#guide"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "advantages",
      label: "יתרונות",
      href: "#advantages"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "testimonials",
      label: "המלצות",
      href: "#testimonials"
    },
    {
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בנוף הגליל",
    subtitle: "מענה מהיר לכל בעיות האינסטלציה",
    description: "אנחנו מספקים שירותי אינסטלציה מקצועיים בנוף הגליל והסביבה, כולל פתיחת סתימות, תיקון נזילות, החלפת צנרת ועוד. הצוות שלנו זמין 24/7 לכל קריאה."
  };

  const reviews = [
      {
        "name": "חיים מ.",
        "location": "מרכז נוף הגליל",
        "rating": 5,
        "text": "תיקון נזילה בצנרת מרכזית. הגיעו מהר, מצאו הבעיה עם ציוד מתקדם ותיקנו ביעילות."
      },
      {
        "name": "רינת ב.",
        "location": "נצרת עילית, נוף הגליל",
        "rating": 5,
        "text": "פתיחת ביוב סתום בחצות הלילה. שירות מדהים! מהירים, מקצועיים ומחיר הוגן."
      },
      {
        "name": "שמעון א.",
        "location": "הגבעה, נוף הגליל",
        "rating": 5,
        "text": "החלפת צנרת ישנה בבית. עבדו מסודר ונקי, הסבירו כל שלב. תוצאה מצוינת!"
      }
    ];

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={reviews}
    >
      {/* תוכן עשיר לקידום SEO */}
      <div className="space-y-12">
        {/* סקשן 1: אודות השירות */}
        <section id="about" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אינסטלטור מקצועי בנוף הגליל - למה לבחור בנו?</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg leading-relaxed mb-6">
              אנחנו מספקים שירותי אינסטלציה מקצועיים בנוף הגליל והסביבה כבר למעלה מ-15 שנה. הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, בעלי הסמכה רשמית ממשרד העבודה והרווחה. אנו מתמחים במתן פתרונות מקיפים לכל בעיות האינסטלציה, החל מתיקונים קטנים ועד פרויקטים מורכבים.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              הניסיון הרב שצברנו בעבודה עם תושבי נוף הגליל מאפשר לנו להכיר את המאפיינים הייחודיים של מערכות האינסטלציה באזור, כולל אתגרי מזג האוויר והתשתיות הוותיקות. אנו משתמשים בציוד המתקדם ביותר בשוק ומתעדכנים באופן שוטף בטכנולוגיות החדשות.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <ul className="list-disc mr-6 space-y-3 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  זמינות 24/7 כולל שבתות וחגים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  הגעה מהירה תוך 30 דקות לכל מקום בנוף הגליל
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  צוות מקצועי ומוסמך עם ניסיון של שנים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  שימוש בטכנולוגיות מתקדמות לאיתור נזילות
                </li>
              </ul>
              <ul className="list-disc mr-6 space-y-3 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  ציוד מתקדם ואיכותי מהמובילים בתחום
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  מחירים הוגנים ושקיפות מלאה במחירון
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  אחריות מלאה על כל העבודות שאנו מבצעים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span>
                  שירות אדיב ומקצועי ללא פשרות
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* מדריך חירום לאינסטלציה */}
        <section id="emergency" className="bg-red-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך חירום - מה לעשות במקרה של בעיית אינסטלציה?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-red-800">צעדים ראשונים</h3>
              </div>
              <ul className="list-disc mr-6 space-y-2 text-gray-700">
                <li>סגירת ברז המים הראשי</li>
                <li>ניקוי שטח מוצף</li>
                <li>צילום הנזק לביטוח</li>
                <li>התקשרות לאינסטלטור</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-red-800">ציוד חירום מומלץ</h3>
              </div>
              <ul className="list-disc mr-6 space-y-2 text-gray-700">
                <li>מפתח צנרת מתכוונן</li>
                <li>פומפה ידנית</li>
                <li>סרט איטום טפלון</li>
                <li>דלי וסמרטוטים</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-red-800">מניעת נזק נוסף</h3>
              </div>
              <ul className="list-disc mr-6 space-y-2 text-gray-700">
                <li>ניתוק חשמל באזור רטוב</li>
                <li>הרחקת חפצים יקרי ערך</li>
                <li>אוורור האזור</li>
                <li>תיעוד הנזק</li>
              </ul>
            </div>
          </div>
        </section>

        {/* השוואת מחירים וחבילות שירות */}
      <MidPageCTA
        title='צריכים אינסטלטור בנוף הגליל?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="pricing" className="bg-green-50 rounded-2xl p-6 shadow-lg mt-12">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מחירון שירותי אינסטלציה בנוף הגליל</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
              <div className="text-center p-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">שירות בסיסי</h3>
                <div className="text-4xl font-bold text-green-600 mb-4">₪150</div>
                <p className="text-gray-600 mb-6">קריאת שירות בסיסית</p>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  אבחון הבעיה
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  הצעת מחיר מפורטת
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  ייעוץ מקצועי
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow border-2 border-green-500">
              <div className="text-center p-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">חבילה מקיפה</h3>
                <div className="text-4xl font-bold text-green-600 mb-4">₪450</div>
                <p className="text-gray-600 mb-6">טיפול מקיף בבעיות אינסטלציה</p>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  פתיחת סתימות מורכבות
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  איתור נזילות
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  תיקוני צנרת
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  אחריות לשנה
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow">
              <div className="text-center p-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">חבילת פרימיום</h3>
                <div className="text-4xl font-bold text-green-600 mb-4">₪1,500</div>
                <p className="text-gray-600 mb-6">שדרוג מערכת אינסטלציה</p>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  החלפת צנרת מלאה
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  התקנת אביזרי חיסכון
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  אחריות מורחבת
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* מדריך לבחירת אינסטלטור */}
        <section id="guide" className="bg-blue-50 rounded-2xl p-6 shadow-lg mt-12">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איך לבחור אינסטלטור מקצועי?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-blue-800 mb-4">שאלות חשובות לשאול</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">1.</span>
                  <div>
                    <p className="font-bold">האם יש לך רישיון והסמכות?</p>
                    <p className="text-gray-600">חשוב לוודא שהאינסטלטור מוסמך ובעל רישיון בתוקף</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">2.</span>
                  <div>
                    <p className="font-bold">כמה שנות ניסיון יש לך?</p>
                    <p className="text-gray-600">ניסיון של מספר שנים מעיד על מקצועיות ואמינות</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold">3.</span>
                  <div>
                    <p className="font-bold">האם אתה נותן אחריות על העבודה?</p>
                    <p className="text-gray-600">חשוב לקבל אחריות בכתב על העבודה והחלקים</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-bold text-blue-800 mb-4">סימני אזהרה</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-red-600">
                  <svg className="w-6 h-6 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="font-bold">מחיר נמוך באופן חריג</p>
                    <p className="text-gray-600">מחיר נמוך מדי עלול להעיד על שירות לא מקצועי</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-red-600">
                  <svg className="w-6 h-6 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="font-bold">חוסר שקיפות במחירים</p>
                    <p className="text-gray-600">אי מתן הצעת מחיר מראש או מחירון ברור</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-red-600">
                  <svg className="w-6 h-6 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="font-bold">היעדר המלצות</p>
                    <p className="text-gray-600">חוסר יכולת להציג המלצות מלקוחות קודמים</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 2: שירותים מיוחדים */}
        <section id="services" className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שירותי אינסטלציה מקיפים בנוף הגליל</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-600">פתיחת סתימות מקצועית</h3>
              </div>
              <p className="text-gray-600 mb-4">
                אנחנו מתמחים בפתיחת סתימות בכל חלקי הבית, כולל:
              </p>
              <ul className="list-disc mr-6 space-y-2 text-gray-600">
                <li>פתיחת סתימות בכיורים ואסלות</li>
                <li>טיפול בסתימות ביוב מורכבות</li>
                <li>ניקוי קווי ניקוז ומרזבים</li>
                <li>שימוש במצלמת אינסטלציה מתקדמת</li>
                <li>פתרונות מונעים לסתימות חוזרות</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-600">איתור ותיקון נזילות</h3>
              </div>
              <p className="text-gray-600 mb-4">
                שירות מקיף לאיתור ותיקון נזילות הכולל:
              </p>
              <ul className="list-disc mr-6 space-y-2 text-gray-600">
                <li>איתור נזילות נסתרות בקירות ורצפות</li>
                <li>תיקון נזילות בצנרת מים וביוב</li>
                <li>טיפול בנזילות גג ואיטום</li>
                <li>בדיקת תקינות מערכת המים</li>
                <li>פתרונות מתקדמים לחיסכון במים</li>
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-600">החלפת צנרת מקצועית</h3>
              </div>
              <p className="text-gray-600 mb-4">
                שירותי החלפת צנרת מקיפים:
              </p>
              <ul className="list-disc mr-6 space-y-2 text-gray-600">
                <li>החלפת צנרת מים ראשית</li>
                <li>שדרוג מערכות אינסטלציה ישנות</li>
                <li>התקנת צנרת חדשה בשיטות מתקדמות</li>
                <li>טיפול בתשתיות ביוב וניקוז</li>
                <li>ייעוץ מקצועי לשדרוג מערכות</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-600">שירותי תחזוקה שוטפת</h3>
              </div>
              <p className="text-gray-600 mb-4">
                תחזוקה מונעת ושירות שוטף:
              </p>
              <ul className="list-disc mr-6 space-y-2 text-gray-600">
                <li>בדיקות תקופתיות למערכת האינסטלציה</li>
                <li>ניקוי מונע של קווי ביוב</li>
                <li>טיפול בדודי שמש וחימום</li>
                <li>התקנת אביזרי חיסכון במים</li>
                <li>ייעוץ לתחזוקה נכונה</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 3: אזורי שירות */}
        <section id="areas" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות בנוף הגליל והסביבה</h2>
          <p className="text-lg text-gray-600 mb-8">
            אנו מספקים שירות מקיף בכל רחבי נוף הגליל והסביבה, עם זמני הגעה מהירים במיוחד ושירות מקצועי בכל שכונה:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl text-blue-800 mb-4">נוף הגליל מרכז</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• רחוב הגפן והסביבה</li>
                <li>• שכונת רמת אלון</li>
                <li>• אזור המסחרי</li>
                <li>• רחוב החרוב</li>
                <li>• מרכז העיר</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl text-blue-800 mb-4">הר יונה</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• הר יונה א׳</li>
                <li>• הר יונה ב׳</li>
                <li>• הר יונה ג׳</li>
                <li>• השכונה החדשה</li>
                <li>• מתחם המגורים החדש</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="font-bold text-xl text-blue-800 mb-4">רמת רבין</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• דרום רמת רבין</li>
                <li>• צפון רמת רבין</li>
                <li>• מתחם הקניות</li>
                <li>• אזור בתי הספר</li>
                <li>• השכונות החדשות</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 p-6 bg-blue-50 rounded-xl">
            <h3 className="font-bold text-xl text-blue-800 mb-4">אזורים נוספים בקרבת נוף הגליל</h3>
            <div className="grid md:grid-cols-4 gap-4 text-gray-700">
              <ul className="space-y-2">
                <li>• נצרת</li>
                <li>• עפולה</li>
                <li>• מגדל העמק</li>
              </ul>
              <ul className="space-y-2">
                <li>• כפר תבור</li>
                <li>• עילוט</li>
                <li>• ריינה</li>
              </ul>
              <ul className="space-y-2">
                <li>• יפיע</li>
                <li>• איכסאל</li>
                <li>• דבוריה</li>
              </ul>
              <ul className="space-y-2">
                <li>• כפר כנא</li>
                <li>• טורעאן</li>
                <li>• בית רימון</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="advantages" className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-6 text-center">למה לבחור באשף האינסטלציה בנוף הגליל?</h2>
          <p className="text-lg mb-8">
            אנחנו מציעים את השירות המקצועי והאמין ביותר בנוף הגליל, עם דגש על איכות, זמינות ושביעות רצון מלאה של הלקוח:
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500 rounded-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">מקצועיות ללא פשרות</h3>
                    <p className="text-blue-100">צוות מוסמך עם ניסיון של למעלה מ-15 שנה בתחום האינסטלציה. אנו מתמחים בפתרון בעיות מורכבות ומספקים פתרונות מקיפים.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500 rounded-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">זמינות מלאה</h3>
                    <p className="text-blue-100">שירות 24/7 כולל שבתות וחגים. צוות הכוננים שלנו זמין תמיד לכל קריאה דחופה, עם הגעה מהירה תוך 30 דקות.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500 rounded-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">מחירים הוגנים</h3>
                    <p className="text-blue-100">מחירון שקוף וברור, ללא הפתעות או תוספות נסתרות. אנו מציעים את המחירים התחרותיים ביותר באזור נוף הגליל.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500 rounded-lg">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">שירות אדיב ומקצועי</h3>
                    <p className="text-blue-100">יחס אישי ואדיב לכל לקוח, עם הסברים מפורטים על העבודה הנדרשת והפתרונות המוצעים.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 p-6 bg-white/5 rounded-xl backdrop-blur-sm">
            <h3 className="font-bold text-xl mb-4">הסמכות ותקנים</h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="bg-blue-500 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-2">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="text-sm">תו תקן ישראלי</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-500 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-2">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <div className="text-sm">הסמכת משרד העבודה</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-500 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-2">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div className="text-sm">ביטוח מקצועי מלא</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-500 w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-2">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="text-sm">אחריות מלאה</div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות - אינסטלטור בנוף הגליל</h2>
          <div className="space-y-6">
            <div className="border-b pb-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">כמה זמן לוקח להגיע לנוף הגליל?</h3>
                  <p className="text-gray-600">אנחנו מתחייבים להגעה תוך 30 דקות לכל מקום בנוף הגליל. הצוות שלנו ממוקם באופן אסטרטגי ברחבי העיר כדי להבטיח זמני הגעה מהירים במיוחד.</p>
                </div>
              </div>
            </div>
            <div className="border-b pb-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">האם אתם נותנים אחריות על העבודה?</h3>
                  <p className="text-gray-600">כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים. האחריות כוללת את העבודה והחלקים שהותקנו, ואנו מתחייבים לטפל בכל בעיה שעולה במסגרת האחריות ללא עלות נוספת.</p>
                </div>
              </div>
            </div>
            <div className="border-b pb-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">מה העלות של קריאת שירות?</h3>
                  <p className="text-gray-600">עלות קריאת שירות בסיסית מתחילה מ-150 ש״ח. המחיר הסופי תלוי בסוג העבודה הנדרשת והחלקים הנדרשים. אנו מספקים הצעת מחיר מדויקת לפני תחילת העבודה.</p>
                </div>
              </div>
            </div>
            <div className="border-b pb-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2">האם אתם עובדים גם בשעות הלילה?</h3>
                  <p className="text-gray-600">כן, אנחנו זמינים 24/7 כולל בלילה. לקריאות חירום בשעות הלילה יש תוספת תעריף לילה, אך אנו מבטיחים את אותה רמת שירות מקצועי ומהיר.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 6: המלצות לקוחות */}
        <section id="testimonials" className="bg-gray-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה הלקוחות שלנו אומרים?</h2>
          <p className="text-lg text-gray-600 mb-8">
            אנחנו גאים בשירות שאנחנו מעניקים ובמשוב החיובי שאנו מקבלים מלקוחותינו המרוצים:
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow relative">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="flex items-center mb-6">
                <div className="text-yellow-400 text-xl flex">★★★★★</div>
                <div className="mr-4">
                  <div className="font-bold text-lg">דוד כהן</div>
                  <div className="text-gray-500 text-sm">נוף הגליל מרכז</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. הצוות היה אדיב ומקצועי, הסביר את הבעיה ואת הפתרון בצורה ברורה. המחיר היה הוגן והעבודה נקייה. ממליץ בחום!"
              </p>
              <div className="text-blue-600 font-medium">
                טופל: סתימה מורכבת במערכת הביוב
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow relative">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="flex items-center mb-6">
                <div className="text-yellow-400 text-xl flex">★★★★★</div>
                <div className="mr-4">
                  <div className="font-bold text-lg">רחל לוי</div>
                  <div className="text-gray-500 text-sm">הר יונה</div>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "שירות מעולה, מקצועי ואדיב. הגיעו בדיוק בזמן שקבענו, עבדו בצורה מסודרת ונקייה, והמחיר היה בדיוק כמו שסוכם. מרוצה מאוד מהשירות ומהתוצאה!"
              </p>
              <div className="text-blue-600 font-medium">
                טופל: החלפת צנרת ראשית
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="font-bold text-xl">98%</div>
              </div>
              <div className="text-gray-600">שביעות רצון לקוחות</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="font-bold text-xl">1,200+</div>
              </div>
              <div className="text-gray-600">לקוחות מרוצים</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                </div>
                <div className="font-bold text-xl">4.9</div>
              </div>
              <div className="text-gray-600">דירוג ממוצע</div>
            </div>
          </div>
        </section>

        {/* סקשן 7: טיפים מקצועיים */}
        <section id="tips" className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים מקצועיים לתחזוקת מערכת האינסטלציה</h2>
          <p className="text-lg text-gray-600 mb-8">
            כאינסטלטורים מקצועיים, אנו שמחים לחלוק טיפים חשובים שיעזרו לכם לשמור על מערכת האינסטלציה תקינה ולחסוך בעלויות:
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-800">מניעת סתימות</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">במטבח:</h4>
                  <ul className="list-disc mr-6 space-y-2 text-gray-600">
                    <li>הימנעו מהשלכת שאריות מזון לכיור</li>
                    <li>השתמשו במסנן בכיור המטבח</li>
                    <li>נקו את המסננים באופן קבוע</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">בשירותים:</h4>
                  <ul className="list-disc mr-6 space-y-2 text-gray-600">
                    <li>אל תשליכו מגבונים לאסלה</li>
                    <li>הימנעו מהשלכת פסולת מוצקה</li>
                    <li>בדקו את תקינות מיכל ההדחה</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-800">חיסכון במים</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">טיפים לחיסכון:</h4>
                  <ul className="list-disc mr-6 space-y-2 text-gray-600">
                    <li>תקנו נזילות מיד כשהן מתגלות</li>
                    <li>התקינו חסכמים בברזים</li>
                    <li>בדקו את מערכת המים באופן תקופתי</li>
                    <li>השתמשו במכונת כביסה מלאה</li>
                    <li>התקינו מיכל הדחה דו-כמותי</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">תחזוקה מונעת:</h4>
                  <ul className="list-disc mr-6 space-y-2 text-gray-600">
                    <li>בדיקת לחץ מים תקופתית</li>
                    <li>ניקוי מסננים בברזים</li>
                    <li>בדיקת צנרת לאיתור נזילות</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 p-6 bg-white rounded-xl">
            <h3 className="font-bold text-xl text-blue-800 mb-4">מתי לפנות לאיש מקצוע?</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-gray-800 mb-2">סימנים לנזילה:</h4>
                <ul className="list-disc mr-6 space-y-2 text-gray-600">
                  <li>כתמי רטיבות בקירות</li>
                  <li>חשבון מים גבוה חריג</li>
                  <li>רעשים מהצנרת</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2">בעיות ניקוז:</h4>
                <ul className="list-disc mr-6 space-y-2 text-gray-600">
                  <li>ניקוז איטי</li>
                  <li>ריחות רעים</li>
                  <li>הצפות חוזרות</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-800 mb-2">בעיות לחץ מים:</h4>
                <ul className="list-disc mr-6 space-y-2 text-gray-600">
                  <li>לחץ מים חלש</li>
                  <li>שינויים בלחץ</li>
                  <li>רעשים חריגים</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">צור קשר - אינסטלטור בנוף הגליל</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-4">פרטי התקשרות</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">טלפון לחירום 24/7</div>
                      <a href="tel:+972524516082" className="text-blue-600 text-lg font-bold">052-4516082</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">אזורי שירות</div>
                      <div className="text-gray-600">נוף הגליל והסביבה</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">זמני פעילות</div>
                      <div className="text-gray-600">24/7 כולל שבתות וחגים</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-blue-800 mb-4">שירות חירום</h3>
                <p className="text-gray-600 mb-4">
                  אנחנו זמינים 24/7 לכל קריאת חירום. צוות הכוננים שלנו יגיע אליכם תוך 30 דקות לכל היותר.
                </p>
                <div className="flex items-center gap-2 text-blue-600">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="font-bold">מענה מיידי לקריאות חירום</span>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4">אזורי שירות מורחבים</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-bold text-gray-800 mb-2">נוף הגליל:</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• הר יונה</li>
                      <li>• רמת רבין</li>
                      <li>• מרכז העיר</li>
                      <li>• רמת אלון</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-2">אזורים נוספים:</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• נצרת</li>
                      <li>• עפולה</li>
                      <li>• מגדל העמק</li>
                      <li>• יישובי הסביבה</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="font-bold text-gray-800 mb-2">שירותים זמינים:</h4>
                  <ul className="grid grid-cols-2 gap-2 text-gray-600">
                    <li>• פתיחת סתימות</li>
                    <li>• איתור נזילות</li>
                    <li>• תיקוני צנרת</li>
                    <li>• החלפת צנרת</li>
                    <li>• שירותי ביוב</li>
                    <li>• התקנות חדשות</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לנוף הגליל</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/ramat-yishai" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור ברמת ישי</span>
            </Link>
            <Link href="/plumbing/areas/tivon" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בטבעון</span>
            </Link>
            <Link href="/plumbing/areas/karmiel" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בכרמיאל</span>
            </Link>
            <Link href="/plumbing/areas/yokneam" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור ביוקנעם</span>
            </Link>
          </div>
        </div>
      </section>

      {/* מדריכים שיעניינו אתכם */}
      <section className="py-16 bg-white" id="related-articles">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדריכים שיעניינו אתכם</h2>
            <p className="text-xl text-gray-600">טיפים ומידע מקצועי בנושאי אינסטלציה ושיפוצים</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link href="/blog/plumbing/hidden-toilet-leaks" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">הנזילה השקטה: פתרונות לאיתור נזילות בניאגרה סמויה ומרחפת</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
            <Link href="/blog/plumbing/no-water-at-home" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">אין מים בבית: מדריך מקיף לאיתור וטיפול בבעיה</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}