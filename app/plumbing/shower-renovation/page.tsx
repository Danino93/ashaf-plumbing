"use client";

import React from 'react';
import LeakDetectionPageTemplate from '@/app/components/plumberlayout';

export default function ShowerRenovationPage() {
  // SEO Data
  const seoData = {
    title: "שיפוץ חדר מקלחת | מומחים לשיפוץ חדרי אמבטיה בצפון",
    description: "שירותי שיפוץ חדרי מקלחת ואמבטיה מקצועיים בחיפה, קריות והצפון. מומחים בהתקנת מקלחונים, אמבטיות, ריצוף וחיפוי. ☎ התקשרו עכשיו לייעוץ חינם",
    keywords: [
      "שיפוץ חדר מקלחת",
      "שיפוץ חדר אמבטיה",
      "שיפוץ מקלחת בחיפה",
      "שיפוץ מקלחת בקריות",
      "שיפוץ אמבטיה בחיפה",
      "שיפוץ אמבטיה בקריות",
      "שיפוץ מקלחת בנהריה",
      "שיפוץ מקלחת בעכו",
      "שיפוץ אמבטיה בנהריה",
      "שיפוץ אמבטיה בעכו",
      "התקנת מקלחון",
      "החלפת אמבטיה",
      "ריצוף חדר מקלחת",
      "חיפוי קירות מקלחת"
    ],
    openGraph: {
      title: "שיפוץ חדר מקלחת | מומחים לשיפוץ חדרי אמבטיה בצפון",
      description: "שירותי שיפוץ חדרי מקלחת ואמבטיה מקצועיים בחיפה, קריות והצפון. התקשרו עכשיו לייעוץ חינם",
      url: "https://ashaf-plumbing.co.il/plumbing/shower-renovation",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // Schema.org Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "שיפוץ חדר מקלחת",
    "description": "שירות מקצועי לשיפוץ ושדרוג חדרי מקלחת ואמבטיה. כולל החלפת אמבטיה, התקנת מקלחון, ריצוף וחיפוי.",
    "provider": {
      "@type": "LocalBusiness",
      "name": "אשף האינסטלציה",
      "image": "/images/logo.png",
      "telephone": "052-4516082",
      "priceRange": "₪₪₪",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "חיפה והקריות",
        "addressRegion": "חיפה",
        "addressCountry": "IL"
      }
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "חיפה"
      },
      {
        "@type": "City",
        "name": "קריות"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי שיפוץ חדר מקלחת",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "שיפוץ חדר מקלחת מלא",
            "description": "שיפוץ מקיף הכולל החלפת אמבטיה/מקלחון, ריצוף, חיפוי וצנרת"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "התקנת מקלחון",
            "description": "התקנה מקצועית של מקלחונים מכל הסוגים"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "החלפת אמבטיה",
            "description": "החלפת אמבטיה כולל איטום וחיבור לצנרת"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "ריצוף וחיפוי",
            "description": "ריצוף וחיפוי קירות בחדר המקלחת"
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "180",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  // Hero Section Data
  const heroData = {
    title: "שיפוץ חדר מקלחת מקצועי",
    subtitle: "התמחות בחידוש חדרי אמבטיה",
    description: "שירות מקצועי ואמין לשיפוץ חדר המקלחת שלכם. צוות מנוסה, חומרים איכותיים ואחריות מלאה על כל עבודה.",
    mainImage: {
      src: "/images/shower-renovation-hero.jpg",
      alt: "שיפוץ חדר מקלחת מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "שיפוץ חדר מקלחת", href: "/plumbing/shower-renovation" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לשיפוץ חדרי מקלחת",
    subtitle: "ניסיון של למעלה מ-20 שנה",
    description: "הצוות המקצועי שלנו מתמחה בשיפוץ חדרי מקלחת ואמבטיה, עם דגש על איכות, אסתטיקה ופונקציונליות.",
    image: {
      src: "/images/bathroom-expert.jpg",
      alt: "צוות מומחים לשיפוץ חדר מקלחת"
    },
    stats: [
      {
        value: "20+",
        label: "שנות ניסיון",
        icon: "🏆"
      },
      {
        value: "1000+",
        label: "לקוחות מרוצים",
        icon: "👥"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "תכנון מקצועי",
        description: "תכנון מדויק של חלל חדר המקלחת"
      },
      {
        title: "חומרים איכותיים",
        description: "שימוש בחומרים העמידים ביותר"
      }
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "overview", label: "למה לשפץ?", href: "#overview" },
    { id: "trends", label: "טרנדים 2024", href: "#trends" },
    { id: "tile-guide", label: "מדריך אריחים", href: "#tile-guide" },
    { id: "services", label: "השירותים שלנו", href: "#services" },
    { id: "energy-efficiency", label: "חיסכון באנרגיה", href: "#energy-efficiency" },
    { id: "safety", label: "בטיחות", href: "#safety" },
    { id: "materials", label: "חומרי גמר", href: "#materials-comparison" },
    { id: "lighting", label: "תאורה נכונה", href: "#lighting" },
    { id: "maintenance", label: "מדריך תחזוקה", href: "#maintenance" },
    { id: "sanitary-guide", label: "כלים סניטריים", href: "#sanitary-guide" },
    { id: "small-bathroom", label: "חדרים קטנים", href: "#small-bathroom" },
    { id: "shower-vs-bath", label: "מקלחון או אמבטיה", href: "#shower-vs-bath" },
    { id: "contractor-guide", label: "בחירת קבלן", href: "#contractor-guide" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "contact", label: "צור קשר", href: "#contact" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שיפוץ חדר מקלחת מקצועי",
    subtitle: "המומחים לחידוש חדרי אמבטיה",
    description: "אנו מציעים שירות מקיף לשיפוץ חדר המקלחת שלכם, החל מתכנון ועד לביצוע. הצוות המקצועי שלנו ידאג להפוך את חדר המקלחת שלכם למרחב מודרני, יפה ופונקציונלי."
  };

  return (
    <LeakDetectionPageTemplate
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* Overview Section */}
      <section id="overview" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">למה לשפץ את חדר המקלחת?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                שיפוץ חדר מקלחת הוא אחד השיפוצים החשובים ביותר בבית. חדר מקלחת מיושן או פגום עלול לגרום לנזקים משמעותיים
                כמו רטיבות, עובש ונזילות. שיפוץ מקצועי יכול:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>להעלות את ערך הנכס שלכם</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>למנוע נזקי רטיבות ועובש</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>לשפר את איכות החיים שלכם</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span>לחסוך בצריכת המים</span>
                </li>
              </ul>
            </div>
            <div className="relative rounded-xl overflow-hidden h-64">
              <img
                src="/images/modern-bathroom.jpg"
                alt="חדר מקלחת מודרני"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trends 2024 Section */}
      <section id="trends" className="mb-16">
        <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">טרנדים בעיצוב חדרי מקלחת 2024</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-600">טרנדים מובילים</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "מקלחונים ללא מסגרת",
                      description: "מראה נקי ומינימליסטי שמגדיל את החלל ויזואלית",
                      icon: "🚿"
                    },
                    {
                      title: "אריחים גדולים",
                      description: "אריחים בגודל 120x120 ליצירת מראה המשכי ונקי",
                      icon: "🔲"
                    },
                    {
                      title: "צבעי טבע",
                      description: "שילוב גוונים טבעיים ואלמנטים אורגניים",
                      icon: "🌿"
                    },
                    {
                      title: "טכנולוגיה חכמה",
                      description: "ברזים חכמים ומערכות שליטה דיגיטליות",
                      icon: "🤖"
                    }
                  ].map((trend, index) => (
                    <li key={index} className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
                      <span className="text-2xl">{trend.icon}</span>
                      <div>
                        <h4 className="font-bold mb-1">{trend.title}</h4>
                        <p className="text-gray-600">{trend.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4 text-blue-600">חידושים טכנולוגיים</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "מערכות חימום חכמות",
                      description: "שליטה דיגיטלית בטמפרטורה עם אפשרות תכנות",
                      icon: "🌡️"
                    },
                    {
                      title: "תאורה חכמה",
                      description: "תאורת LED מתכווננת עם חיישני תנועה",
                      icon: "💡"
                    },
                    {
                      title: "מראות חכמות",
                      description: "מראות עם תאורה מובנית ומניעת אדים",
                      icon: "🪞"
                    }
                  ].map((tech, index) => (
                    <div key={index} className="p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{tech.icon}</span>
                        <h4 className="font-bold">{tech.title}</h4>
                      </div>
                      <p className="text-gray-600">{tech.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tile Selection Guide Section */}
      <section id="tile-guide" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך המקיף לבחירת אריחים</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Types of Tiles */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">סוגי אריחים</h3>
              {[
                {
                  type: "פורצלן",
                  features: ["עמידות גבוהה", "מגוון עיצובים", "תחזוקה קלה"],
                  icon: "🏆"
                },
                {
                  type: "קרמיקה",
                  features: ["מחיר משתלם", "קל להתקנה", "מבחר צבעים"],
                  icon: "💎"
                },
                {
                  type: "שיש",
                  features: ["יוקרתי", "ייחודי", "אלגנטי"],
                  icon: "✨"
                }
              ].map((tile, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{tile.icon}</span>
                    <h4 className="font-bold">{tile.type}</h4>
                  </div>
                  <ul className="space-y-1">
                    {tile.features.map((feature, fIndex) => (
                      <li key={fIndex} className="text-gray-600 flex items-center gap-2">
                        <span className="text-blue-500">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Size Guide */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">מדריך מידות</h3>
              <div className="bg-gray-50 rounded-lg p-6">
                {[
                  {
                    size: "60x60",
                    recommendation: "מתאים לרצפה ולקירות בחדרים גדולים",
                    icon: "📏"
                  },
                  {
                    size: "30x60",
                    recommendation: "אידיאלי לקירות ומקלחונים",
                    icon: "📐"
                  },
                  {
                    size: "20x20",
                    recommendation: "מתאים לעיצובים וינטג׳ ורטרו",
                    icon: "🎯"
                  },
                  {
                    size: "120x120",
                    recommendation: "ליצירת מראה מודרני והמשכי",
                    icon: "🔲"
                  }
                ].map((size, index) => (
                  <div key={index} className="mb-4 last:mb-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{size.icon}</span>
                      <span className="font-bold">{size.size} ס״מ</span>
                    </div>
                    <p className="text-gray-600 text-sm">{size.recommendation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600 mb-4">טיפים לבחירה נכונה</h3>
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-6">
                {[
                  {
                    tip: "התאמה לגודל החדר",
                    description: "בחרו אריחים בגודל פרופורציונלי לחלל",
                    icon: "📊"
                  },
                  {
                    tip: "עמידות בפני החלקה",
                    description: "חשוב במיוחד לרצפת המקלחת",
                    icon: "🛡️"
                  },
                  {
                    tip: "תחזוקה",
                    description: "בחרו אריחים קלים לניקוי ותחזוקה",
                    icon: "🧹"
                  },
                  {
                    tip: "תקציב",
                    description: "הגדירו תקציב מראש וחפשו אפשרויות מתאימות",
                    icon: "💰"
                  }
                ].map((tip, index) => (
                  <div key={index} className="mb-4 last:mb-0 p-2 hover:bg-white rounded transition-colors">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{tip.icon}</span>
                      <h4 className="font-bold">{tip.tip}</h4>
                    </div>
                    <p className="text-gray-600 text-sm">{tip.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="mb-16">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השירותים שלנו</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "שיפוץ מלא",
                description: "שיפוץ מקיף של חדר המקלחת כולל החלפת כל התשתיות",
                icon: "🏗️"
              },
              {
                title: "החלפת אמבטיה",
                description: "החלפת אמבטיה ישנה בחדשה כולל איטום מקצועי",
                icon: "🛁"
              },
              {
                title: "התקנת מקלחון",
                description: "התקנת מקלחון חדש או החלפת מקלחון ישן",
                icon: "🚿"
              },
              {
                title: "ריצוף וחיפוי",
                description: "ריצוף וחיפוי קירות באריחים מודרניים",
                icon: "🔨"
              },
              {
                title: "החלפת צנרת",
                description: "החלפת צנרת ישנה בצנרת חדשה ואיכותית",
                icon: "🔧"
              },
              {
                title: "איטום מקצועי",
                description: "איטום מקצועי למניעת רטיבות ונזילות",
                icon: "💧"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Energy Efficiency Section */}
      <section id="energy-efficiency" className="mb-16">
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">חיסכון באנרגיה ומים</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4 text-green-600">פתרונות חסכוניים</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "ברזים חסכוניים",
                      description: "חיסכון של עד 50% בצריכת המים",
                      savings: "חיסכון שנתי: כ-2,000 ₪",
                      icon: "🚰"
                    },
                    {
                      title: "מקלחון חכם",
                      description: "בקרת טמפרטורה וזרימה מדויקת",
                      savings: "חיסכון שנתי: כ-1,500 ₪",
                      icon: "🚿"
                    },
                    {
                      title: "חימום מים יעיל",
                      description: "מערכות חימום מים מתקדמות",
                      savings: "חיסכון שנתי: כ-3,000 ₪",
                      icon: "♨️"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                      <span className="text-3xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold mb-1">{item.title}</h4>
                        <p className="text-gray-600 mb-2">{item.description}</p>
                        <p className="text-green-600 font-medium">{item.savings}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4 text-green-600">טכנולוגיות חדשניות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "חיישני נוכחות",
                      description: "הפעלה אוטומטית של תאורה ומים",
                      feature: "חיסכון בחשמל ומים",
                      icon: "👁️"
                    },
                    {
                      title: "בקרת טמפרטורה",
                      description: "שמירה על טמפרטורה קבועה",
                      feature: "חיסכון באנרגיה",
                      icon: "🌡️"
                    },
                    {
                      title: "מחזור מים",
                      description: "מערכת מחזור מים אפורים",
                      feature: "חיסכון במים",
                      icon: "♻️"
                    }
                  ].map((tech, index) => (
                    <div key={index} className="p-4 border border-green-100 rounded-lg hover:bg-green-50 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{tech.icon}</span>
                        <h4 className="font-bold">{tech.title}</h4>
                      </div>
                      <p className="text-gray-600 mb-2">{tech.description}</p>
                      <p className="text-green-600 text-sm font-medium">{tech.feature}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">בטיחות בחדר המקלחת</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Anti-slip Solutions */}
            <div>
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-yellow-600">פתרונות נגד החלקה</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "משטחים מונעי החלקה",
                      description: "אריחים עם דירוג R11 ומעלה",
                      icon: "🛡️"
                    },
                    {
                      title: "שטיחוני גומי",
                      description: "לאזורים רטובים במיוחד",
                      icon: "🔲"
                    },
                    {
                      title: "ציפויים מיוחדים",
                      description: "טיפול נגד החלקה לאריחים קיימים",
                      icon: "🔄"
                    }
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Support Features */}
            <div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-blue-600">אמצעי תמיכה</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "מאחזי יד",
                      description: "התקנה מקצועית בנקודות אסטרטגיות",
                      icon: "🤝"
                    },
                    {
                      title: "מושב מתקפל",
                      description: "פתרון בטיחותי למקלחת",
                      icon: "💺"
                    },
                    {
                      title: "ידיות אחיזה",
                      description: "תמיכה נוספת לכניסה ויציאה",
                      icon: "✋"
                    }
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Emergency Features */}
            <div>
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 text-red-600">מערכות חירום</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "לחצן מצוקה",
                      description: "להזעקת עזרה במקרה הצורך",
                      icon: "🆘"
                    },
                    {
                      title: "תאורת חירום",
                      description: "הפעלה אוטומטית בהפסקת חשמל",
                      icon: "💡"
                    },
                    {
                      title: "ברז ניתוק מהיר",
                      description: "לסגירת המים במקרה חירום",
                      icon: "🚰"
                    }
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials Comparison Section */}
      <section id="materials-comparison" className="mb-16">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השוואת חומרי גמר</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-4 text-right">חומר</th>
                  <th className="p-4 text-center">עלות</th>
                  <th className="p-4 text-center">עמידות</th>
                  <th className="p-4 text-center">תחזוקה</th>
                  <th className="p-4 text-center">אורך חיים</th>
                  <th className="p-4 text-center">יתרונות</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    material: "קרמיקה",
                    cost: "₪₪",
                    durability: "בינונית",
                    maintenance: "קלה",
                    lifespan: "10-15 שנים",
                    advantages: ["מחיר משתלם", "מבחר עיצובים", "קל להתקנה"]
                  },
                  {
                    material: "פורצלן",
                    cost: "₪₪₪",
                    durability: "גבוהה מאוד",
                    maintenance: "קלה מאוד",
                    lifespan: "20+ שנים",
                    advantages: ["עמידות גבוהה", "נגד שחיקה", "מראה יוקרתי"]
                  },
                  {
                    material: "שיש",
                    cost: "₪₪₪₪",
                    durability: "גבוהה",
                    maintenance: "בינונית",
                    lifespan: "15-20 שנים",
                    advantages: ["יוקרתי", "ייחודי", "ערך גבוה"]
                  },
                  {
                    material: "אפוקסי",
                    cost: "₪₪₪",
                    durability: "גבוהה מאוד",
                    maintenance: "קלה",
                    lifespan: "15+ שנים",
                    advantages: ["עמיד למים", "חלק", "היגייני"]
                  }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4 font-bold">{row.material}</td>
                    <td className="p-4 text-center">{row.cost}</td>
                    <td className="p-4 text-center">{row.durability}</td>
                    <td className="p-4 text-center">{row.maintenance}</td>
                    <td className="p-4 text-center">{row.lifespan}</td>
                    <td className="p-4">
                      <ul className="list-disc list-inside">
                        {row.advantages.map((adv, i) => (
                          <li key={i} className="text-sm text-gray-600">{adv}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Lighting Section */}
      <section id="lighting" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">תאורה נכונה בחדר המקלחת</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Lighting Types */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600">סוגי תאורה</h3>
              <div className="grid gap-4">
                {[
                  {
                    type: "תאורה כללית",
                    description: "תאורת תקרה LED לתאורה בסיסית",
                    features: ["כיסוי מלא", "חסכונית באנרגיה", "אור אחיד"],
                    icon: "💡"
                  },
                  {
                    type: "תאורת מראה",
                    description: "תאורה ייעודית לאזור המראה",
                    features: ["מניעת צללים", "תאורה מדויקת", "אידיאלי לטיפוח"],
                    icon: "🪞"
                  },
                  {
                    type: "תאורת אווירה",
                    description: "תאורה דקורטיבית ליצירת אווירה",
                    features: ["ניתנת לעמעום", "מראה יוקרתי", "גמישות בעיצוב"],
                    icon: "✨"
                  }
                ].map((light, index) => (
                  <div key={index} className="bg-blue-50 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{light.icon}</span>
                      <h4 className="font-bold">{light.type}</h4>
                    </div>
                    <p className="text-gray-600 mb-3">{light.description}</p>
                    <ul className="space-y-1">
                      {light.features.map((feature, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <span className="text-blue-500">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Lighting Tips */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-blue-600">טיפים לתכנון תאורה</h3>
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-lg p-6">
                <div className="space-y-6">
                  {[
                    {
                      title: "מיקום נכון",
                      tips: [
                        "התקנת תאורה בגובה מתאים",
                        "הימנעות מצללים מיותרים",
                        "כיסוי כל פינות החדר"
                      ],
                      icon: "📍"
                    },
                    {
                      title: "בחירת עוצמת אור",
                      tips: [
                        "התאמה לגודל החדר",
                        "אפשרות לעמעום",
                        "שילוב מקורות אור שונים"
                      ],
                      icon: "🔆"
                    },
                    {
                      title: "בטיחות",
                      tips: [
                        "שימוש בגופי תאורה מוגני מים",
                        "התקנה על ידי חשמלאי מוסמך",
                        "מערכת גיבוי לחירום"
                      ],
                      icon: "⚡"
                    }
                  ].map((section, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-2xl">{section.icon}</span>
                        <h4 className="font-bold">{section.title}</h4>
                      </div>
                      <ul className="space-y-2">
                        {section.tips.map((tip, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="text-blue-500">✓</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Guide Section */}
      <section id="maintenance" className="mb-16">
        <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך תחזוקה לחדר המקלחת</h2>
          
          {/* Daily Maintenance */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🧹</span>
                <h3 className="text-xl font-bold text-indigo-600">תחזוקה יומית</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "ניגוב משטחים לאחר שימוש",
                  "אוורור החדר למניעת עובש",
                  "ניקוי מהיר של המקלחון",
                  "בדיקת תקינות הניקוז"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-600">
                    <span className="text-indigo-500 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🧽</span>
                <h3 className="text-xl font-bold text-indigo-600">ניקיון שבועי</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "ניקוי יסודי של המקלחון",
                  "ניקוי פילטרים וראשי ברזים",
                  "טיפול באבנית",
                  "חיטוי משטחים"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-600">
                    <span className="text-indigo-500 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🔍</span>
                <h3 className="text-xl font-bold text-indigo-600">בדיקות תקופתיות</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "בדיקת איטום קירות ורצפה",
                  "בדיקת תקינות סיליקון",
                  "בדיקת חיבורי צנרת",
                  "בדיקת מערכת האוורור"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-600">
                    <span className="text-indigo-500 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">⚡</span>
                <h3 className="text-xl font-bold text-indigo-600">טיפול מונע</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "חידוש סיליקון כל שנה",
                  "ניקוי מקצועי של אבנית",
                  "טיפול נגד עובש",
                  "בדיקת מערכות חשמל"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-600">
                    <span className="text-indigo-500 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Troubleshooting Guide */}
          <div className="bg-white rounded-xl p-8 shadow-md mb-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">פתרון בעיות נפוצות</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  problem: "נזילות מהמקלחון",
                  solutions: [
                    "בדיקת תקינות הסיליקון",
                    "חיזוק ברגים ומחברים",
                    "החלפת אטמים במידת הצורך"
                  ],
                  icon: "💧"
                },
                {
                  problem: "סתימות בניקוז",
                  solutions: [
                    "ניקוי שוטף של הניקוז",
                    "שימוש בחומרי ניקוי מתאימים",
                    "הזמנת שירות מקצועי לפתיחת סתימות"
                  ],
                  icon: "🚰"
                },
                {
                  problem: "עובש על הקירות",
                  solutions: [
                    "שיפור האוורור",
                    "ניקוי עם חומרים נגד עובש",
                    "טיפול באיטום במידת הצורך"
                  ],
                  icon: "🌫️"
                },
                {
                  problem: "אבנית על הברזים",
                  solutions: [
                    "ניקוי שוטף עם חומץ",
                    "שימוש במסיר אבנית מקצועי",
                    "התקנת מרכך מים"
                  ],
                  icon: "✨"
                }
              ].map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{item.icon}</span>
                    <h4 className="text-lg font-bold text-gray-800">{item.problem}</h4>
                  </div>
                  <ul className="space-y-2">
                    {item.solutions.map((solution, sIndex) => (
                      <li key={sIndex} className="flex items-start gap-2 text-gray-600">
                        <span className="text-indigo-500">•</span>
                        <span>{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Maintenance Tips */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">טיפים מקצועיים לתחזוקה</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "חומרי ניקוי מומלצים",
                  tips: [
                    "שימוש בחומרים ידידותיים לסביבה",
                    "הימנעות מחומרים שוחקים",
                    "שימוש בחומרים מותאמים לסוג המשטח"
                  ],
                  icon: "🧪"
                },
                {
                  title: "כלי עבודה חיוניים",
                  tips: [
                    "מגב איכותי לניקוי המקלחון",
                    "מברשות רכות לניקוי משטחים",
                    "כלים מקצועיים לפתיחת סתימות"
                  ],
                  icon: "🛠️"
                },
                {
                  title: "תדירות תחזוקה",
                  tips: [
                    "ניקיון יומי בסיסי",
                    "ניקיון שבועי מעמיק",
                    "טיפול מקצועי כל חצי שנה"
                  ],
                  icon: "📅"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{item.icon}</span>
                    <h4 className="text-lg font-bold text-gray-800">{item.title}</h4>
                  </div>
                  <ul className="space-y-2">
                    {item.tips.map((tip, tIndex) => (
                      <li key={tIndex} className="flex items-start gap-2 text-gray-600">
                        <span className="text-indigo-500">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sanitary Equipment Guide Section */}
      <section id="sanitary-guide" className="mb-16">
        <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך המקיף לבחירת כלים סניטריים</h2>
          
          {/* Toilets Guide */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-orange-600">מדריך לבחירת אסלות</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  type: "אסלה תלויה",
                  features: [
                    "חסכונית במים",
                    "קלה לניקוי",
                    "מראה מודרני",
                    "חיסכון במקום"
                  ],
                  cons: [
                    "מחיר גבוה יותר",
                    "התקנה מורכבת"
                  ],
                  icon: "🚽"
                },
                {
                  type: "אסלה מונחת",
                  features: [
                    "התקנה פשוטה",
                    "מחיר משתלם",
                    "אמינות גבוהה",
                    "מבחר עיצובים"
                  ],
                  cons: [
                    "תופסת יותר מקום",
                    "ניקוי מורכב יותר"
                  ],
                  icon: "🏠"
                },
                {
                  type: "אסלה חכמה",
                  features: [
                    "שטיפה אוטומטית",
                    "חימום מושב",
                    "פונקציות נוחות",
                    "היגיינה מקסימלית"
                  ],
                  cons: [
                    "מחיר גבוה",
                    "תחזוקה יקרה"
                  ],
                  icon: "🤖"
                }
              ].map((toilet, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{toilet.icon}</span>
                    <h4 className="text-xl font-bold">{toilet.type}</h4>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-bold text-green-600 mb-2">יתרונות</h5>
                      <ul className="space-y-1">
                        {toilet.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-600">
                            <span className="text-green-500">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-bold text-red-600 mb-2">חסרונות</h5>
                      <ul className="space-y-1">
                        {toilet.cons.map((con, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-600">
                            <span className="text-red-500">•</span>
                            <span>{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sinks Guide */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-orange-600">מדריך לבחירת כיורים</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  type: "כיור מונח",
                  description: "מונח על משטח העבודה",
                  features: ["מראה מודרני", "התקנה קלה", "מבחר עיצובים"],
                  icon: "🏺"
                },
                {
                  type: "כיור שולחני",
                  description: "משולב במשטח העבודה",
                  features: ["ניקוי קל", "מראה נקי", "חסכוני במקום"],
                  icon: "🔲"
                },
                {
                  type: "כיור תלוי",
                  description: "מחובר ישירות לקיר",
                  features: ["חסכוני במקום", "מראה מינימליסטי", "גישה נוחה"],
                  icon: "📏"
                },
                {
                  type: "כיור זכוכית",
                  description: "עשוי מזכוכית מחוסמת",
                  features: ["יוקרתי", "ייחודי", "קל לניקוי"],
                  icon: "✨"
                }
              ].map((sink, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{sink.icon}</span>
                    <h4 className="text-lg font-bold">{sink.type}</h4>
                  </div>
                  <p className="text-gray-600 mb-4">{sink.description}</p>
                  <ul className="space-y-2">
                    {sink.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600">
                        <span className="text-orange-500">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Faucets Guide */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-orange-600">מדריך לבחירת ברזים</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl font-bold mb-4">סוגי ברזים</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      type: "ברז עומד",
                      features: ["התקנה קלה", "מבחר עיצובים", "מחיר משתלם"],
                      icon: "🚰"
                    },
                    {
                      type: "ברז קיר",
                      features: ["חסכוני במקום", "מראה נקי", "קל לניקוי"],
                      icon: "🔧"
                    },
                    {
                      type: "ברז חכם",
                      features: ["חיישן תנועה", "חסכוני במים", "היגייני"],
                      icon: "🤖"
                    },
                    {
                      type: "ברז תרמוסטטי",
                      features: ["בקרת טמפרטורה", "בטיחותי", "נוח לשימוש"],
                      icon: "🌡️"
                    }
                  ].map((faucet, index) => (
                    <div key={index} className="p-4 border border-orange-100 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{faucet.icon}</span>
                        <h5 className="font-bold">{faucet.type}</h5>
                      </div>
                      <ul className="space-y-1">
                        {faucet.features.map((feature, i) => (
                          <li key={i} className="text-sm text-gray-600">• {feature}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl font-bold mb-4">טיפים לבחירת ברז</h4>
                <div className="space-y-6">
                  {[
                    {
                      title: "איכות חומרים",
                      tips: [
                        "בחרו ברזים מפליז איכותי",
                        "ציפוי כרום עמיד",
                        "מנגנון קרמי איכותי"
                      ],
                      icon: "⭐"
                    },
                    {
                      title: "חיסכון במים",
                      tips: [
                        "מנגנון חסכוני מובנה",
                        "ווסת ספיקה",
                        "דירוג אנרגטי גבוה"
                      ],
                      icon: "💧"
                    },
                    {
                      title: "תחזוקה",
                      tips: [
                        "קלות פירוק והרכבה",
                        "זמינות חלקי חילוף",
                        "אחריות יצרן"
                      ],
                      icon: "🔧"
                    }
                  ].map((section, index) => (
                    <div key={index} className="bg-orange-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{section.icon}</span>
                        <h5 className="font-bold">{section.title}</h5>
                      </div>
                      <ul className="space-y-2">
                        {section.tips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-600">
                            <span className="text-orange-500">✓</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Accessories */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-orange-600">אביזרים נלווים מומלצים</h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  item: "מחזיק נייר טואלט",
                  features: ["התקנה נוחה", "עמיד", "עיצוב מודרני"],
                  icon: "🧻"
                },
                {
                  item: "מתלה מגבות",
                  features: ["קיבולת גבוהה", "חומרים איכותיים", "מראה נקי"],
                  icon: "🎀"
                },
                {
                  item: "סבוניה",
                  features: ["קל לניקוי", "עמיד לחלודה", "עיצוב תואם"],
                  icon: "🧼"
                },
                {
                  item: "מדף אחסון",
                  features: ["נשיאה גבוהה", "התקנה יציבה", "שימושי"],
                  icon: "📚"
                }
              ].map((accessory, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{accessory.icon}</span>
                    <h4 className="font-bold">{accessory.item}</h4>
                  </div>
                  <ul className="space-y-2">
                    {accessory.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-600">
                        <span className="text-orange-500">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Small Bathroom Solutions Section */}
      <section id="small-bathroom" className="mb-16">
        <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">פתרונות לחדרי מקלחת קטנים</h2>
          
          {/* Space Saving Solutions */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-6 text-teal-600">פתרונות אחסון חכמים</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "מדפים מרחפים",
                    description: "ניצול מקסימלי של חלל הקיר",
                    tips: ["התקנה בגבהים שונים", "שילוב תאורה נסתרת"],
                    icon: "📚"
                  },
                  {
                    title: "ארון מראה",
                    description: "שילוב של מראה ואחסון",
                    tips: ["תאורה מובנית", "מדפים מתכווננים"],
                    icon: "🪞"
                  },
                  {
                    title: "סלסלות תלויות",
                    description: "אחסון גמיש ונגיש",
                    tips: ["קל להתקנה", "עמיד בפני רטיבות"],
                    icon: "🧺"
                  }
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-teal-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h4 className="font-bold">{item.title}</h4>
                    </div>
                    <p className="text-gray-600 mb-2">{item.description}</p>
                    <ul className="space-y-1">
                      {item.tips.map((tip, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <span className="text-teal-500">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-6 text-teal-600">עיצוב חכם</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "צבעים ותאורה",
                    features: [
                      "שימוש בצבעים בהירים",
                      "תאורה היקפית",
                      "מראות אסטרטגיות"
                    ],
                    icon: "🎨"
                  },
                  {
                    title: "אריחים וחיפויים",
                    features: [
                      "אריחים גדולים",
                      "דוגמאות אופקיות",
                      "חיפוי עד התקרה"
                    ],
                    icon: "🔲"
                  },
                  {
                    title: "אשליות אופטיות",
                    features: [
                      "מראות מקיר לקיר",
                      "קווים נקיים",
                      "רצף עיצובי"
                    ],
                    icon: "✨"
                  }
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-teal-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h4 className="font-bold">{item.title}</h4>
                    </div>
                    <ul className="space-y-1">
                      {item.features.map((feature, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <span className="text-teal-500">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-6 text-teal-600">פתרונות סניטריים</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "מקלחון פינתי",
                    benefits: [
                      "חסכוני במקום",
                      "נוח לשימוש",
                      "מראה מודרני"
                    ],
                    icon: "🚿"
                  },
                  {
                    title: "אסלה תלויה",
                    benefits: [
                      "חיסכון במקום",
                      "קל לניקוי",
                      "מראה מרחף"
                    ],
                    icon: "🚽"
                  },
                  {
                    title: "כיור קומפקטי",
                    benefits: [
                      "עיצוב חסכוני",
                      "פונקציונליות מלאה",
                      "מגוון אפשרויות"
                    ],
                    icon: "🏺"
                  }
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-teal-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{item.icon}</span>
                      <h4 className="font-bold">{item.title}</h4>
                    </div>
                    <ul className="space-y-1">
                      {item.benefits.map((benefit, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <span className="text-teal-500">✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Design Tips */}
          <div className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="text-2xl font-bold mb-6 text-gray-800">טיפים מקצועיים לעיצוב חדר מקלחת קטן</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {[
                  {
                    title: "תכנון נכון",
                    tips: [
                      "מדידות מדויקות של החלל",
                      "תכנון זרימת התנועה",
                      "ניצול כל פינה",
                      "שמירה על מרווחים מינימליים"
                    ],
                    icon: "📏"
                  },
                  {
                    title: "בחירת חומרים",
                    tips: [
                      "חומרים קלים לניקוי",
                      "משטחים מחזירי אור",
                      "חומרים עמידים במים",
                      "גוונים אחידים"
                    ],
                    icon: "🎯"
                  }
                ].map((section, index) => (
                  <div key={index} className="bg-teal-50 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{section.icon}</span>
                      <h4 className="text-lg font-bold">{section.title}</h4>
                    </div>
                    <ul className="space-y-2">
                      {section.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-600">
                          <span className="text-teal-500">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="space-y-6">
                {[
                  {
                    title: "אחסון יעיל",
                    tips: [
                      "שימוש בגובה החדר",
                      "פתרונות מודולריים",
                      "אחסון נסתר",
                      "ארגון חכם"
                    ],
                    icon: "📦"
                  },
                  {
                    title: "תאורה נכונה",
                    tips: [
                      "שילוב סוגי תאורה",
                      "מיקום אסטרטגי",
                      "תאורה מוסתרת",
                      "חיסכון באנרגיה"
                    ],
                    icon: "💡"
                  }
                ].map((section, index) => (
                  <div key={index} className="bg-teal-50 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{section.icon}</span>
                      <h4 className="text-lg font-bold">{section.title}</h4>
                    </div>
                    <ul className="space-y-2">
                      {section.tips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-600">
                          <span className="text-teal-500">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shower vs Bath Comparison Section */}
      <section id="shower-vs-bath" className="mb-16">
        <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מקלחון או אמבטיה? מדריך השוואה מקיף</h2>
          
          {/* Main Comparison */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🚿</span>
                <h3 className="text-2xl font-bold text-purple-600">מקלחון</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">יתרונות</h4>
                  <ul className="space-y-2">
                    {[
                      "חסכוני במקום",
                      "חסכוני במים",
                      "קל לניקוי ותחזוקה",
                      "התקנה מהירה יחסית",
                      "מתאים לכל גיל"
                    ].map((pro, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="text-green-500">✓</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">חסרונות</h4>
                  <ul className="space-y-2">
                    {[
                      "פחות מתאים לילדים קטנים",
                      "אין אפשרות לאמבטיה",
                      "מחיר התקנה גבוה יותר"
                    ].map((con, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="text-red-500">•</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🛁</span>
                <h3 className="text-2xl font-bold text-purple-600">אמבטיה</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">יתרונות</h4>
                  <ul className="space-y-2">
                    {[
                      "מתאים לכל המשפחה",
                      "אפשרות לאמבטיה מפנקת",
                      "מוסיף ערך לדירה",
                      "אידיאלי לילדים קטנים",
                      "אפשרויות עיצוב מגוונות"
                    ].map((pro, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="text-green-500">✓</span>
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">חסרונות</h4>
                  <ul className="space-y-2">
                    {[
                      "תופס יותר מקום",
                      "צריכת מים גבוהה יותר",
                      "תחזוקה מורכבת יותר"
                    ].map((con, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="text-red-500">•</span>
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Considerations */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "שיקולי מקום",
                points: [
                  "גודל חדר האמבטיה",
                  "תכנון חלל יעיל",
                  "אפשרויות מיקום"
                ],
                icon: "📏"
              },
              {
                title: "שיקולים כלכליים",
                points: [
                  "עלות התקנה",
                  "עלויות תחזוקה",
                  "השפעה על ערך הנכס"
                ],
                icon: "💰"
              },
              {
                title: "שיקולי משפחה",
                points: [
                  "גיל המשתמשים",
                  "צרכים מיוחדים",
                  "תכניות עתידיות"
                ],
                icon: "👨‍👩‍👧‍👦"
              }
            ].map((section, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{section.icon}</span>
                  <h4 className="text-lg font-bold">{section.title}</h4>
                </div>
                <ul className="space-y-2">
                  {section.points.map((point, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600">
                      <span className="text-purple-500">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contractor Selection Guide Section */}
      <section id="contractor-guide" className="mb-16">
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך לבחירת קבלן שיפוצים מקצועי</h2>
          
          {/* Main Checklist */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-6 text-green-600">רשימת בדיקה לבחירת קבלן</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "רישיונות והסמכות",
                    items: [
                      "רישיון קבלן רשום",
                      "ביטוח מקצועי",
                      "תעודות הסמכה רלוונטיות"
                    ],
                    icon: "📜"
                  },
                  {
                    title: "ניסיון והמלצות",
                    items: [
                      "שנות ניסיון בתחום",
                      "תיק עבודות מוכח",
                      "המלצות מלקוחות קודמים"
                    ],
                    icon: "⭐"
                  },
                  {
                    title: "התנהלות מקצועית",
                    items: [
                      "הצעת מחיר מפורטת",
                      "לוח זמנים ברור",
                      "חוזה עבודה מסודר"
                    ],
                    icon: "📋"
                  }
                ].map((check, index) => (
                  <div key={index} className="p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{check.icon}</span>
                      <h4 className="font-bold">{check.title}</h4>
                    </div>
                    <ul className="space-y-2">
                      {check.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600">
                          <span className="text-green-500">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-6 text-green-600">שאלות חשובות לקבלן</h3>
              <div className="space-y-4">
                {[
                  {
                    question: "כמה זמן אתה עוסק בתחום?",
                    why: "ניסיון הוא מפתח להצלחה",
                    icon: "⏳"
                  },
                  {
                    question: "האם יש לך ביטוח מקצועי?",
                    why: "הגנה על שני הצדדים",
                    icon: "🛡️"
                  },
                  {
                    question: "האם אתה נותן אחריות על העבודה?",
                    why: "בטחון לטווח ארוך",
                    icon: "✅"
                  },
                  {
                    question: "האם אוכל לקבל המלצות מלקוחות?",
                    why: "אימות איכות העבודה",
                    icon: "👥"
                  },
                  {
                    question: "מה כולל לוח הזמנים המפורט?",
                    why: "תכנון וארגון העבודה",
                    icon: "📅"
                  }
                ].map((qa, index) => (
                  <div key={index} className="p-4 border border-green-100 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{qa.icon}</span>
                      <h4 className="font-bold">{qa.question}</h4>
                    </div>
                    <p className="text-gray-600 text-sm">{qa.why}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Warning Signs */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-6 text-red-600">סימני אזהרה - למה לשים לב</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  warning: "מחיר נמוך באופן חריג",
                  explanation: "עלול להעיד על חומרים ירודים או עבודה לא מקצועית",
                  icon: "⚠️"
                },
                {
                  warning: "חוסר בהמלצות",
                  explanation: "קבלן מקצועי תמיד יוכל להציג המלצות מלקוחות קודמים",
                  icon: "❌"
                },
                {
                  warning: "לחץ לחתימה מיידית",
                  explanation: "קבלן אמין ייתן לכם זמן לשקול ולהשוות הצעות",
                  icon: "🚫"
                }
              ].map((warning, index) => (
                <div key={index} className="bg-red-50 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{warning.icon}</span>
                    <h4 className="font-bold text-red-600">{warning.warning}</h4>
                  </div>
                  <p className="text-gray-600 text-sm">{warning.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות</h2>
          <div className="space-y-6">
            {[
              {
                question: "כמה זמן לוקח שיפוץ חדר מקלחת?",
                answer: "שיפוץ מלא של חדר מקלחת אורך בממוצע בין 10-14 ימי עבודה, תלוי בהיקף העבודה והמורכבות."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנו מעניקים אחריות מלאה על כל עבודות השיפוץ למשך שנה, ואחריות נוספת על עבודות האיטום."
              },
              {
                question: "האם אתם מספקים את כל החומרים?",
                answer: "כן, אנחנו מספקים את כל חומרי העבודה והגמר, כולל אריחים, כלים סניטריים ואביזרים."
              },
              {
                question: "מה כולל שיפוץ חדר מקלחת מלא?",
                answer: "שיפוץ מלא כולל החלפת צנרת, איטום, ריצוף, חיפוי קירות, התקנת כלים סניטריים ואביזרי גמר."
              }
            ].map((item, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-bold mb-2">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section id="contact" className="mb-16">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 shadow-lg text-white">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">מוכנים להתחיל בשיפוץ?</h2>
            <p className="text-blue-100 mb-8">
              צרו איתנו קשר עכשיו לקבלת ייעוץ מקצועי והצעת מחיר ללא התחייבות
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:052-4516082"
                className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>התקשרו עכשיו</span>
                <span>📞</span>
              </a>
              <a
                href="#"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>השאירו פרטים</span>
                <span>📝</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="mb-16">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: "🏆",
                title: "מקצועיות",
                description: "צוות מנוסה ומיומן"
              },
              {
                icon: "⭐",
                title: "אמינות",
                description: "מאות לקוחות מרוצים"
              },
              {
                icon: "🛡️",
                title: "אחריות",
                description: "אחריות מלאה על העבודה"
              },
              {
                icon: "💰",
                title: "מחיר הוגן",
                description: "תמורה מלאה לכספך"
              }
            ].map((badge, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{badge.icon}</div>
                <h3 className="font-bold mb-1">{badge.title}</h3>
                <p className="text-sm text-gray-600">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LeakDetectionPageTemplate>
  );
}
