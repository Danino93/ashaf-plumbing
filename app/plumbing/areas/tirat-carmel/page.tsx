"use client";

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';

export default function TiratCarmelPlumberPage() {
  // SEO Data
  const seoData = {
    title: "אינסטלטור בטירת הכרמל | שירות 24/7 | אשף האינסטלציה",
    description: "אינסטלטור מקצועי בטירת הכרמל - שירות 24/7, מחירים הוגנים, הגעה תוך 30 דקות. מומחים בפתיחת סתימות, תיקון נזילות, והתקנת צנרת. ☎ 052-4516082",
    keywords: "אינסטלטור בטירת הכרמל, שירותי אינסטלציה בטירת הכרמל, פתיחת סתימות בטירת הכרמל, תיקון נזילות בטירת הכרמל",
    ogTitle: "אינסטלטור מקצועי בטירת הכרמל - שירות 24/7 | אשף האינסטלציה",
    ogDescription: "שירותי אינסטלציה מקצועיים בטירת הכרמל. זמינות 24/7, הגעה מהירה, מחירים הוגנים ושירות אמין. התקשרו עכשיו!",
    ogImage: "/images/plumber-tirat-carmel.jpg"
  };

  // Schema Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "PlumbingService",
    "name": "אשף האינסטלציה - אינסטלטור בטירת הכרמל",
    "description": "שירותי אינסטלציה מקצועיים בטירת הכרמל והסביבה. זמינות 24/7, הגעה מהירה, ומחירים הוגנים.",
    "url": "https://instalaror.co.il/plumbing/areas/tirat-carmel",
    "telephone": "052-4516082",
    "priceRange": "₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "טירת הכרמל",
      "addressRegion": "חיפה",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.7602,
      "longitude": 34.9574
    },
    "areaServed": {
      "@type": "City",
      "name": "טירת הכרמל",
      "sameAs": "https://he.wikipedia.org/wiki/טירת_כרמל"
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
      "name": "שירותי אינסטלציה בטירת הכרמל",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "פתיחת סתימות בטירת הכרמל",
            "description": "שירות מקצועי לפתיחת סתימות בכיורים, אסלות וביוב"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "תיקון נזילות בטירת הכרמל",
            "description": "איתור ותיקון נזילות מים בצנרת הבית והחצר"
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
        "name": "דני כהן"
      },
      "reviewBody": "שירות מעולה ומקצועי. הגיע תוך 20 דקות ופתר את הבעיה במהירות. ממליץ בחום!"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "120",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  // Hero Data
  const heroData = {
    title: "אינסטלטור מקצועי בטירת הכרמל",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "צוות מקצועי ומנוסה של אינסטלטורים בטירת הכרמל, מספקים שירות מהיר ואמין לכל בעיות האינסטלציה. אחריות מלאה על כל עבודה!",
    mainImage: {
      src: "/images/plumber-tirat-carmel-hero.jpg",
      alt: "אינסטלטור מקצועי בטירת הכרמל בעבודה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור בטירת הכרמל", href: "/plumbing/areas/tirat-carmel" }
    ]
  };

  // Expert Data
  const expertData = {
    title: "המומחים לאינסטלציה בטירת הכרמל",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות האינסטלטורים המקצועי שלנו בטירת הכרמל מספק מענה מהיר לכל בעיות האינסטלציה, 24 שעות ביממה.",
    image: {
      src: "/images/plumber-tirat-carmel-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בטירת הכרמל"
    },
    stats: [
      {
        value: "24/7",
        label: "זמינות",
        icon: "⏰"
      },
      {
        value: "30",
        label: "דקות הגעה",
        icon: "🚗"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "מקצועיות",
        description: "צוות מוסמך ומנוסה"
      },
      {
        title: "זמינות",
        description: "שירות 24/7 כולל שבתות וחגים"
      },
      {
        title: "אחריות",
        description: "אחריות מלאה על כל עבודה"
      },
      {
        title: "מחיר",
        description: "מחירים הוגנים ושקיפות מלאה"
      }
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
      id: "guide",
      label: "מדריך בחירת אינסטלטור",
      href: "#guide"
    },
    {
      id: "problems",
      label: "פתרון בעיות",
      href: "#problems"
    },
    {
      id: "faq",
      label: "שאלות ותשובות",
      href: "#faq"
    },
    {
      id: "emergency",
      label: "שירותי חירום",
      href: "#emergency"
    },
    {
      id: "services",
      label: "השירותים שלנו",
      href: "#services"
    },
    {
      id: "why-us",
      label: "למה לבחור בנו",
      href: "#why-us"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "testimonials",
      label: "המלצות",
      href: "#testimonials"
    },
    {
      id: "maintenance",
      label: "תחזוקה מונעת",
      href: "#maintenance"
    },
    {
      id: "technology",
      label: "טכנולוגיות",
      href: "#technology"
    },
    {
      id: "standards",
      label: "תקנים ורגולציה",
      href: "#standards"
    },
    {
      id: "emergency-center",
      label: "מרכז חירום",
      href: "#emergency-center"
    },
    {
      id: "warranty",
      label: "אחריות ושירות",
      href: "#warranty"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בטירת הכרמל",
    subtitle: "מענה מהיר 24/7",
    description: "אנחנו מספקים שירותי אינסטלציה מקצועיים בטירת הכרמל והסביבה, כולל פתיחת סתימות, תיקון נזילות, התקנת צנרת ועוד. הצוות שלנו מוסמך ומנוסה, ואנחנו מתחייבים לשירות מהיר, אמין ומקצועי."
  };

  // Rich Content Sections
  const richContent = (
    <>
      {/* Section 1: About Us */}
      <section id="about" className="py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אינסטלטור מקצועי בטירת הכרמל</h2>
          <div className="prose prose-lg max-w-4xl mx-auto">
            <p>
              אנחנו מספקים שירותי אינסטלציה מקצועיים בטירת הכרמל והסביבה כבר למעלה מ-15 שנה. הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, המספקים מענה מהיר ומקצועי לכל בעיות האינסטלציה.
            </p>
            <p>
              אנחנו מתמחים בפתיחת סתימות, תיקון נזילות, התקנת צנרת, שיפוץ חדרי אמבטיה ועוד. כל העבודות מתבצעות תוך שימוש בציוד מתקדם ובטכנולוגיות חדישות, המאפשרות לנו לספק פתרונות יעילים ואיכותיים.
            </p>
          </div>
        </div>
      </section>

      {/* מדריך לבחירת אינסטלטור */}
      <section id="guide" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">איך לבחור אינסטלטור בטירת הכרמל?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">1</span>
                  בדיקת הסמכות ורישיונות
                </h3>
                <p>ודאו שהאינסטלטור מחזיק ברישיון תקף ממשרד העבודה והרווחה ושהוא מוסמך לבצע את העבודה הנדרשת.</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">2</span>
                  ניסיון באזור טירת הכרמל
                </h3>
                <p>בחרו אינסטלטור עם ניסיון מוכח באזור טירת הכרמל, המכיר את מערכות האינסטלציה המקומיות.</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">3</span>
                  זמינות ושירות חירום
                </h3>
                <p>ודאו שהאינסטלטור מציע שירות 24/7 ויכול להגיע במהירות במקרי חירום.</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">4</span>
                  שקיפות במחירים
                </h3>
                <p>בקשו הצעת מחיר מפורטת מראש וודאו שאין עלויות נסתרות.</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">5</span>
                  המלצות ודירוגים
                </h3>
                <p>בדקו המלצות מלקוחות קודמים וחפשו דירוגים אונליין.</p>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">6</span>
                  אחריות על העבודה
                </h3>
                <p>ודאו שהאינסטלטור מספק אחריות בכתב על העבודה שביצע.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* מדריך פתרון בעיות נפוצות */}
      <section id="problems" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך לפתרון בעיות אינסטלציה נפוצות</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4 text-blue-500">🚰</div>
              <h3 className="text-xl font-bold mb-4">סתימה בכיור</h3>
              <div className="space-y-4">
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">סימנים מזהים:</h4>
                  <p>ניקוז איטי, הצטברות מים, ריח רע</p>
                </div>
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">פתרונות ראשוניים:</h4>
                  <ul className="list-disc list-inside">
                    <li>שימוש בפומפה</li>
                    <li>חומרי ניקוי טבעיים</li>
                    <li>בדיקת מלכודת שומנים</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-2">מתי לקרוא לאינסטלטור:</h4>
                  <p>אם הבעיה חוזרת או שהפתרונות הביתיים לא עוזרים</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4 text-blue-500">🚽</div>
              <h3 className="text-xl font-bold mb-4">בעיות באסלה</h3>
              <div className="space-y-4">
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">סימנים מזהים:</h4>
                  <p>הדחה חלשה, רעשים מוזרים, נזילות</p>
                </div>
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">פתרונות ראשוניים:</h4>
                  <ul className="list-disc list-inside">
                    <li>בדיקת מנגנון ההדחה</li>
                    <li>כיוון מצוף</li>
                    <li>ניקוי אבנית</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-2">מתי לקרוא לאינסטלטור:</h4>
                  <p>בסתימה קשה או כשיש חשש לבעיה במערכת הביוב</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4 text-blue-500">💧</div>
              <h3 className="text-xl font-bold mb-4">נזילות מים</h3>
              <div className="space-y-4">
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">סימנים מזהים:</h4>
                  <p>כתמי רטיבות, חשבון מים גבוה, עובש</p>
                </div>
                <div className="border-b pb-2">
                  <h4 className="font-bold mb-2">פתרונות ראשוניים:</h4>
                  <ul className="list-disc list-inside">
                    <li>סגירת ברז ראשי</li>
                    <li>בדיקת אטמים</li>
                    <li>ייבוש האזור</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-2">מתי לקרוא לאינסטלטור:</h4>
                  <p>מיד עם גילוי הנזילה למניעת נזק נוסף</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* שאלות ותשובות נפוצות */}
      <section id="faq" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שאלות ותשובות נפוצות</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">כמה עולה קריאת שירות לאינסטלטור בטירת הכרמל?</h3>
              <p>המחיר מתחיל מ-150 ₪ לקריאת שירות בסיסית. המחיר הסופי תלוי בסוג הבעיה והפתרון הנדרש. אנו מספקים הצעת מחיר מדויקת לפני תחילת העבודה.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">כמה זמן לוקח להגיע לקריאת שירות דחופה?</h3>
              <p>בקריאות דחופות אנחנו מתחייבים להגיע תוך 30 דקות לכל מקום בטירת הכרמל. בקריאות רגילות זמן ההגעה הוא עד שעתיים.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">האם אתם נותנים אחריות על העבודה?</h3>
              <p>כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים. תקופת האחריות משתנה בהתאם לסוג העבודה, החל מ-3 חודשים ועד שנה.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">האם אתם עובדים גם בשבתות וחגים?</h3>
              <p>כן, אנחנו מספקים שירות 24/7 כולל שבתות וחגים. בשבתות וחגים אנחנו מטפלים במקרי חירום בלבד.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-3">איזה ציוד צריך להיות בבית למקרה חירום?</h3>
              <p>מומלץ להחזיק: פומפה לפתיחת סתימות, מפתח צנרת בסיסי, סרט טפלון, וידע היכן נמצא הברז המים הראשי. אנחנו מספקים רשימה מפורטת ללקוחותינו.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Emergency Services */}
      <section id="emergency" className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שירותי חירום 24/7</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-800 rounded-xl">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-4">זמינות מלאה</h3>
              <p>זמינים 24 שעות ביממה, 7 ימים בשבוע, כולל שבתות וחגים</p>
            </div>
            <div className="text-center p-6 bg-blue-800 rounded-xl">
              <div className="text-4xl mb-4">🚗</div>
              <h3 className="text-xl font-bold mb-4">הגעה מהירה</h3>
              <p>מגיעים תוך 30 דקות לכל מקום בטירת הכרמל והסביבה</p>
            </div>
            <div className="text-center p-6 bg-blue-800 rounded-xl">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-xl font-bold mb-4">פתרון מיידי</h3>
              <p>פותרים את רוב הבעיות במקום, עם ציוד מקצועי וידע נרחב</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Services */}
      <section id="services" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השירותים שלנו</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 border rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-4">פתיחת סתימות</h3>
              <ul className="space-y-2">
                <li>• פתיחת סתימות בכיור</li>
                <li>• פתיחת סתימות באסלה</li>
                <li>• פתיחת סתימות בביוב</li>
                <li>• שטיפת קווים</li>
              </ul>
            </div>
            <div className="p-6 border rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-4">תיקון נזילות</h3>
              <ul className="space-y-2">
                <li>• איתור נזילות</li>
                <li>• תיקון צנרת דולפת</li>
                <li>• החלפת צנרת פגומה</li>
                <li>• תיקון ברזים נוזלים</li>
              </ul>
            </div>
            <div className="p-6 border rounded-xl hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-4">התקנות</h3>
              <ul className="space-y-2">
                <li>• התקנת כיורים</li>
                <li>• התקנת אסלות</li>
                <li>• התקנת דודי שמש</li>
                <li>• התקנת מערכות מים</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Why Choose Us */}
      <section id="why-us" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">מקצועיות</h3>
                  <p>צוות מוסמך ומנוסה עם ידע נרחב בכל תחומי האינסטלציה</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">זמינות</h3>
                  <p>שירות 24/7 עם הגעה מהירה לכל מקום בטירת הכרמל</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">אחריות</h3>
                  <p>אחריות מלאה על כל עבודה שאנחנו מבצעים</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500 rounded-lg text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">מחיר הוגן</h3>
                  <p>מחירים תחרותיים ושקיפות מלאה מול הלקוח</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Service Areas */}
      <section id="areas" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אזורי שירות</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-xl text-center">
              <h3 className="text-xl font-bold mb-4">טירת הכרמל</h3>
              <p>שירות מלא בכל שכונות העיר</p>
            </div>
            <div className="p-6 border rounded-xl text-center">
              <h3 className="text-xl font-bold mb-4">חיפה</h3>
              <p>שירות באזור חיפה והקריות</p>
            </div>
            <div className="p-6 border rounded-xl text-center">
              <h3 className="text-xl font-bold mb-4">הסביבה</h3>
              <p>שירות בכל יישובי הסביבה</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Testimonials */}
      <section id="testimonials" className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">לקוחות ממליצים</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="mb-4">"הגיע מהר, פתר את הבעיה במקצועיות, מחיר הוגן. ממליץ בחום!"</p>
              <p className="font-bold">- דני כהן</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="mb-4">"שירות מעולה, אדיב ומקצועי. טיפל בנזילה במהירות ויעילות."</p>
              <p className="font-bold">- רונית לוי</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-xl">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="mb-4">"אמין, מקצועי ואדיב. מחירים הוגנים ושירות מצוין."</p>
              <p className="font-bold">- משה ישראלי</p>
            </div>
          </div>
        </div>
      </section>

      {/* טיפים לתחזוקה מונעת */}
      <section id="maintenance" className="py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">טיפים לתחזוקה מונעת של מערכת האינסטלציה</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">🌧️</div>
              <h3 className="text-xl font-bold mb-4">תחזוקת חורף</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• ניקוי מרזבים ותעלות ניקוז</li>
                <li>• בדיקת איטום גגות</li>
                <li>• בידוד צנרת חיצונית</li>
                <li>• טיפול מונע בדודי שמש</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">☀️</div>
              <h3 className="text-xl font-bold mb-4">תחזוקת קיץ</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• ניקוי מסנני מים</li>
                <li>• בדיקת לחץ מים</li>
                <li>• טיפול במערכת השקיה</li>
                <li>• בדיקת מערכת סולארית</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">🔧</div>
              <h3 className="text-xl font-bold mb-4">בדיקות שגרתיות</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• בדיקת נזילות חודשית</li>
                <li>• ניקוי סיפונים</li>
                <li>• בדיקת אטמים</li>
                <li>• כיול ברזים ומצופים</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">📅</div>
              <h3 className="text-xl font-bold mb-4">תחזוקה שנתית</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• שטיפת מערכת ביוב</li>
                <li>• בדיקת תקינות דוד</li>
                <li>• החלפת אטמים</li>
                <li>• צילום צנרת מונע</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* השוואת טכנולוגיות */}
      <section id="technology" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">טכנולוגיות חדשניות באינסטלציה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">🔍</span>
                  צילום צנרת דיגיטלי
                </h3>
                <p className="mb-4">מצלמות HD מתקדמות לאיתור בעיות בצנרת ללא הרס.</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">דיוק גבוה</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">חסכון בזמן</span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">ללא הרס</span>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">💧</span>
                  מערכות חיסכון במים
                </h3>
                <p className="mb-4">טכנולוגיות חכמות לחיסכון במים וייעול צריכת המים.</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">חסכוני</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">ידידותי לסביבה</span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">חכם</span>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">🔄</span>
                  שיטות שרוול צנרת
                </h3>
                <p className="mb-4">תיקון צנרת ללא חציבה באמצעות טכנולוגיית שרוול מתקדמת.</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">מהיר</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">יעיל</span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">חסכוני</span>
                </div>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-blue-500">📱</span>
                  מערכות ניטור חכמות
                </h3>
                <p className="mb-4">מערכות IoT לניטור צריכת מים ואיתור נזילות בזמן אמת.</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">חכם</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">מניעתי</span>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">מתקדם</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* מידע על תקנים ורגולציה */}
      <section id="standards" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תקנים ורגולציה באינסטלציה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">📜</div>
              <h3 className="text-xl font-bold mb-4">תקנים ישראליים</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• ת"י 1205 - מתקני תברואה</li>
                <li>• ת"י 5452 - איכות מי שתייה</li>
                <li>• ת"י 579 - צנרת פלסטיק</li>
                <li>• ת"י 69 - ברזים וסוללות</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">⚖️</div>
              <h3 className="text-xl font-bold mb-4">דרישות חוק</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• רישיון אינסטלטור מוסמך</li>
                <li>• היתרי בנייה לשינויים</li>
                <li>• אישורי בטיחות</li>
                <li>• תקנות המים</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl mb-4">✅</div>
              <h3 className="text-xl font-bold mb-4">אישורים נדרשים</h3>
              <ul className="space-y-3 text-gray-600">
                <li>• אישור מכון התקנים</li>
                <li>• אישור משרד הבריאות</li>
                <li>• אישור רשות המים</li>
                <li>• אישור כיבוי אש</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* מרכז חירום */}
      <section id="emergency-center" className="py-16 bg-red-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מרכז חירום - מה לעשות במקרה של נזילה?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border-r-4 border-red-500">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-600">
                  <span className="text-2xl">⚠️</span>
                  צעד 1: סגירת ברז ראשי
                </h3>
                <p className="text-gray-600">במקרה של נזילה משמעותית, ראשית יש לסגור את ברז המים הראשי של הבית למניעת נזק נוסף.</p>
                <div className="mt-4 p-4 bg-red-50 rounded-lg">
                  <p className="text-sm text-red-600 font-bold">טיפ חשוב: ודאו שכל בני הבית יודעים היכן נמצא הברז הראשי!</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-r-4 border-yellow-500">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-yellow-600">
                  <span className="text-2xl">📞</span>
                  צעד 2: התקשרו אלינו
                </h3>
                <p className="text-gray-600">התקשרו למספר החירום שלנו 052-4516082. אנחנו זמינים 24/7 ונגיע תוך 30 דקות.</p>
                <div className="mt-4">
                  <a href="tel:052-4516082" className="inline-flex items-center gap-2 bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors">
                    <span>חייגו עכשיו</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-lg border-r-4 border-blue-500">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-600">
                  <span className="text-2xl">📸</span>
                  צעד 3: תיעוד הנזק
                </h3>
                <p className="text-gray-600">צלמו את הנזק ותעדו את המצב. זה יכול לעזור בהמשך מול חברת הביטוח.</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                  <li>• צלמו את אזור הנזילה</li>
                  <li>• תעדו את היקף הנזק</li>
                  <li>• שמרו קבלות על תיקונים</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg border-r-4 border-green-500">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-600">
                  <span className="text-2xl">🛡️</span>
                  צעד 4: הגנה על הרכוש
                </h3>
                <p className="text-gray-600">עד להגעתנו, נסו להגן על הרכוש מנזקי מים:</p>
                <ul className="mt-4 space-y-2 text-sm text-gray-600">
                  <li>• הרחיקו חפצים יקרי ערך</li>
                  <li>• ספגו מים עם מגבות</li>
                  <li>• אווררו את האזור</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* אחריות ושירות */}
      <section id="warranty" className="py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אחריות ושירות</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4 text-blue-500">🛡️</div>
              <h3 className="text-xl font-bold mb-4">אחריות מקיפה</h3>
              <div className="space-y-4">
                <p className="text-gray-600">אנו מעניקים אחריות מקיפה על כל עבודה:</p>
                <ul className="space-y-2 text-gray-600">
                  <li>• 12 חודשים על התקנות חדשות</li>
                  <li>• 6 חודשים על תיקונים</li>
                  <li>• 3 חודשים על פתיחת סתימות</li>
                  <li>• אחריות כתובה על כל עבודה</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4 text-blue-500">📋</div>
              <h3 className="text-xl font-bold mb-4">תנאי השירות</h3>
              <div className="space-y-4">
                <p className="text-gray-600">השירות שלנו כולל:</p>
                <ul className="space-y-2 text-gray-600">
                  <li>• הצעת מחיר מפורטת מראש</li>
                  <li>• שקיפות מלאה בתמחור</li>
                  <li>• שימוש בחלקים מקוריים</li>
                  <li>• דוח מפורט על העבודה</li>
                </ul>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="text-4xl mb-4 text-blue-500">🤝</div>
              <h3 className="text-xl font-bold mb-4">התחייבות ללקוח</h3>
              <div className="space-y-4">
                <p className="text-gray-600">אנו מתחייבים ל:</p>
                <ul className="space-y-2 text-gray-600">
                  <li>• מקצועיות ללא פשרות</li>
                  <li>• זמינות מלאה 24/7</li>
                  <li>• הגעה מהירה תוך 30 דקות</li>
                  <li>• שירות אדיב ומקצועי</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-6 text-center">תעודת אחריות דיגיטלית</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-gray-600">כל לקוח מקבל תעודת אחריות דיגיטלית הכוללת:</p>
                <ul className="space-y-2 text-gray-600">
                  <li>• פירוט העבודה שבוצעה</li>
                  <li>• תקופת האחריות</li>
                  <li>• תנאי האחריות</li>
                  <li>• פרטי התקשרות לשירות</li>
                </ul>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600">יתרונות האחריות הדיגיטלית:</p>
                <ul className="space-y-2 text-gray-600">
                  <li>• זמינה תמיד בטלפון</li>
                  <li>• קלה להצגה ולשיתוף</li>
                  <li>• כוללת תיעוד מצולם</li>
                  <li>• מתעדכנת אוטומטית</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Contact */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">צור קשר</h2>
          <div className="max-w-2xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">פרטי התקשרות</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:052-4516082" className="hover:text-blue-500">052-4516082</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>טירת הכרמל והסביבה</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>זמינות 24/7</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">שעות פעילות</h3>
                <div className="space-y-2">
                  <p>ראשון - חמישי: 24/7</p>
                  <p>שישי: 24/7</p>
                  <p>שבת: 24/7</p>
                  <p className="text-blue-500 font-bold">* זמינים בכל שעות היממה</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );

  return (
    <PlumberLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {richContent}
    </PlumberLayout>
  );
}
