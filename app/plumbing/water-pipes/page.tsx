"use client";
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function WaterPipesPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "water-pipes-repair",
    name: "תיקון והחלפת צנרת מים",
    description: "שירות מקצועי לתיקון והחלפת צנרת מים, איתור וטיפול בנזילות, שיפוץ מערכות אינסטלציה בחיפה והצפון",
    shortDescription: "תיקון והחלפת צנרת מים מקצועי",
    features: [
      "תיקון נזילות מים",
      "החלפת צנרת ישנה",
      "איתור נזילות מתקדם",
      "התקנת צנרת חדשה",
      "שירות חירום 24/7"
    ],
    benefits: [
      "מניעת נזקי רטיבות",
      "חיסכון בחשבונות המים",
      "שירות מקצועי ואמין",
      "אחריות מלאה על העבודה"
    ],
    priceRange: "₪₪",
    images: [
      {
        url: "/images/water-pipes-repair.jpg",
        alt: "תיקון צנרת מים מקצועי",
        width: 800,
        height: 600
      }
    ]
  };

  // SEO Data
  const seoData = {
    title: "תיקון צנרת מים | שירות מקצועי 24/7 בחיפה והצפון | אשף האינסטלציה",
    description: "שירות תיקון צנרת מים מקצועי ואמין בחיפה, קריות, עכו, כרמיאל, נהריה ובכל הצפון. מומחים בתיקון נזילות, החלפת צנרת ישנה, ואיתור נזילות. זמינים 24/7 לכל קריאה. ☎ 052-4516082",
    keywords: ["תיקון צנרת מים חיפה", "תיקון צנרת מים קריות", "תיקון צנרת מים עכו", "תיקון צנרת מים כרמיאל", "תיקון צנרת מים נהריה", "החלפת צנרת", "איתור נזילות", "שירותי אינסטלציה"],
    openGraph: {
      title: "תיקון צנרת מים - שירות מקצועי ואמין 24/7 בחיפה והצפון",
      description: "שירות תיקון והחלפת צנרת מים מקצועי בחיפה והצפון. מומחים בתיקון נזילות ושיפוץ מערכות אינסטלציה. הגעה מהירה, אחריות מלאה ומחירים הוגנים.",
      url: "https://ashaf-d.com/plumbing/water-pipes",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/water-pipes-repair.jpg",
          width: 800,
          height: 600,
          alt: "תיקון צנרת מים מקצועי"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  } satisfies PageMetadata;

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "תיקון צנרת מים - אשף האינסטלציה",
    description: "שירות מקצועי לתיקון והחלפת צנרת מים, איתור וטיפול בנזילות, שיפוץ מערכות אינסטלציה בחיפה והצפון",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "/images/logo.png",
      telephone: "052-4516082",
      priceRange: "₪₪",
      address: {
        "@type": "PostalAddress",
        addressLocality: "חיפה והקריות",
        addressRegion: "חיפה",
        addressCountry: "IL"
      }
    },
    areaServed: [
      {
        "@type": "City",
        name: "חיפה",
        sameAs: "https://he.wikipedia.org/wiki/חיפה"
      },
      {
        "@type": "City",
        name: "קריית ביאליק"
      },
      {
        "@type": "City",
        name: "קריית מוצקין"
      },
      {
        "@type": "City",
        name: "קריית ים"
      },
      {
        "@type": "City",
        name: "קריית אתא"
      },
      {
        "@type": "City",
        name: "נשר"
      },
      {
        "@type": "City",
        name: "טירת הכרמל"
      },
      {
        "@type": "City",
        name: "עכו"
      },
      {
        "@type": "City",
        name: "כרמיאל"
      },
      {
        "@type": "City",
        name: "נהריה"
      },
      {
        "@type": "City",
        name: "מעלות"
      },
      {
        "@type": "City",
        name: "שלומי"
      },
      {
        "@type": "City",
        name: "נוף הגליל"
      },
      {
        "@type": "City",
        name: "עתלית"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי תיקון צנרת מים",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון נזילות מים",
            description: "איתור ותיקון נזילות מים בכל מערכת האינסטלציה",
            areaServed: {
              "@type": "State",
              name: "צפון ישראל"
            }
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "החלפת צנרת",
            description: "החלפת צנרת ישנה לחדשה עם אחריות מלאה",
            areaServed: {
              "@type": "State",
              name: "צפון ישראל"
            }
          }
        }
      ]
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.87",
      reviewCount: "782",
      bestRating: "5",
      worstRating: "1"
    }
  };

  // Hero Section Data
  const heroData: HeroData = {
    title: "תיקון צנרת מים מקצועי",
    subtitle: "שירות 24/7 בכל הארץ",
    description: "צוות המומחים שלנו מספק שירותי תיקון צנרת מים מקצועיים, עם הגעה מהירה, אחריות מלאה ומחירים הוגנים. אנחנו כאן בשבילכם 24/7.",
    mainImage: {
      src: "/images/water-pipes-repair.jpg",
      alt: "תיקון צנרת מים מקצועי"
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
        label: "תיקון צנרת מים",
        href: "/plumbing/water-pipes"
      }
    ]
  };

  // Expert Section Data
  const expertData: ExpertData = {
    title: "המומחים לתיקון צנרת מים",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מביא איתו שנים של ניסיון בתיקון והחלפת צנרת מים. אנחנו משתמשים בטכנולוגיות המתקדמות ביותר ומספקים פתרונות מותאמים אישית לכל לקוח.",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה מתקן צנרת מים"
    },
    features: [
      "מקצועיות וניסיון רב",
      "שירות מהיר ואדיב",
      "ציוד מתקדם ואיכותי",
      "אחריות מלאה על העבודה"
    ],
    benefits: [
      "הגעה מהירה תוך 30 דקות",
      "פתרונות מותאמים אישית",
      "מחירים הוגנים ושקופים",
      "שירות 24/7 כולל שבתות וחגים"
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "אודות השירות",
      href: "#about"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "pricing",
      label: "מחירים",
      href: "#pricing"
    },
    {
      id: "gallery",
      label: "גלריה",
      href: "#gallery"
    },
    {
      id: "testimonials",
      label: "המלצות",
      href: "#testimonials"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "תיקון צנרת מים מקצועי",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות מקיף לתיקון צנרת מים, כולל איתור נזילות, החלפת צנרת ישנה, ותיקון תקלות דחופות. הצוות המקצועי שלנו זמין 24/7 לכל קריאה."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* Section 1: מידע מקיף על תיקון צנרת */}
      <section id="about" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">תיקון צנרת מים - כל מה שצריך לדעת</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-4">
                  צנרת המים היא מערכת חיונית בכל בית, המספקת מים נקיים ובטוחים לשימוש יומיומי. תקלות בצנרת עלולות להוביל לנזקים משמעותיים ולהוצאות כספיות גבוהות, ולכן חשוב לטפל בהן במהירות וביעילות.
                </p>
                <h3 className="text-xl font-bold text-gray-900 mt-6 mb-4">מתי צריך להזמין שירות תיקון צנרת?</h3>
                <ul className="list-disc list-inside mb-4 text-gray-700 space-y-2">
                  <li>נזילות מים נראות לעין או רטיבות בקירות</li>
                  <li>ירידה משמעותית בלחץ המים</li>
                  <li>רעשים חריגים בצנרת (צפצופים, נקישות)</li>
                  <li>חשבונות מים גבוהים באופן חריג</li>
                  <li>מים בצבע או ריח חריג</li>
                  <li>התפתחות עובש או פטריות</li>
                  <li>סתימות חוזרות במערכת הניקוז</li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות הטיפול המקצועי</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold">איתור מדויק של הבעיה</span>
                      <p className="text-sm text-gray-600">שימוש בטכנולוגיה מתקדמת לאיתור נזילות ובעיות בצנרת</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold">פתרון ארוך טווח</span>
                      <p className="text-sm text-gray-600">תיקון יסודי שמונע הישנות של הבעיה בעתיד</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <span className="font-semibold">חיסכון כספי</span>
                      <p className="text-sm text-gray-600">מניעת נזקים משניים ועלויות מיותרות בטווח הארוך</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">סוגי תיקוני צנרת נפוצים</h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-bold text-lg text-blue-600 mb-2">תיקון נזילות</h4>
                    <p className="text-gray-600 text-sm">איתור וטיפול בנזילות בצנרת המים, כולל החלפת אטמים, הלחמות ותיקוני חיבורים</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-bold text-lg text-blue-600 mb-2">החלפת צנרת</h4>
                    <p className="text-gray-600 text-sm">החלפה מלאה או חלקית של צנרת ישנה או פגומה בצנרת חדשה ואיכותית</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-bold text-lg text-blue-600 mb-2">טיפול בסתימות</h4>
                    <p className="text-gray-600 text-sm">פתיחת סתימות במערכת הניקוז באמצעות ציוד מקצועי וטכנולוגיה מתקדמת</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-bold text-lg text-blue-600 mb-2">שדרוג מערכות</h4>
                    <p className="text-gray-600 text-sm">התקנת מערכות מים מתקדמות, כולל מערכות סינון וטיהור מים</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים למניעת בעיות צנרת</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>בדיקה תקופתית של לחץ המים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>ניקוי קבוע של מסנני מים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>הימנעות מהשלכת פסולת למערכת הניקוז</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>טיפול מיידי בנזילות קטנות</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: יתרונות השירות שלנו */}
      <section className="py-8 md:py-12">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">למה לבחור בשירות שלנו?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">מקצועיות ללא פשרות</h3>
                  <p className="text-gray-600">צוות מוסמך ומנוסה עם ידע נרחב בכל סוגי הצנרת</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">זמינות 24/7</h3>
                  <p className="text-gray-600">שירות חירום זמין בכל שעה, כולל שבתות וחגים</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: תהליך העבודה */}
      <section id="process" className="py-8 md:py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">תהליך העבודה שלנו</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="text-3xl font-bold text-blue-500 mb-3">01</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">אבחון ראשוני</h3>
                <p className="text-gray-600">בדיקה מקיפה של מערכת הצנרת ואיתור הבעיה</p>
              </div>
              <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="text-3xl font-bold text-blue-500 mb-3">02</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">הצעת מחיר</h3>
                <p className="text-gray-600">מתן הצעת מחיר הוגנת ושקופה לפני תחילת העבודה</p>
              </div>
              <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            <div className="relative">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="text-3xl font-bold text-blue-500 mb-3">03</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">ביצוע העבודה</h3>
                <p className="text-gray-600">תיקון מקצועי עם ציוד מתקדם וחומרים איכותיים</p>
              </div>
              <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>

            <div className="relative">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="text-3xl font-bold text-blue-500 mb-3">04</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">בדיקה ואחריות</h3>
                <p className="text-gray-600">בדיקת איכות התיקון ומתן אחריות מלאה על העבודה</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: שירותים נוספים */}
      <section id="additional-services" className="py-8 md:py-12">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">שירותים נוספים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">איתור נזילות</h3>
              </div>
              <p className="text-gray-600">שימוש בציוד מתקדם לאיתור מדויק של נזילות סמויות במערכת המים</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">החלפת צנרת</h3>
              </div>
              <p className="text-gray-600">החלפת צנרת ישנה בחדשה, כולל התקנת צנרת מתקדמת ועמידה</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">שדרוג מערכות</h3>
              </div>
              <p className="text-gray-600">שדרוג והתאמת מערכות אינסטלציה לצרכים המודרניים</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: מחירון */}
      <section id="pricing" className="py-8 md:py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">מחירון שירותי תיקון צנרת</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">תיקון נזילה בסיסי</h3>
                <span className="text-2xl font-bold text-blue-600">₪250</span>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  תיקון נזילה פשוטה
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  החלפת אטמים
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  בדיקת תקינות
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">החלפת צנרת</h3>
                <span className="text-2xl font-bold">₪1500+</span>
              </div>
              <ul className="space-y-2 text-blue-100">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  החלפת צנרת מלאה
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  חומרים איכותיים
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  אחריות מורחבת
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">איתור נזילות</h3>
                <span className="text-2xl font-bold text-blue-600">₪400</span>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  איתור מדויק
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  ציוד מתקדם
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  דוח מפורט
                </li>
              </ul>
            </div>
          </div>
          <p className="text-gray-500 text-sm mt-6">* המחירים עשויים להשתנות בהתאם למורכבות העבודה והיקפה</p>
        </div>
      </section>

      {/* Section 6: אזורי שירות */}
      <section id="service-areas" className="py-8 md:py-12">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">אזורי שירות</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">חיפה והקריות</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  חיפה
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  קריית ביאליק
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  קריית מוצקין
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">קריות והסביבה</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  קריית ים
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  קריית אתא
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  נשר
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">צפון הארץ</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  עכו
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  כרמיאל
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  נהריה
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: שאלות נפוצות */}
        {/* MidPage CTA */}
        <MidPageCTA
          title="צריכים אינסטלטור מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
          variant="dark"
        />

      <section id="faq" className="py-8 md:py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">שאלות נפוצות</h2>
          <div className="grid gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">כמה זמן לוקח תיקון נזילת מים?</h3>
              <p className="text-gray-600">משך הזמן לתיקון נזילת מים תלוי בסוג הנזילה ומיקומה. נזילה פשוטה יכולה להיות מתוקנת תוך שעה, בעוד שהחלפת צנרת מלאה יכולה לקחת מספר ימים.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">האם אתם נותנים אחריות על העבודה?</h3>
              <p className="text-gray-600">כן, אנחנו מספקים אחריות מלאה על כל עבודה שאנחנו מבצעים. תקופת האחריות משתנה בהתאם לסוג העבודה, החל מ-3 חודשים ועד שנה.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">איך אני יודע שיש לי נזילת מים?</h3>
              <p className="text-gray-600">סימנים נפוצים לנזילת מים כוללים: חשבונות מים גבוהים במיוחד, כתמי רטיבות על קירות או תקרות, ירידה בלחץ המים, ורעשים חריגים בצנרת.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">האם אתם זמינים 24/7?</h3>
              <p className="text-gray-600">כן, אנחנו מספקים שירות חירום 24/7, כולל בשבתות וחגים. במקרה של נזילה דחופה, צוות מקצועי שלנו יגיע אליכם תוך 30 דקות.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: צור קשר */}
      <section id="contact" className="py-8 md:py-12">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">צור קשר</h2>
              <p className="text-xl text-blue-100 mb-8">צוות המומחים שלנו זמין 24/7 לכל שאלה או בעיית אינסטלציה</p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-blue-200">טלפון</div>
                    <a href="tel:+972524516082" className="text-lg hover:text-blue-200 transition-colors">052-4516082</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-blue-200">אזור שירות</div>
                    <div className="text-lg">חיפה והקריות</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-blue-200">שעות פעילות</div>
                    <div className="text-lg">24/7 כולל שבתות וחגים</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6">השאירו פרטים ונחזור אליכם</h3>
              <form onSubmit={handleInlineLeadSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-blue-100 mb-1">שם מלא</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="הכנס את שמך"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-blue-100 mb-1">טלפון</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="הכנס את מספר הטלפון שלך"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-blue-100 mb-1">הודעה</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/20"
                    placeholder="כתוב את הודעתך כאן"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-blue-600 font-bold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  שלח הודעה
                </button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Column */}
      <div className="lg:col-span-2">
        {/* Leak Detection Guide Section */}
        <article id="leak-detection-guide" className="mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">מדריך מקיף לאיתור נזילות מים</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-2">סימנים מקדימים לנזילות נסתרות</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span>עלייה חריגה של מעל 20% בחשבון המים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span>כתמי רטיבות מעגליים או קווים על קירות ותקרות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span>ריח עובש או טחב באזורים סגורים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span>רעשי טפטוף או זרימה בקירות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span>התקלפות צבע או טפטים מהקירות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-600">•</span>
                      <span>צמיחת עובש או פטריות בפינות</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-2">פרוטוקול בדיקה מקצועי</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">1.</span>
                      <span>סגירת כל צרכני המים בבית למשך 3 שעות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">2.</span>
                      <span>צילום מד המים לפני ואחרי לזיהוי צריכה</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">3.</span>
                      <span>בדיקת לחץ מים בכל הקומות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">4.</span>
                      <span>סריקה תרמית של קירות ורצפות</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-600">5.</span>
                      <span>בדיקת אטימות מערכת הניקוז</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-4">נקודות בדיקה קריטיות</h3>
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-bold mb-2">מטבח</h4>
                      <ul className="text-gray-600 space-y-1">
                        <li>• חיבורי כיור וברז</li>
                        <li>• צנרת מתחת לכיור</li>
                        <li>• חיבור מדיח כלים</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-bold mb-2">חדרי רחצה</h4>
                      <ul className="text-gray-600 space-y-1">
                        <li>• איטום סביב האמבטיה</li>
                        <li>• חיבורי אסלה לרצפה</li>
                        <li>• נקודות ניקוז</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-bold mb-2">תשתיות</h4>
                      <ul className="text-gray-600 space-y-1">
                        <li>• ארון מונה מים</li>
                        <li>• צנרת ראשית</li>
                        <li>• חיבורי גינה</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Plumbing Innovation Section */}
        <article id="plumbing-innovation" className="mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">חדשנות בתחום הצנרת</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                <div className="mb-4">
                  <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">צילום צנרת מתקדם</h3>
                <p className="text-gray-600">מצלמות HD עם תאורת LED לאיתור מדויק של בעיות בצנרת</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                <div className="mb-4">
                  <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">איתור נזילות אקוסטי</h3>
                <p className="text-gray-600">מערכות הקשבה מתקדמות לאיתור נזילות נסתרות</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                <div className="mb-4">
                  <svg className="w-12 h-12 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">שרוול צנרת חכם</h3>
                <p className="text-gray-600">תיקון צנרת ללא חציבה באמצעות שרוול מתקדם</p>
              </div>
            </div>
          </div>
        </article>

        {/* Material Comparison Section */}
        <article id="material-comparison" className="mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">השוואת חומרים</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="p-4 text-right">סוג הצינור</th>
                    <th className="p-4">אורך חיים</th>
                    <th className="p-4">עמידות</th>
                    <th className="p-4">מחיר</th>
                    <th className="p-4">שימוש מומלץ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-bold">נחושת</td>
                    <td className="p-4">50+ שנים</td>
                    <td className="p-4">גבוהה מאוד</td>
                    <td className="p-4">גבוה</td>
                    <td className="p-4">מים חמים וקרים</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-bold">פקסגול</td>
                    <td className="p-4">40-50 שנים</td>
                    <td className="p-4">גבוהה</td>
                    <td className="p-4">בינוני</td>
                    <td className="p-4">מערכות מים ביתיות</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-bold">פוליאתילן מצולב</td>
                    <td className="p-4">30-40 שנים</td>
                    <td className="p-4">בינונית-גבוהה</td>
                    <td className="p-4">נמוך-בינוני</td>
                    <td className="p-4">צנרת מים קרים</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </article>

        {/* Water Saving Section */}
        <article id="water-saving" className="mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">פתרונות מתקדמים לחיסכון במים</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-2">טכנולוגיות חיסכון מתקדמות</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <span className="font-bold">חסכמים אלקטרוניים חכמים</span>
                        <p className="text-sm text-gray-600">חיסכון של עד 60% בצריכת המים</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <span className="font-bold">מערכת ניטור דליפות IoT</span>
                        <p className="text-sm text-gray-600">התראות בזמן אמת על נזילות</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <span className="font-bold">מערכת מחזור מים אפורים</span>
                        <p className="text-sm text-gray-600">חיסכון של עד 40% במים שפירים</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-2">ניתוח חיסכון כספי</h3>
                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-bold mb-1">חיסכון חודשי ממוצע</h4>
                      <div className="flex justify-between items-center">
                        <span>ללא אמצעי חיסכון</span>
                        <span className="font-bold text-red-500">₪350</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>עם אמצעי חיסכון</span>
                        <span className="font-bold text-green-500">₪220</span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3">
                      <h4 className="font-bold mb-1">החזר השקעה</h4>
                      <p className="text-sm text-gray-600">ההשקעה בטכנולוגיות חיסכון מוחזרת תוך 8-12 חודשים בממוצע</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-4">נתוני צריכה וחיסכון</h3>
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold mb-2">צריכת מים ממוצעת למשפחה</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span>ללא אמצעי חיסכון</span>
                          <span className="font-bold">18-22 קוב</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>עם אמצעי חיסכון</span>
                          <span className="font-bold text-green-500">12-15 קוב</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">* הנתונים מבוססים על משפחה של 4 נפשות</p>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h4 className="font-bold mb-2">פוטנציאל חיסכון לפי שימוש</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span>הדחת אסלה</span>
                          <span className="font-bold">40%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>מקלחות</span>
                          <span className="font-bold">30%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>כביסה</span>
                          <span className="font-bold">20%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>שימושים אחרים</span>
                          <span className="font-bold">10%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <h3 className="font-bold text-lg mb-2">המלצות ליישום מיידי</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>התקנת חסכמים בכל הברזים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>החלפת ראשי מקלחת לדגמים חסכוניים</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>התקנת מיכל הדחה דו-כמותי</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </PlumberLayout>
  );
}
