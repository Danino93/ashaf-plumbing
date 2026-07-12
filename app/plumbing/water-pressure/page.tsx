"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';


export default function WaterPressurePage() {
  const serviceInfo: ServiceInfo = {
    id: 'water-pressure',
    name: 'הגברת לחץ מים',
    description: 'שירות מקצועי להגברת לחץ מים בבית ובעסק. פתרונות מתקדמים, התקנת משאבות, טיפול בצנרת ומערכות הגברת לחץ. מומחים בתחום עם ניסיון של שנים',
    shortDescription: 'פתרונות מקצועיים להגברת לחץ מים',
    features: [
      'התקנת משאבות מים',
      'טיפול בצנרת',
      'מערכות הגברת לחץ',
      'פתרונות חכמים'
    ],
    benefits: [
      'זרימת מים חזקה ויציבה',
      'חיסכון בחשמל ומים',
      'שירות מקצועי 24/7',
      'אחריות מלאה'
    ],
    images: [
      {
        url: '/images/water-pressure-main.jpg',
        width: 1200,
        height: 630,
        alt: 'התקנת מערכת הגברת לחץ מים מקצועית'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  // SEO Data
  const seoData: PageMetadata & {
    title: string;
    description: string;
    openGraph?: {
      title: string;
      description: string;
      url: string;
      type?: string;
      locale?: string;
      siteName?: string;
      images?: {
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }[];
    };
  } = {
    title: "הגברת לחץ מים | פתרונות מקצועיים להגברת לחץ מים | אשף האינסטלציה",
    description: "שירות מקצועי להגברת לחץ מים בבית ובעסק. פתרונות מתקדמים, התקנת משאבות, טיפול בצנרת ומערכות הגברת לחץ. מומחים בתחום עם ניסיון של שנים ✓ שירות 24/7 ✓ אחריות מלאה",
    keywords: ["הגברת לחץ מים", "משאבת מים", "לחץ מים חלש", "פתרונות לחץ מים", "שיפור לחץ מים", "התקנת משאבת מים", "בעיות לחץ מים", "מערכת הגברת לחץ"],
    openGraph: {
      title: "שירות מקצועי להגברת לחץ מים | פתרונות מתקדמים",
      description: "פתרונות מקצועיים להגברת לחץ מים בבית ובעסק. התקנת משאבות, טיפול בצנרת ומערכות הגברת לחץ מתקדמות",
      url: "https://ashaf-d.com/plumbing/water-pressure",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: '/images/water-pressure-main.jpg',
          width: 1200,
          height: 630,
          alt: 'התקנת מערכת הגברת לחץ מים מקצועית'
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  };

  // Hero Section Data
  const heroData: HeroData = {
    title: "פתרונות מקצועיים להגברת לחץ מים",
    subtitle: "שירות מהיר ומקצועי 24/7",
    description: "סובלים מלחץ מים נמוך? צוות המומחים שלנו מספק פתרונות מתקדמים להגברת לחץ המים בביתכם. עם ניסיון של שנים וטכנולוגיה מתקדמת, נבטיח לכם זרימת מים חזקה ויציבה.",
    mainImage: {
      src: "/images/water-pressure-main.jpg",
      alt: "התקנת מערכת הגברת לחץ מים מקצועית"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "שירותי אינסטלציה",
        href: "/plumbing"
      },
      {
        label: "הגברת לחץ מים",
        href: "/plumbing/water-pressure"
      }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים להגברת לחץ מים",
    subtitle: "פתרונות מתקדמים",
    description: "צוות המומחים שלנו מתמחה בהתקנת מערכות הגברת לחץ מים מתקדמות ופתרון בעיות לחץ מים מורכבות",
    image: {
      src: "/images/water-pressure-expert.jpg",
      alt: "צוות מומחה בהתקנת מערכות הגברת לחץ מים"
    },
    features: [
      "מומחיות בהתקנת משאבות",
      "פתרונות מותאמים אישית",
      "טכנולוגיה מתקדמת",
      "שירות מקצועי ואמין"
    ],
    benefits: [
      "זרימת מים חזקה ויציבה",
      "חיסכון בחשמל ומים",
      "אחריות מלאה על העבודה",
      "שירות 24/7"
    ]
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    {
      id: "solutions",
      label: "פתרונות",
      href: "#solutions"
    },
    {
      id: "standards",
      label: "תקנים ותקנות",
      href: "#standards"
    },
    {
      id: "safety",
      label: "בטיחות",
      href: "#safety"
    },
    {
      id: "warranty",
      label: "אחריות ושירות",
      href: "#warranty"
    },
    {
      id: "comparison",
      label: "השוואת מערכות",
      href: "#comparison"
    },
    {
      id: "technology",
      label: "חדשנות וטכנולוגיה",
      href: "#technology"
    },
    {
      id: "maintenance",
      label: "מדריך תחזוקה",
      href: "#maintenance"
    },
    {
      id: "green",
      label: "פתרונות ירוקים",
      href: "#green"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "שירות מקצועי להגברת לחץ מים",
    subtitle: "פתרונות ללחץ מים",
    description: "אנו מספקים פתרונות מקיפים לבעיות לחץ מים, כולל התקנת משאבות, טיפול בצנרת ומערכות הגברת לחץ מתקדמות. הצוות המקצועי שלנו מבטיח פתרון מותאם אישית לכל בעיה."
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
      <div className="space-y-12 md:space-y-24">
        {/* סקשן 1: מידע על בעיות לחץ מים */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה חשוב לטפל בבעיות לחץ מים?</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                לחץ מים נמוך יכול להשפיע משמעותית על איכות החיים שלכם. מקלחת לא מספקת, מכונת כביסה שלא עובדת ביעילות, 
                או ברז עם זרימה חלשה - כל אלה הם סימנים לבעיית לחץ מים שדורשת טיפול מקצועי.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">סימנים ללחץ מים נמוך</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      זרימת מים חלשה במקלחת
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      מכשירי חשמל לא עובדים ביעילות
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-blue-500">✓</span>
                      זמן ארוך למילוי מכלים
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">היתרונות בטיפול</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <span className="text-green-500">✓</span>
                      שיפור איכות החיים
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-500">✓</span>
                      חיסכון בחשמל ומים
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="text-green-500">✓</span>
                      הארכת חיי המכשירים החשמליים
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: פתרונות להגברת לחץ מים */}
        <section id="solutions" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">הפתרונות שלנו להגברת לחץ מים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">התקנת משאבות מים</h3>
                  <p className="text-gray-700">
                    משאבות מים מתקדמות המותאמות לצרכי הבית שלכם, עם טכנולוגיה חדישה לחיסכון באנרגיה
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">טיפול בצנרת</h3>
                  <p className="text-gray-700">
                    איתור וטיפול בבעיות צנרת המשפיעות על לחץ המים, כולל החלפת צנרת ישנה
                  </p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">מערכות הגברת לחץ</h3>
                  <p className="text-gray-700">
                    התקנת מערכות מתקדמות להגברת לחץ המים בכל הבית, עם בקרה חכמה ויעילות אנרגטית
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">פתרונות חכמים</h3>
                  <p className="text-gray-700">
                    מערכות בקרה חכמות לשליטה מלאה בלחץ המים ולחיסכון בצריכת המים והחשמל
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: תקנים ותקנות */}
        <section id="standards" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקנים ותקנות בהגברת לחץ מים</h2>
            <div className="space-y-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">תקנים רשמיים</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">תקן ישראלי 1205</h4>
                        <p className="text-gray-700">תקן מחייב למערכות שרברבות ואינסטלציה</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">תקן EN 12845</h4>
                        <p className="text-gray-700">תקן אירופאי למערכות הגברת לחץ</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">תקן ISO 9001</h4>
                        <p className="text-gray-700">תקן בינלאומי לניהול איכות</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">תקן IEC 60335</h4>
                        <p className="text-gray-700">תקן בטיחות למשאבות חשמליות</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-900 mb-4">דרישות חוקיות</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">דרישות משרד הבריאות</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-700">איכות מים תקנית</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-700">מניעת זיהום צולב</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-700">בדיקות תקופתיות</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">דרישות רשות המים</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-700">לחץ מים תקני</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-700">חיסכון במים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-700">מניעת בזבוז</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות */}
        <section id="safety" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">בטיחות בהתקנה ותפעול</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-red-100 rounded-lg">
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">אזהרות בטיחות</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">⚠️</span>
                      <span className="text-gray-700">יש לנתק את החשמל לפני כל טיפול במשאבה</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">⚠️</span>
                      <span className="text-gray-700">אין לבצע שינויים במערכת ללא אישור מקצועי</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">⚠️</span>
                      <span className="text-gray-700">יש להרחיק ילדים ממערכת ההגברה</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-yellow-100 rounded-lg">
                      <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">המלצות בטיחות</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">📌</span>
                      <span className="text-gray-700">בדיקת תקינות המערכת אחת לחודש</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">📌</span>
                      <span className="text-gray-700">שמירה על סביבת עבודה נקייה ויבשה</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">📌</span>
                      <span className="text-gray-700">תיעוד כל פעולות התחזוקה</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">נהלי חירום</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">🚨</span>
                      <span className="text-gray-700">מיקום ברז כיבוי ראשי</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">🚨</span>
                      <span className="text-gray-700">נוהל כיבוי חירום</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">🚨</span>
                      <span className="text-gray-700">מספרי טלפון לחירום</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">תחזוקה מונעת</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">🔧</span>
                      <span className="text-gray-700">בדיקת רעשים חריגים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">🔧</span>
                      <span className="text-gray-700">ניקוי מסננים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-500 mt-1">🔧</span>
                      <span className="text-gray-700">בדיקת אטמים וחיבורים</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: אחריות ושירות */}
        <section id="warranty" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אחריות ושירות</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">תנאי אחריות</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-1 bg-blue-100 rounded-full">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">אחריות יצרן</h4>
                        <p className="text-gray-700">שנתיים אחריות מלאה על כל המוצרים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-1 bg-blue-100 rounded-full">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">אחריות התקנה</h4>
                        <p className="text-gray-700">שנה אחריות על עבודת ההתקנה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-1 bg-blue-100 rounded-full">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">אחריות מורחבת</h4>
                        <p className="text-gray-700">אפשרות להרחבת האחריות עד 5 שנים</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">שירות לקוחות</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-1 bg-green-100 rounded-full">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">תמיכה טכנית 24/7</h4>
                        <p className="text-gray-700">זמינות מלאה לפתרון בעיות דחופות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-1 bg-green-100 rounded-full">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">ביקורת תקופתית</h4>
                        <p className="text-gray-700">בדיקות תחזוקה שוטפות ללא עלות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-1 bg-green-100 rounded-full">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">שירות חירום</h4>
                        <p className="text-gray-700">הגעה תוך שעה במקרי חירום</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת מערכות הגברת לחץ */}
        <section id="comparison" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">השוואת מערכות הגברת לחץ</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-100">
                    <th className="p-4 text-right border">סוג המערכת</th>
                    <th className="p-4 text-center border">יתרונות</th>
                    <th className="p-4 text-center border">חסרונות</th>
                    <th className="p-4 text-center border">מתאים במיוחד ל</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border font-semibold">משאבת הגברה ביתית</td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        <li>התקנה פשוטה</li>
                        <li>עלות נמוכה יחסית</li>
                        <li>תחזוקה קלה</li>
                      </ul>
                    </td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        <li>הספק מוגבל</li>
                        <li>רעש מסוים</li>
                      </ul>
                    </td>
                    <td className="p-4 border">דירות ובתים פרטיים</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border font-semibold">מערכת הגברה מקצועית</td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        <li>הספק גבוה</li>
                        <li>אמינות גבוהה</li>
                        <li>שקטה במיוחד</li>
                      </ul>
                    </td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        <li>עלות גבוהה יותר</li>
                        <li>דורש מקום</li>
                      </ul>
                    </td>
                    <td className="p-4 border">בנייני מגורים ועסקים</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border font-semibold">מערכת חכמה</td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        <li>בקרה מתקדמת</li>
                        <li>חיסכון באנרגיה</li>
                        <li>התראות בזמן אמת</li>
                      </ul>
                    </td>
                    <td className="p-4 border">
                      <ul className="list-disc list-inside">
                        <li>מחיר גבוה</li>
                        <li>מורכבות טכנית</li>
                      </ul>
                    </td>
                    <td className="p-4 border">מבנים חכמים ופרויקטים גדולים</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חדשנות וטכנולוגיה */}
        <section id="technology" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">חדשנות וטכנולוגיה</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">טכנולוגיות מתקדמות</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">מנועים חכמים</h4>
                        <p className="text-gray-700">מנועים עם בקרת מהירות אוטומטית לחיסכון באנרגיה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">בקרה דיגיטלית</h4>
                        <p className="text-gray-700">מערכות בקרה מתקדמות לשליטה מדויקת בלחץ</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">יתרונות טכנולוגיים</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">חיסכון באנרגיה</h4>
                        <p className="text-gray-700">צריכת חשמל מופחתת בעד 50% לעומת מערכות ישנות</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">אמינות משופרת</h4>
                        <p className="text-gray-700">אורך חיים ארוך יותר ופחות תקלות</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך תחזוקה עונתי */}
        <section id="maintenance" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך תחזוקה עונתי</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-orange-100 rounded-lg">
                      <span className="text-2xl">🌞</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">קיץ</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-orange-500 mt-1">•</span>
                      <span className="text-gray-700">בדיקת יעילות המשאבה בעומס גבוה</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-500 mt-1">•</span>
                      <span className="text-gray-700">ניקוי מסנני מים</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-500 mt-1">•</span>
                      <span className="text-gray-700">בדיקת מערכת הקירור</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-yellow-100 rounded-lg">
                      <span className="text-2xl">🍂</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">סתיו</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <span className="text-gray-700">הכנה לחורף</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <span className="text-gray-700">בדיקת אטימות</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500 mt-1">•</span>
                      <span className="text-gray-700">ניקוי כללי של המערכת</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <span className="text-2xl">❄️</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">חורף</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">בידוד צנרת מפני קפיאה</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">בדיקת מערכת החימום</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">טיפול מונע נגד קורוזיה</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <span className="text-2xl">🌸</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">אביב</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span className="text-gray-700">בדיקת מערכות אחרי החורף</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span className="text-gray-700">כיול מחדש של המערכת</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">•</span>
                      <span className="text-gray-700">ניקוי יסודי של המסננים</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: פתרונות ירוקים */}
        <section id="green" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">פתרונות ירוקים וחסכוניים</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="bg-green-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">חיסכון במשאבים</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">משאבות חסכוניות</h4>
                        <p className="text-gray-700">שימוש במשאבות בעלות דירוג אנרגטי גבוה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">מערכות חכמות</h4>
                        <p className="text-gray-700">בקרת לחץ אוטומטית לפי צריכה בפועל</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">קיימות ואיכות סביבה</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">חומרים ידידותיים</h4>
                        <p className="text-gray-700">שימוש בחומרים ממוחזרים וברי-קיימא</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">מיחזור מים</h4>
                        <p className="text-gray-700">מערכות לשימוש חוזר במים אפורים</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תהליך העבודה שלנו</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl">1</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">אבחון מקצועי</h3>
                  <p className="text-gray-700">
                    ביקור בבית הלקוח, בדיקה מקיפה של מערכת המים וזיהוי מקור הבעיה
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl">2</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">הצעת פתרון מותאם</h3>
                  <p className="text-gray-700">
                    בחירת הפתרון המתאים ביותר עבורכם, תוך התחשבות בצרכים ובתקציב
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl">3</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">ביצוע מקצועי</h3>
                  <p className="text-gray-700">
                    התקנה מקצועית של הפתרון הנבחר, תוך שימוש בציוד מתקדם ואיכותי
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl">4</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">בדיקה ואחריות</h3>
                  <p className="text-gray-700">
                    בדיקה מקיפה של המערכת החדשה ומתן אחריות מלאה על העבודה
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות השירות */}
        <section id="advantages" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בנו?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">ניסיון מוכח</h3>
                <p className="text-gray-700">
                  שנים של ניסיון בטיפול בבעיות לחץ מורכבות
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">זמינות מיידית</h3>
                <p className="text-gray-700">
                  שירות 24/7 עם זמני הגעה מהירים במיוחד
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">💯</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">אחריות מלאה</h3>
                <p className="text-gray-700">
                  אחריות על כל העבודות והמוצרים שאנו מתקינים
                </p>
              </div>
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

        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">כמה זמן לוקח להתקין מערכת הגברת לחץ?</h3>
                <p className="text-gray-700">
                  התקנה סטנדרטית אורכת בין 2-4 שעות, תלוי במורכבות המערכת והתשתית הקיימת.
                </p>
              </div>
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">האם המערכת מרעישה?</h3>
                <p className="text-gray-700">
                  המערכות המודרניות שאנו מתקינים שקטות במיוחד ומגיעות עם בידוד אקוסטי מתקדם.
                </p>
              </div>
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">כמה עולה להתקין מערכת הגברת לחץ?</h3>
                <p className="text-gray-700">
                  המחיר משתנה בהתאם לסוג המערכת והצרכים שלכם. אנחנו מציעים פתרונות במגוון מחירים.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 6: סטטיסטיקות */}
        <section id="stats" className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <div className="max-w-3xl mx-auto">
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="text-blue-100">התקנות מוצלחות</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">98%</div>
                <div className="text-blue-100">שביעות רצון</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-blue-100">זמינות</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">5+</div>
                <div className="text-blue-100">שנות ניסיון</div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 7: טיפים מקצועיים */}
        <section id="tips" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים לשמירה על לחץ מים תקין</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💡</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">בדיקה תקופתית</h3>
                    <p className="text-gray-700">בצעו בדיקה של לחץ המים אחת לחודש</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💡</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">ניקוי מסננים</h3>
                    <p className="text-gray-700">נקו את מסנני הברזים באופן קבוע</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💡</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">תחזוקה שוטפת</h3>
                    <p className="text-gray-700">בצעו תחזוקה למשאבה אחת לשנה</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-2xl">💡</div>
                  <div>
                    <h3 className="font-semibold text-gray-900">איתור נזילות</h3>
                    <p className="text-gray-700">בדקו נזילות שעלולות להשפיע על הלחץ</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מוכנים לשפר את לחץ המים?</h2>
            <p className="text-xl text-gray-700 mb-8">
              צוות המומחים שלנו כאן בשבילכם. צרו קשר עכשיו לייעוץ חינם!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+972524516082" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                התקשרו עכשיו
              </a>
              <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold border-2 border-blue-600 hover:bg-blue-50 transition-colors" target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
