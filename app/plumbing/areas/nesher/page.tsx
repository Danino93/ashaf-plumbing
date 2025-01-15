"use client";

import PlumberLayout from '@/app/components/plumberlayout';

export default function NesherPlumberPage() {
  // SEO Data
  const seoData = {
    title: "אינסטלטור בנשר | שירותי אינסטלציה מקצועיים 24/7 | אשף האינסטלציה",
    description: "אינסטלטור מקצועי בנשר - שירות 24/7, מחירים הוגנים, הגעה תוך 30 דקות. מומחים בפתיחת סתימות, תיקון נזילות, והתקנת צנרת. ☎ 052-4516082",
    keywords: "אינסטלטור בנשר, שירותי אינסטלציה בנשר, פתיחת סתימות בנשר, תיקון נזילות בנשר, החלפת צנרת בנשר, ביובית בנשר",
    ogTitle: "אינסטלטור בנשר - שירות מקצועי 24/7 | אשף האינסטלציה",
    ogDescription: "שירותי אינסטלציה מקצועיים בנשר והסביבה. זמינות 24/7, הגעה מהירה, מחירים הוגנים ושירות אמין. התקשרו עכשיו!",
    ogImage: "/images/plumber-nesher-hero.jpg"
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "PlumbingService",
    "name": "אשף האינסטלציה - אינסטלטור בנשר",
    "description": "שירותי אינסטלציה מקצועיים בנשר והסביבה. מתמחים בפתיחת סתימות, תיקון נזילות, החלפת צנרת ושירותי ביוב.",
    "url": "https://ashaf-inst.co.il/plumbing/areas/nesher",
    "telephone": "052-4516082",
    "priceRange": "₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "נשר",
      "addressRegion": "חיפה",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.7644,
      "longitude": 35.0484
    },
    "areaServed": {
      "@type": "City",
      "name": "נשר",
      "sameAs": "https://he.wikipedia.org/wiki/נשר_(עיר)"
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
      "name": "שירותי אינסטלציה בנשר",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "פתיחת סתימות בנשר",
            "description": "שירות מקצועי לפתיחת סתימות בכיורים, אסלות וביוב"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "תיקון נזילות בנשר",
            "description": "איתור ותיקון נזילות מים בצנרת, גג ומערכות אינסטלציה"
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
      "reviewBody": "שירות מעולה ומקצועי! הגיע תוך 20 דקות ופתר את הבעיה במהירות. ממליץ בחום!"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "120",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בנשר",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "צוות מקצועי ומנוסה של אינסטלטורים בנשר לשירותכם 24/7. מומחים בפתיחת סתימות, תיקון נזילות, החלפת צנרת ושירותי ביוב. אחריות מלאה על כל עבודה!",
    mainImage: {
      src: "/images/plumber-nesher-hero.jpg",
      alt: "אינסטלטור מקצועי בנשר בעבודה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור בנשר", href: "/plumbing/areas/nesher" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "למה לבחור באשף האינסטלציה בנשר?",
    subtitle: "המומחים שלנו לשירותכם",
    description: "צוות האינסטלטורים המקצועי שלנו בנשר מספק שירות מהיר, אמין ומקצועי. אנחנו מתחייבים לאיכות, שקיפות ושירות ללא פשרות.",
    image: {
      src: "/images/plumber-nesher-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בנשר"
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
      id: "advantages",
      label: "יתרונות",
      href: "#advantages"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "service-areas",
      label: "אזורי שירות",
      href: "#service-areas"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "reviews",
      label: "המלצות",
      href: "#reviews"
    },
    {
      id: "technology",
      label: "טכנולוגיה",
      href: "#technology"
    },
    {
      id: "green",
      label: "שירותים ירוקים",
      href: "#green"
    },
    {
      id: "safety",
      label: "בטיחות",
      href: "#safety"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בנשר",
    subtitle: "מענה מהיר ומקצועי 24/7",
    description: "אנחנו באשף האינסטלציה מספקים שירותי אינסטלציה מקצועיים בנשר והסביבה. הצוות שלנו מוסמך ומנוסה, עם דגש על שירות מהיר, אמין ומקצועי. אנחנו מתמחים בכל סוגי עבודות האינסטלציה, כולל פתיחת סתימות, תיקון נזילות, החלפת צנרת ושירותי ביוב."
  };

  return (
    <PlumberLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* תוכן נוסף וסקשנים */}
      <div className="space-y-12 md:space-y-24">
        {/* סקשן אודות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אודות השירות שלנו בנשר</h2>
          <div className="prose prose-lg max-w-none">
            <p>
              אשף האינסטלציה מספק שירותי אינסטלציה מקצועיים בנשר והסביבה כבר למעלה מעשור. 
              הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, המתמחים בכל סוגי עבודות האינסטלציה.
            </p>
            <p>
              אנחנו מבינים שבעיות אינסטלציה יכולות להופיע בכל רגע, ולכן אנחנו זמינים 24/7 
              לכל קריאה. הצוות שלנו מגיע מצויד בכל הכלים והציוד המתקדם ביותר, כדי לתת מענה 
              מהיר ומקצועי לכל בעיה.
            </p>
          </div>
        </section>

        {/* סקשן יתרונות */}
        <section id="advantages" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">מהירות תגובה</h3>
              <p>הגעה תוך 30 דקות לכל נקודה בנשר והסביבה</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">💪</div>
              <h3 className="text-xl font-bold mb-2">מקצועיות</h3>
              <p>צוות מוסמך ומנוסה עם ידע נרחב בכל סוגי העבודות</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">מחיר הוגן</h3>
              <p>תמחור שקוף והוגן, ללא הפתעות או תוספות</p>
            </div>
          </div>
        </section>

        {/* סקשן שירותים נוספים */}
        <section id="services" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שירותים נוספים באזור נשר</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">שירותי ביובית</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  פתיחת סתימות ביוב
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  שטיפת קווים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  צילום וידאו
                </li>
              </ul>
            </div>
            <div className="border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">שיפוץ אמבטיות</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  החלפת אמבטיה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  התקנת מקלחון
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  איטום רטיבות
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן אזורי שירות */}
        <section id="service-areas" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות בנשר והסביבה</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 text-center">
              <h3 className="font-bold">תל חנן</h3>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <h3 className="font-bold">רמות יצחק</h3>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <h3 className="font-bold">גבעת נשר</h3>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <h3 className="font-bold">בן דור</h3>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <h3 className="font-bold">רמות כהן</h3>
            </div>
            <div className="bg-white rounded-xl p-4 text-center">
              <h3 className="font-bold">גבעת עמוס</h3>
            </div>
          </div>
        </section>

        {/* סקשן שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold mb-2">כמה עולה קריאת אינסטלטור בנשר?</h3>
              <p>המחיר מתחיל מ-150 ש"ח לקריאה בסיסית. המחיר הסופי תלוי בסוג העבודה והחומרים הנדרשים.</p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold mb-2">האם אתם עובדים 24/7?</h3>
              <p>כן, אנחנו זמינים 24 שעות ביממה, 7 ימים בשבוע, כולל שבתות וחגים.</p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold mb-2">האם אתם נותנים אחריות על העבודה?</h3>
              <p>כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים.</p>
            </div>
          </div>
        </section>

        {/* סקשן המלצות */}
        <section id="reviews" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה הלקוחות אומרים עלינו</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2">5/5</div>
              </div>
              <p className="mb-4">"הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. מומלץ!"</p>
              <div className="font-bold">- דני כהן, נשר</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2">5/5</div>
              </div>
              <p className="mb-4">"שירות מעולה, מקצועי ואדיב. מחיר הוגן ועבודה נקייה."</p>
              <div className="font-bold">- רונית לוי, תל חנן</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">★★★★★</div>
                <div className="mr-2">5/5</div>
              </div>
              <p className="mb-4">"אמינות, מקצועיות ושירות מעולה. ממליץ בחום!"</p>
              <div className="font-bold">- משה כהן, רמות יצחק</div>
            </div>
          </div>
        </section>

        {/* סקשן צדשנות טכנולוגית */}
        <section id="technology" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טכנולוגיה מתקדמת בשירות הלקוח</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="text-4xl mb-4">📹</div>
              <h3 className="text-xl font-bold mb-3">צילום צנרת HD</h3>
              <p className="text-gray-700">מצלמות HD מתקדמות לאיתור מדויק של בעיות בצנרת ללא הרס מיותר</p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  איתור מדויק של סתימות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  זיהוי סדקים וקורוזיה
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  תיעוד מצב הצנרת
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="text-4xl mb-4">🌡️</div>
              <h3 className="text-xl font-bold mb-3">מצלמות תרמיות</h3>
              <p className="text-gray-700">איתור נזילות סמויות באמצעות טכנולוגיה תרמית מתקדמת</p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  גילוי נזילות נסתרות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  מניעת נזקי רטיבות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  חיסכון בעלויות תיקון
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-3">מערכת דיגיטלית</h3>
              <p className="text-gray-700">ניהול קריאות שירות ומעקב בזמן אמת אחר הטיפול בתקלה</p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  עדכונים בזמן אמת
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  תיעוד היסטוריית טיפולים
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  משוב לקוחות מיידי
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן שירותים ירוקים */}
        <section id="green" className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">פתרונות ירוקים וחסכוניים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">חיסכון במים ואנרגיה</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-lg mb-2">ברזים חסכוניים</h4>
                  <p>התקנת ברזים עם חיישנים וווסתי ספיקה לחיסכון של עד 50% בצריכת המים</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-lg mb-2">מערכות סולאריות</h4>
                  <p>התקנת מערכות חימום מים סולאריות יעילות וחסכוניות</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h4 className="font-bold text-lg mb-2">מחזור מים אפורים</h4>
                  <p>מערכות לטיהור וניצול מי כיורים ומקלחות להשקיה וניקיון</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">יתרונות לסביבה ולכיס</h3>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">🌱</span>
                    <div>
                      <h5 className="font-bold mb-1">הפחתת פליטת גזי חממה</h5>
                      <p className="text-gray-600">שימוש במערכות יעילות המפחיתות את טביעת הרגל הפחמנית</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">💧</span>
                    <div>
                      <h5 className="font-bold mb-1">חיסכון במים</h5>
                      <p className="text-gray-600">הפחתה משמעותית בצריכת המים החודשית</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 text-xl">💰</span>
                    <div>
                      <h5 className="font-bold mb-1">חיסכון כספי</h5>
                      <p className="text-gray-600">החזר השקעה מהיר והפחתת עלויות שוטפות</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן מדריך בטיחות */}
        <section id="safety" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך בטיחות אינסטלציה ביתית</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">בדיקות תקופתיות מומלצות</h3>
              <div className="space-y-4">
                <div className="border-r-4 border-blue-500 pr-4">
                  <h4 className="font-bold text-lg mb-2">בדיקה חודשית</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">⚡</span>
                      בדיקת לחץ מים בברזים
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">⚡</span>
                      חיפוש נזילות נראות לעין
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">⚡</span>
                      בדיקת תקינות ניאגרה
                    </li>
                  </ul>
                </div>
                <div className="border-r-4 border-green-500 pr-4">
                  <h4 className="font-bold text-lg mb-2">בדיקה שנתית</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">⚡</span>
                      בדיקת דוד שמש וקולטים
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">⚡</span>
                      ניקוי מסנני מים
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">⚡</span>
                      בדיקת צנרת ראשית
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">טיפים חשובים למניעת תקלות</h3>
              <div className="bg-gray-50 rounded-xl p-6">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">⚠️</span>
                    <div>
                      <h5 className="font-bold mb-1">מניעת קפיאת צנרת</h5>
                      <p className="text-gray-600">בחורף, השאירו טפטוף קל בברזים למניעת קפיאה ונזק לצנרת</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">⚠️</span>
                    <div>
                      <h5 className="font-bold mb-1">טיפול בסתימות</h5>
                      <p className="text-gray-600">התקינו מסננים בכיורים ומנעו השלכת שומנים ופסולת למערכת הביוב</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">⚠️</span>
                    <div>
                      <h5 className="font-bold mb-1">תחזוקת דוד</h5>
                      <p className="text-gray-600">בצעו ניקוי וטיפול תקופתי בדוד למניעת הצטברות אבנית</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-100">
                  <h4 className="font-bold text-red-700 mb-2">במקרה חירום</h4>
                  <p className="text-red-600">דעו היכן נמצא ברז המים הראשי וכיצד לסגור אותו במקרה של נזילה משמעותית</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן צור קשר */}
        <section id="contact" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">צור קשר</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">פרטי התקשרות</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:052-4516082" className="text-blue-600 hover:underline">052-4516082</a>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>נשר והסביבה</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>זמין 24/7</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">שירותים זמינים</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  פתיחת סתימות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  תיקון נזילות
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  החלפת צנרת
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  שירותי ביוב
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
