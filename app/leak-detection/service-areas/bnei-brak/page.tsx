"use client";

import React from 'react';
import Link from 'next/link';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';
import { FaqJsonLd } from '@/app/components/JsonLd';

// שאלות נפוצות מקומיות: מוצגות בעמוד ומשמשות גם לסכמת FAQPage (מה שבסכמה = מה שבעמוד)
const LOCAL_FAQ = [
              {
                question: "איך מטפלים בנזילות בבניינים ישנים בבני ברק?",
                answer: "בני ברק מלאה בבניינים ישנים עם צנרת בת עשרות שנים. אנו מתמחים באיתור נזילות בצנרת ישנה באמצעות מצלמה תרמית ותדרי רדיו, ללא פגיעה במבנה. המחיר: 1,200-1,800 ₪ (לא כולל מע״מ). זמן הגעה: בין חצי שעה לשעה."
              },
              {
                question: "האם אתם מספקים דוח לגבאי של בית הכנסת?",
                answer: "כן, אנו מספקים דוח מפורט המקובל על גבאי בתי כנסת, מוסדות ציבור וחברות ביטוח. הדוח כולל תיעוד מצלמה תרמית, מיקום מדויק של הנזילה והמלצות לתיקון. אנו מבינים את הצורך בשמירה על המבנה של מוסדות קדושים."
              },
              {
                question: "האם אתם זמינים במוצאי שבת ובחול המועד?",
                answer: "כן, אנחנו מספקים שירות 24/7 כולל מוצאי שבת וחול המועד. בשעות אלו ישנה תוספת של 50% עד 200% בהתאם ליום ולשעה. אנו מבינים שנזילה היא מצב דחוף ומגיעים במהירות לכל בקשה בבני ברק."
              },
              {
                question: "האם אתם מטפלים בנזילות במקוואות ובמוסדות ציבור?",
                answer: "כן, אנחנו מתמחים בטיפול בנזילות במקוואות, בתי כנסת, ישיבות ומוסדות ציבור בבני ברק. אנו מבצעים איתור מהיר שלא משבש את הפעילות, ומספקים דוח מקצועי לנהלת המוסד. השירות כולל גם ייעוץ למניעת נזילות עתידיות."
              },
              {
                question: "האם חברות הביטוח מקבלות את הדוחות שלכם?",
                answer: "כן, הדוחות שלנו מקובלים על כל חברות הביטוח בישראל. אנו מספקים דוח מפורט הכולל תיעוד מצלמה תרמית, תמונות ממוקדות ומיקום מדויק של הנזילה. הדוח עומד בכל התקנים הנדרשים לתביעת ביטוח."
              }
            ];

export default function BneiBrakLeakDetection() {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: 'שירות מקצועי לאיתור נזילות בבני ברק. צוות מומחים עם ציוד מתקדם לגילוי נזילות בקירות, רצפה וצנרת. זמינים 24/7 לכל קריאה.',
    shortDescription: 'איתור מדויק של נזילות מים בבני ברק',
    features: [
      'איתור נזילות בקירות',
      'גילוי נזילות תת רצפתי',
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
        url: '/images/leak-detection-bnei-brak.jpg',
        width: 1200,
        height: 630,
        alt: 'איתור נזילות בבני ברק'
      }
    ],
    priceRange: '₪₪-₪₪₪'
  };

  const cityInfo: CityInfo = {
    id: 'bnei-brak',
    name: 'בני ברק',
    nameInEnglish: 'Bnei Brak',
    region: 'מרכז',
    description: 'בני ברק היא עיר במרכז ישראל, הידועה כמרכז חרדי חשוב ובעלת מאפיינים ייחודיים של בנייה צפופה ותשתיות עירוניות מגוונות',
    coordinates: {
      latitude: 32.0879,
      longitude: 34.8339
    }
  };

  const seoData = {
    title: 'איתור נזילות בבני ברק | מצלמה תרמית | ללא הרס',
    description: 'חשבון מים גבוה בבני ברק? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
    keywords: ['איתור נזילות בבני ברק', 'גילוי נזילות בבני ברק', 'בדיקת נזילות בבני ברק', 'חברת איתור נזילות בבני ברק', 'מומחה לאיתור נזילות בבני ברק'],
    openGraph: {
      title: 'איתור נזילות בבני ברק | מצלמה תרמית | ללא הרס',
      description: 'חשבון מים גבוה בבני ברק? מאתרים נזילות עם מצלמה תרמית ללא הרס. ✓ לא מאתרים לא משלמים ✓ הגעה בחצי שעה-שעה ✓ שירות 24/7. 052-4516082',
      url: 'https://ashaf-d.com/leak-detection/service-areas/bnei-brak',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה',
      images: [
        {
          url: '/images/leak-detection-bnei-brak.jpg',
          width: 1200,
          height: 630,
          alt: 'איתור נזילות בבני ברק'
        }
      ]
    },
    other: {
      'format-detection': 'telephone=yes',
      'revisit-after': '7 days'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות בבני ברק',
    subtitle: 'שירות מקצועי ואמין לאיתור נזילות',
    description: 'בניינים צפופים בבני ברק עם תשתיות ישנות ועורקי ביוב עמוסים — נזילות בצנרת משותפת ופרטית. מאתרים בדיוק ללא הרס. ניסיון עשיר מאז 2018. לא מאתרים — לא משלמים.'
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "אשף האינסטלציה - איתור נזילות בבני ברק",
    "description": "שירות מקצועי לאיתור נזילות בבני ברק. צוות מומחים עם ציוד מתקדם לגילוי נזילות בקירות, רצפה וצנרת. זמינים 24/7 לכל קריאה.",
    "url": "https://ashaf-d.com/leak-detection/service-areas/bnei-brak",
    "telephone": "052-4516082",
    "priceRange": "₪₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "בני ברק",
      "addressRegion": "מרכז",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.0879,
      "longitude": 34.8339
    },
    "areaServed": {
      "@type": "City",
      "name": "בני ברק",
      "sameAs": "https://he.wikipedia.org/wiki/בני_ברק"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי איתור נזילות בבני ברק",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "איתור נזילות בקירות",
            "description": "שירות מקצועי לאיתור נזילות בקירות באמצעות מצלמה טרמית וציוד מתקדם"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "גילוי נזילות תת רצפתי",
            "description": "איתור נזילות מתחת לרצפה באמצעות ציוד מתקדם וטכנולוגיה חדישה"
          }
        }
      ]
    },
    "review": {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": "יוסי כהן"
      },
      "reviewBody": "שירות מעולה ומקצועי. הגיעו במהירות ואיתרו את הנזילה בדיוק רב. ממליץ בחום!"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.87",
      "reviewCount": "782",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const heroData = {
    title: "איתור נזילות בבני ברק",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מספק שירות מקצועי לאיתור נזילות בבני ברק והסביבה. אנו משתמשים בטכנולוגיה המתקדמת ביותר כדי לאתר נזילות בדיוק מרבי וללא הרס.",
    mainImage: {
      src: "/images/leak-detection-bnei-brak-hero.jpg",
      alt: "איתור נזילות בבני ברק - צוות מקצועי עם ציוד מתקדם"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "איתור נזילות",
        href: "/leak-detection"
      },
      {
        label: "אזורי שירות",
        href: "/leak-detection/service-areas"
      },
      {
        label: "בני ברק",
        href: "/leak-detection/service-areas/bnei-brak"
      }
    ]
  };

  const expertData = {
    title: "המומחים לאיתור נזילות בבני ברק",
    subtitle: "טכנולוגיה מתקדמת ושירות מקצועי",
    description: "אנו מתמחים באיתור נזילות בבני ברק תוך שימוש בציוד המתקדם ביותר בשוק, כולל מצלמה טרמית, גלאי רטיבות דיגיטליים וציוד אקוסטי מתקדם.",
    image: {
      src: "/images/leak-detection-expert-bnei-brak.jpg",
      alt: "צוות מומחה לאיתור נזילות בבני ברק"
    },
    features: [
      'מצלמה תרמית מתקדמת',
      'גלאי רטיבות דיגיטליים',
      'ציוד אקוסטי חדיש',
      'מערכת סיבים אופטיים',
      'ציוד לאיתור נזילות גז',
      'מכשור לבדיקת לחץ מים'
    ],
    benefits: [
      'דיוק מרבי באיתור',
      'הגעה בחצי שעה-שעה',
      'זמינות 24/7',
      'שירות מקצועי',
      'מחירים הוגנים',
      'אחריות מלאה'
    ]
  };

  const navigationData = [
    {
      id: "about",
      label: "אודות השירות",
      href: "#about"
    },
    {
      id: "advantages",
      label: "יתרונות השירות",
      href: "#advantages"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "tips",
      label: "טיפים למניעה",
      href: "#tips"
    },
    {
      id: "technology",
      label: "טכנולוגיות מתקדמות",
      href: "#technology"
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency"
    },
    {
      id: "safety",
      label: "בטיחות מים",
      href: "#safety"
    },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'מנחם שפירא', rating: 5, text: 'מקצועיים, עובדים בניקיון ובסבלנות. איתרו נזילה בקיר תוך פחות משעה.', location: 'מרכז בני ברק' },
        { name: 'חנה רוזנברג', rating: 5, text: 'שירות מהיר ואמין. הגיעו בזמן שהובטח ועשו עבודה מדויקת.', location: 'שכונת בורוכוב, בני ברק' },
        { name: 'שלמה גרוס', rating: 5, text: 'אחרי שנגרמו נזקי רטיבות, הם איתרו את המקור המדויק. מצוין!', location: 'שכונת קריית הרב, בני ברק' },
      ]}
    >
      {/* תוכן מותאם לבני ברק */}
      <div className="space-y-16">
        {/* סקשן 1: מידע על השירות */}
        <section id="about" className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
              איתור נזילות מקצועי בבני ברק
            </h2>
            <div className="prose prose-lg max-w-none">
              <p>
                אנו מספקים שירות מקצועי לאיתור נזילות בבני ברק והסביבה. צוות המומחים שלנו מצויד בטכנולוגיה המתקדמת ביותר בתחום, כולל:
              </p>
              <ul>
                <li>מצלמה טרמית לאיתור נזילות בקירות</li>
                <li>ציוד אקוסטי מתקדם לגילוי נזילות תת-קרקעיות</li>
                <li>מערכת סיבים אופטיים לבדיקת צנרת</li>
                <li>גלאי רטיבות דיגיטליים מתקדמים</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 2: יתרונות השירות */}
        <section id="advantages" className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "זמינות 24/7",
              description: "צוות הטכנאים שלנו זמין 24 שעות ביממה, 7 ימים בשבוע",
              icon: "🕒"
            },
            {
              title: "טכנולוגיה מתקדמת",
              description: "שימוש בציוד החדיש ביותר לאיתור מדויק של נזילות",
              icon: "🔍"
            },
            {
              title: "מחירים הוגנים",
              description: "תמחור שקוף והוגן ללא הפתעות או עלויות נסתרות",
              icon: "💰"
            }
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </section>

        {/* סקשן 3: תהליך העבודה */}
        <section id="process" className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
          <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-12">
            תהליך איתור נזילות בבני ברק
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "יצירת קשר",
                description: "התקשרו אלינו לתיאום בדיקה"
              },
              {
                step: "2",
                title: "אבחון ראשוני",
                description: "נבצע סקירה ראשונית של הבעיה"
              },
              {
                step: "3",
                title: "בדיקה מקיפה",
                description: "שימוש בציוד מתקדם לאיתור מדויק"
              },
              {
                step: "4",
                title: "פתרון ודוח",
                description: "קבלת דוח מפורט והמלצות לטיפול"
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-6 shadow-lg relative z-10">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-blue-200" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 4: אזורי שירות בבני ברק */}
        <section id="service-areas" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            אזורי שירות בבני ברק
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "פרדס כץ",
              "קריית הרצוג",
              "רמת אלחנן",
              "שיכון ה'",
              "קריית ויז'ניץ",
              "רמת אהרן"
            ].map((area, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 text-center hover:bg-gray-100 transition-colors">
                <h3 className="font-medium">{area}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <MidPageCTA
        title="חשדו בנזילה בבני ברק?‬"
        subtitle="מגיעים בחצי שעה-שעה · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />
        <section
id="faq" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            שאלות נפוצות על איתור נזילות בבני ברק
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            <FaqJsonLd items={LOCAL_FAQ} />
            {LOCAL_FAQ.map((item, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-bold mb-2">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 6: המלצות לקוחות */}
        <section id="reviews" className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <h2 className="text-4xl font-bold text-center mb-8">
            מה אומרים עלינו בבני ברק?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "יוסי כהן",
                role: "בעל דירה",
                content: "שירות מעולה ומקצועי. איתרו את הנזילה במהירות וללא הרס מיותר.",
                rating: 5
              },
              {
                name: "רחל לוי",
                role: "מנהלת בניין",
                content: "צוות אמין ומקצועי. הגיעו בזמן ופתרו את הבעיה ביסודיות.",
                rating: 5
              },
              {
                name: "משה גרינברג",
                role: "בעל עסק",
                content: "ממליץ בחום! שירות מקצועי ואדיב עם תוצאות מצוינות.",
                rating: 5
              }
            ].map((review, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="flex items-center mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="mb-4">{review.content}</p>
                <div>
                  <div className="font-bold">{review.name}</div>
                  <div className="text-sm text-blue-200">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 7: טיפים למניעת נזילות */}
        <section id="tips" className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            טיפים למניעת נזילות מים
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "בדיקה תקופתית",
                content: "מומלץ לבצע בדיקת נזילות מקיפה אחת לשנה",
                icon: "📅"
              },
              {
                title: "תחזוקה שוטפת",
                content: "טיפול מונע בצנרת יכול למנוע נזילות עתידיות",
                icon: "🔧"
              },
              {
                title: "מעקב אחר חשבון המים",
                content: "עלייה חריגה בחשבון המים יכולה להעיד על נזילה",
                icon: "💧"
              },
              {
                title: "איטום נכון",
                content: "חשוב לבצע איטום מקצועי באזורים רטובים",
                icon: "🏠"
              }
            ].map((tip, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="text-4xl">{tip.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{tip.title}</h3>
                  <p className="text-gray-600">{tip.content}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* סקשןחדש: השוואת טכנולוגיות */}
        <section id="technology" className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-12">
            הטכנולוגיות המתקדמות שלנו לאיתור נזילות
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "מצלמה טרמית מתקדמת",
                description: "מאתרת נזילות נסתרות בקירות ובתקרות ללא צורך בהרס",
                features: [
                  "דיוק של 0.05 מעלות צלזיוס",
                  "זיהוי נזילות בעומק של עד 10 ס\"מ",
                  "הדמיה תלת מימדית"
                ],
                icon: "🔍",
                animation: "fade-right"
              },
              {
                title: "מערכת סיבים אופטיים",
                description: "בדיקת צנרת מתקדמת עם צילום וידאו בזמן אמת",
                features: [
                  "צילום HD באיכות גבוהה",
                  "זיהוי סדקים מיקרוסקופיים",
                  "מיפוי תלת מימדי של הצנרת"
                ],
                icon: "📹",
                animation: "fade-up"
              },
              {
                title: "גלאי אקוסטי דיגיטלי",
                description: "איתור מדויק של נזילות תת קרקעיות",
                features: [
                  "סינון רעשי רקע מתקדם",
                  "דיוק ברמת הסנטימטר",
                  "עומק איתור עד 2 מטר"
                ],
                icon: "🎯",
                animation: "fade-left"
              }
            ].map((tech, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="text-xl font-bold mb-3">{tech.title}</h3>
                <p className="text-gray-600 mb-4">{tech.description}</p>
                <ul className="space-y-2">
                  {tech.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2 text-sm text-gray-700">
                      <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency" className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            מדריך חירום: מה לעשות במקרה של נזילה?
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-red-600 mb-4">צעדים מיידיים</h3>
                <ol className="space-y-4">
                  {[
                    "סגרו מיד את ברז המים הראשי",
                    "נתקו חשמל מהאזור הרטוב",
                    "צלמו את הנזק לצורך תיעוד",
                    "הרחיקו חפצים יקרי ערך מהאזור"
                  ].map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-orange-600 mb-4">מספרי חירום</h3>
                <div className="space-y-3">
                  <a href="tel:+972524516082" className="flex items-center gap-3 text-lg hover:text-orange-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    052-4516082
                  </a>
                  <div className="text-sm text-gray-600">
                    זמינים 24/7 לקריאות חירום בבני ברק והסביבה
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 mb-4">ססימנים לנזילה חמורה</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "כתמי רטיבות",
                    description: "כתמים כהים או מתפשטים על הקיר או התקרה",
                    icon: "💧"
                  },
                  {
                    title: "ריח עובש",
                    description: "ריח לא נעים של רטיבות או עובש באזור מסוים",
                    icon: "👃"
                  },
                  {
                    title: "רעשי מים",
                    description: "צליל טפטוף או זרימה כשכל הברזים סגורים",
                    icon: "👂"
                  },
                  {
                    title: "שינוי במד המים",
                    description: "תזוזה במד המים גם כשאין שימוש במים",
                    icon: "📊"
                  }
                ].map((sign, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="text-2xl">{sign.icon}</div>
                    <div>
                      <h4 className="font-bold mb-1">{sign.title}</h4>
                      <p className="text-gray-600 text-sm">{sign.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות מים */}
        <section id="safety" className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 shadow-lg">
          <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-12">
            המדריך המקיף לבטיחות מים בבית
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "בטיחות מים במטבח",
                tips: [
                  "בדקו אטימות של ברזים וכיורים",
                  "וודאו תקינות של צינור המדיח",
                  "התקינו חיישני הצפה",
                  "בדקו את מסנני המים"
                ],
                icon: "🍽️"
              },
              {
                title: "בטיחות בחדרי רחצה",
                tips: [
                  "איטום נכון סביב האמבטיה",
                  "בדיקת תקינות האיטום במקלחון",
                  "ניקוי סדיר של נקודות הניקוז",
                  "בדיקת גמישוני כיור וניאגרה"
                ],
                icon: "🚿"
              },
              {
                title: "מערכות מים ראשיות",
                tips: [
                  "תחזוקה שוטפת של דוד המים",
                  "בדיקת לחץ מים תקופתית",
                  "ניקוי מסנן כניסת המים",
                  "בדיקת ברז מים ראשי"
                ],
                icon: "🏠"
              }
            ].map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{area.icon}</span>
                  <h3 className="text-xl font-bold">{area.title}</h3>
                </div>
                <ul className="space-y-3">
                  {area.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                    קרא עוד
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-6">המלצות נוספות לבטיחות מים</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "בדיקות תקופתיות",
                  description: "בצעו בדיקת מערכת המים אחת לשנה",
                  icon: "📅"
                },
                {
                  title: "תחזוקה מונעת",
                  description: "טפלו בבעיות קטנות לפני שיהפכו לגדולות",
                  icon: "🔧"
                },
                {
                  title: "חיסכון במים",
                  description: "התקינו אביזרי חיסכון במים בברזים",
                  icon: "💧"
                },
                {
                  title: "תיעוד ומעקב",
                  description: "שמרו על יומן תחזוקה ובדיקות",
                  icon: "📝"
                }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* סקשן קריאה לפעולה */}
        <section id="contact" className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-white text-center">
          <h2 className="text-4xl font-bold mb-6">
            זקוקים לעזרה באיתור נזילות בבני ברק?
          </h2>
          <p className="text-xl mb-8">
            צוות המומחים שלנו זמין 24/7 לכל קריאה
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+972524516082"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              התקשרו עכשיו
            </a>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
              קבלו הצעת מחיר
            </button>
          </div>
        </section>
      </div>
      {/* תוכן מקומי */}
      <section id="bnei-brak-local" className="my-10" dir="rtl">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">איתור נזילות בבני ברק: מה מיוחד בעיר</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            בני ברק היא מהערים הצפופות בארץ. רוב התושבים גרים בבנייני מגורים ותיקים, ובהרבה מהם נוספו לאורך השנים חדרים, מרפסות וקומות. זה משפיע על הנזילות בשלוש דרכים:
          </p>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">הרחבות ותוספות בנייה</h3>
              <p className="text-gray-700 leading-relaxed">
                כשמרחיבים דירה, מאריכים את צנרת המים והניקוז אל החלק החדש. נקודת החיבור בין הצנרת הישנה לחדשה, ואיטום התפר בין המבנה הישן לתוספת, הם מהמקומות הנפוצים לנזילה. לכן בדירה שהורחבה בודקים קודם את{' '}<Link href="/leak-detection/sealing-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">האיטום</Link> ואת החיבורים{' '}<Link href="/leak-detection/floor-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">שמתחת לריצוף</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">צריכת מים גבוהה</h3>
              <p className="text-gray-700 leading-relaxed">
                במשפחה גדולה החשבון גבוה ממילא, ולכן קשה לזהות נזילה רק לפיו. בדיקה פשוטה: לסגור את כל הברזים בלילה, לרשום את קריאת המונה ולבדוק אותה שוב בבוקר. אם המונה זז, יש{' '}<Link href="/leak-detection/hidden-leak" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">נזילה סמויה</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">בניינים צפופים</h3>
              <p className="text-gray-700 leading-relaxed">
                בבניינים צמודים, מים מנזילה בדירה אחת מגיעים מהר לשכנים מלמטה ומהצד. כשצריך לקבוע מאיפה הנזילה ומי אחראי לתיקון, מתעדים את הממצא{' '}<Link href="/leak-detection/court-report" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">בדוח מקצועי</Link>.
              </p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mt-8">
            אנחנו נותנים שירות גם בערים הסמוכות:{' '}<Link href="/leak-detection/service-areas/ramat-gan" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">רמת גן</Link>,{' '}<Link href="/leak-detection/service-areas/givatayim" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">גבעתיים</Link> ו<Link href="/leak-detection/service-areas/petah-tikva" className="text-blue-700 underline underline-offset-2 hover:text-blue-900">פתח תקווה</Link>.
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
