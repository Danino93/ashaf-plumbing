"use client";

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function AtlitPlumberPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'plumbing',
    name: 'שירותי אינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בעתלית והסביבה. מתמחים בפתיחת סתימות, תיקון נזילות, החלפת צנרת ושירותי ביוב 24/7.',
    shortDescription: 'שירותי אינסטלציה מקצועיים בעתלית והסביבה',
    features: [
      'פתיחת סתימות מקצועית',
      'תיקון נזילות מים',
      'החלפת צנרת',
      'שירותי ביוב וניקוז'
    ],
    benefits: [
      'זמינות 24/7',
      'הגעה תוך 30 דקות',
      'מחירים הוגנים',
      'אחריות על כל עבודה'
    ],
    images: [
      {
        url: '/images/plumber-atlit-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'אינסטלטור מקצועי בעתלית'
      }
    ],
    priceRange: '₪₪'
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'atlit',
    name: 'עתלית',
    nameInEnglish: 'Atlit',
    region: 'חיפה',
    description: 'עתלית היא מועצה מקומית בחוף הכרמל, המשלבת אווירה כפרית עם קרבה לים.',
    coordinates: {
      latitude: 32.6941,
      longitude: 34.9404
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בעתלית | שירות אינסטלציה מהיר | 24/7",
    description: "תקלת אינסטלציה בעתלית? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      'אינסטלטור בעתלית',
      'שירותי אינסטלציה בעתלית',
      'פתיחת סתימות בעתלית',
      'תיקון נזילות בעתלית',
      'החלפת צנרת בעתלית',
      'ביובית בעתלית',
      'שירותי ביוב בעתלית',
      'אינסטלטור מקצועי בעתלית',
      'תיקון אינסטלציה בעתלית',
      'שירות אינסטלציה 24/7 בעתלית'
    ],
    openGraph: {
      title: "אינסטלטור בעתלית | שירות אינסטלציה מהיר | 24/7",
      description: "תקלת אינסטלציה בעתלית? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      images: [
        {
          url: 'https://ashaf-d.com/images/plumber-atlit-hero.jpg',
          width: 1200,
          height: 630,
          alt: 'אינסטלטור מקצועי בעתלית'
        }
      ],
      url: 'https://ashaf-d.com/plumbing/areas/atlit',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/plumbing/areas/atlit',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בעתלית",
    subtitle: "שירות 24/7 עם הגעה תוך 30 דקות",
    description: "שירות אינסטלציה מהיר ומקצועי ביישוב עתלית ובסביבת חוף הכרמל. הקרבה לים מגבירה שחיקת צנרת — אינסטלטור מנוסה עם פתרונות מותאמים לאקלים חוף, הגעה תוך 30 דקות.",
    mainImage: {
      src: "/images/plumber-atlit-main.jpg",
      alt: "אינסטלטור מקצועי בעתלית בפעולה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור בעתלית", href: "/plumbing/areas/atlit" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים לאינסטלציה בעתלית",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות האינסטלטורים המקצועי שלנו בעתלית מספק שירות מהיר ואיכותי עם אחריות מלאה על כל עבודה.",
    image: {
      src: "/images/plumber-atlit-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בעתלית"
    },
    features: [
      'פתיחת סתימות מקצועית',
      'תיקון נזילות מים',
      'החלפת צנרת',
      'שירותי ביוב וניקוז'
    ],
    benefits: [
      'זמינות 24/7',
      'הגעה תוך 30 דקות',
      'מחירים הוגנים',
      'אחריות על כל עבודה'
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "guide",
      label: "מדריך בחירת אינסטלטור",
      href: "#guide"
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
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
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
      id: "safety",
      label: "בטיחות",
      href: "#safety"
    },
    {
      id: "green",
      label: "פתרונות ירוקים",
      href: "#green"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בעתלית",
    subtitle: "מענה מהיר ומקצועי 24/7",
    description: "אנחנו באשף האינסטלציה מספקים שירותי אינסטלציה מקיפים בעתלית והסביבה. הצוות המקצועי שלנו מצויד בידע, ניסיון וכלים מתקדמים לטיפול בכל בעיית אינסטלציה."
  };

  const reviews = [
      {
        "name": "ורד נ.",
        "location": "מרכז עתלית",
        "rating": 5,
        "text": "תיקון מהיר של ברז דולף בסוף שבוע. הגיעו תוך 30 דקות ועבדו בצורה מקצועית. ממליצה!"
      },
      {
        "name": "מרדכי ב.",
        "location": "שכונת הגנים, עתלית",
        "rating": 5,
        "text": "פתיחת ביוב סתום בדחיפות. הגיע אינסטלטור מנוסה, פתר מהר ומחיר הוגן. תודה רבה!"
      },
      {
        "name": "לילי א.",
        "location": "עתלית הישנה",
        "rating": 5,
        "text": "שיפוץ אינסטלציה שלם בדירה. עבדו מסודר עם תכנון מוקדם. תוצאה נפלאה ומחיר הוגן."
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
        {/* סקשן 1: אודות השירות - משופר */}
        <section id="about" className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אינסטלטור מקצועי בעתלית - למה אשף האינסטלציה?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="prose max-w-none">
              <div className="bg-white rounded-xl p-6 shadow-md mb-6">
                <h3 className="text-xl font-bold text-blue-700 mb-4">המומחיות שלנו</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  עם ניסיון של מעל 15 שנה בענף האינסטלציה בעתלית והסביבה, צברנו מומחיות ייחודית בטיפול במערכות האינסטלציה המקומיות. אנחנו מכירים את המאפיינים הייחודיים של הצנרת באזור, את איכות המים, ואת האתגרים השכיחים.
                </p>
                <ul className="list-none space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span>צוות מוסמך עם הכשרה מתקדמת</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span>שימוש בטכנולוגיות חדישות לאיתור נזילות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span>מומחיות בתיקון מערכות מורכבות</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-700 mb-4">היתרונות שלנו</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-r border-gray-200 pr-4">
                    <h4 className="font-bold text-gray-800 mb-2">זמינות מלאה</h4>
                    <ul className="text-gray-600 space-y-2">
                      <li>• שירות 24/7</li>
                      <li>• הגעה תוך 30 דקות</li>
                      <li>• זמין בשבתות וחגים</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-2">שקיפות ואמינות</h4>
                    <ul className="text-gray-600 space-y-2">
                      <li>• הצעת מחיר מראש</li>
                      <li>• אחריות כתובה</li>
                      <li>• חשבונית מס</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-blue-700 mb-4">הסטנדרטים שלנו</h3>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h4 className="font-bold text-gray-800">איכות ללא פשרות</h4>
                    <p className="text-gray-600">שימוש בחומרים מהמותגים המובילים בעולם עם אחריות יצרן מורחבת</p>
                  </div>
                  <div className="border-b pb-4">
                    <h4 className="font-bold text-gray-800">מקצועיות מוכחת</h4>
                    <p className="text-gray-600">כל אנשי הצוות עברו הכשרות מתקדמות ובעלי תעודות הסמכה רשמיות</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">שירות אישי</h4>
                    <p className="text-gray-600">ליווי מקצועי לאורך כל הדרך, כולל המלצות לתחזוקה מונעת</p>
                  </div>
                </div>
              </div>
              <div className="bg-blue-600 text-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold mb-4">מה מקבלים לקוחותינו?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-yellow-300 text-xl">★</span>
                    <span>אחריות מורחבת על כל עבודה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-yellow-300 text-xl">★</span>
                    <span>בדיקה תקופתית חינם</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-yellow-300 text-xl">★</span>
                    <span>ייעוץ מקצועי ללא עלות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-yellow-300 text-xl">★</span>
                    <span>הנחת לקוח קבוע</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* מדריך לבחירת אינסטלטור - משופר */}
        <section id="guide" className="bg-white rounded-2xl p-8 shadow-lg mt-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">המדריך המקיף לבחירת אינסטלטור מקצועי בעתלית</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-blue-50 rounded-xl p-6 shadow-md mb-6">
                <h3 className="text-xl font-bold text-blue-700 mb-4">קריטריונים מקצועיים חיוניים</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "הסמכות ורישיונות",
                      items: [
                        "רישיון משרד העבודה בתוקף",
                        "תעודות הסמכה מקצועיות",
                        "אישורי ביטוח מקצועי",
                        "חבר בארגון האינסטלטורים"
                      ]
                    },
                    {
                      title: "ניסיון וותק",
                      items: [
                        "ניסיון מוכח באזור עתלית",
                        "היכרות עם מערכות מקומיות",
                        "תיק עבודות מתועד",
                        "המלצות מתושבי האזור"
                      ]
                    },
                    {
                      title: "ציוד וטכנולוגיה",
                      items: [
                        "ציוד מתקדם לאיתור נזילות",
                        "כלי עבודה מקצועיים",
                        "מצלמות צנרת חדישות",
                        "ציוד לפתיחת סתימות מתקדם"
                      ]
                    }
                  ].map((category, index) => (
                    <div key={index} className="border-b pb-4">
                      <h4 className="font-bold text-gray-800 mb-2">{category.title}</h4>
                      <ul className="text-gray-600 space-y-1">
                        {category.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-blue-500">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-yellow-50 rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-yellow-800 mb-4">שאלות חשובות לבירור</h3>
                <div className="space-y-4">
                  {[
                    {
                      question: "מה כולל המחיר?",
                      details: "וודאו שהמחיר כולל חומרים, עבודה ואחריות",
                      importance: "קריטי"
                    },
                    {
                      question: "מה משך האחריות?",
                      details: "בקשו אחריות כתובה עם תנאים ברורים",
                      importance: "חשוב מאוד"
                    },
                    {
                      question: "זמן הגעה משוער?",
                      details: "חשוב במיוחד במקרי חירום",
                      importance: "חשוב"
                    },
                    {
                      question: "האם יש ביטוח?",
                      details: "ביטוח צד ג׳ וביטוח מקצועי",
                      importance: "קריטי"
                    }
                  ].map((item, index) => (
                    <div key={index} className="border-b pb-4">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-gray-800">{item.question}</h4>
                        <span className={`text-sm px-2 py-1 rounded ${
                          item.importance === 'קריטי' ? 'bg-red-100 text-red-700' :
                          item.importance === 'חשוב מאוד' ? 'bg-orange-100 text-orange-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {item.importance}
                        </span>
                      </div>
                      <p className="text-gray-600">{item.details}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-green-50 rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-green-800 mb-4">סימני איכות לאינסטלטור מקצועי</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>מגיע לפגישת ייעוץ ראשונית</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>נותן הצעת מחיר מפורטת בכתב</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>מספק תעודות והמלצות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span>מציע פתרונות ארוכי טווח</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: שירותים מיוחדים */}
        <section id="services" className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שירותי אינסטלציה מקיפים בעתלית</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-4 shadow-md">
              <h3 className="text-xl font-semibold text-blue-700 mb-3">פתיחת סתימות מקצועית</h3>
              <p className="text-gray-600">
                שירות מקצועי לפתיחת סתימות בכיורים, אסלות, ביוב ומחסומים. 
                אנו משתמשים בציוד מתקדם כולל מצלמה טרמית ומכשור מקצועי.
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <h3 className="text-xl font-semibold text-blue-700 mb-3">איתור ותיקון נזילות</h3>
              <p className="text-gray-600">
                איתור מדויק של נזילות בצנרת, גגות ומערכות אינסטלציה. 
                שימוש בטכנולוגיה מתקדמת לאיתור נזילות נסתרות.
              </p>
            </div>
          </div>
        </section>

        {/* סקשן 3: אזורי שירות */}
        <section id="areas" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות - אינסטלטור בעתלית והסביבה</h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed">
              אנו מספקים שירותי אינסטלציה מקיפים בעתלית וביישובי הסביבה, כולל:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-blue-50 rounded-lg p-3">
                <span className="font-medium">עתלית</span>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <span className="font-medium">נווה ים</span>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <span className="font-medium">מעגן מיכאל</span>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <span className="font-medium">החותרים</span>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <span className="font-medium">ניר עציון</span>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <span className="font-medium">כפר סיטרין</span>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות */}
        <section id="advantages" className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg text-white">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-6 text-center">למה לבחור באשף האינסטלציה בעתלית?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">מקצועיות</h3>
              <p className="text-blue-100">
                צוות מוסמך עם ניסיון רב בטיפול בכל סוגי בעיות האינסטלציה
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">זמינות</h3>
              <p className="text-blue-100">
                שירות 24/7 עם הגעה מהירה תוך 30 דקות לכל מקום בעתלית
              </p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-3">אמינות</h3>
              <p className="text-blue-100">
                מחירים הוגנים, שקיפות מלאה ואחריות על כל עבודה
              </p>
            </div>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
        <section id="faq" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות נפוצות - אינסטלטור בעתלית</h2>
          <div className="space-y-4">
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">כמה עולה הזמנת אינסטלטור בעתלית?</h3>
              <p className="text-gray-600">
                המחיר משתנה בהתאם לסוג העבודה. אנו מציעים מחירים תחרותיים והוגנים, עם שקיפות מלאה לגבי העלויות מראש.
              </p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">האם אתם עובדים בשבת?</h3>
              <p className="text-gray-600">
                כן, אנחנו מספקים שירות 24/7 כולל שבתות וחגים למקרי חירום.
              </p>
            </div>
            <div className="border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">האם אתם נותנים אחריות על העבודה?</h3>
              <p className="text-gray-600">
                כן, אנו מעניקים אחריות מלאה על כל עבודה שאנו מבצעים.
              </p>
            </div>
          </div>
        </section>

        {/* סקשן 6: טיפים מקצועיים */}
        <section id="tips" className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים מקצועיים מהאינסטלטור שלך בעתלית</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-4 shadow-md">
              <h3 className="text-xl font-semibold text-blue-700 mb-3">מניעת סתימות</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>הימנעו מהשלכת שאריות מזון לכיור</li>
                <li>השתמשו במסנן בכיור המטבח</li>
                <li>הימנעו מהשלכת מגבונים לאסלה</li>
                <li>בצעו ניקוי תקופתי של המחסומים</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <h3 className="text-xl font-semibold text-blue-700 mb-3">חיסכון במים</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-600">
                <li>התקינו חסכמים בברזים</li>
                <li>תקנו נזילות מיד כשהן מתגלות</li>
                <li>בחרו במכשירי חשמל חסכוניים במים</li>
                <li>בדקו את מד המים באופן קבוע</li>
              </ul>
            </div>
          </div>
        </section>

        {/* סקשן 7: המלצות לקוחות */}
        <section id="testimonials" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מה הלקוחות שלנו בעתלית אומרים</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-center mb-3">
                <div className="text-yellow-400 flex">
                  {"★".repeat(5)}
                </div>
                <span className="mr-2 font-medium">דני כהן</span>
              </div>
              <p className="text-gray-600">
                "הגיעו תוך 20 דקות לפתוח סתימה קשה במטבח. עבודה מקצועית ומהירה. ממליץ בחום!"
              </p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <div className="flex items-center mb-3">
                <div className="text-yellow-400 flex">
                  {"★".repeat(5)}
                </div>
                <span className="mr-2 font-medium">מירי לוי</span>
              </div>
              <p className="text-gray-600">
                "שירות אדיב ומקצועי. טיפלו בנזילה מורכבת במהירות וביעילות. מחיר הוגן ושירות מעולה."
              </p>
            </div>
          </div>
        </section>

        {/* סקשן 8: צור קשר */}
        <section id="contact" className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg text-white">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-6 text-center">צור קשר - אינסטלטור בעתלית</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">פרטי התקשרות</h3>
              <div className="space-y-3">
                <p className="flex items-center gap-2">
                  <span>📞</span>
                  <a href="tel:+972524516082" className="hover:text-blue-200">052-4516082</a>
                </p>
                <p className="flex items-center gap-2">
                  <span>🕒</span>
                  <span>זמינות: 24/7 כולל שבתות וחגים</span>
                </p>
                <p className="flex items-center gap-2">
                  <span>📍</span>
                  <span>אזור שירות: עתלית והסביבה</span>
                </p>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4">שירותי חירום 24/7</h3>
              <p className="text-blue-100 mb-4">
                זקוקים לאינסטלטור דחוף בעתלית? אנחנו כאן בשבילכם 24/7.
                התקשרו עכשיו וקבלו שירות מקצועי תוך 30 דקות!
              </p>
              <a
                href="tel:+972524516082"
                className="inline-block bg-white text-blue-800 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו
              </a>
            </div>
          </div>
        </section>

        {/* מדריך חירום - משופר */}
        <section id="emergency" className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך חירום לבעיות אינסטלציה בעתלית - פעולות מיידיות</h2>
          <p className="text-gray-700 mb-6">כאינסטלטור מקצועי בעתלית, חשוב לי לספק לכם מידע חיוני שיעזור לכם להתמודד עם מצבי חירום עד להגעתנו. הפעולות הנכונות יכולות למנוע נזק משמעותי לרכוש שלכם.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-4 shadow-md">
              <h3 className="text-xl font-semibold text-red-700 mb-3">טיפול מיידי בהצפות ונזילות</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-600">
                <li className="mb-3">
                  <span className="font-bold">סגירת ברז המים הראשי:</span>
                  <p className="mt-1 pr-6">מיקום ברז המים הראשי בעתלית בדרך כלל נמצא בכניסה לבית או בגינה. חשוב להכיר את מיקומו מראש</p>
                </li>
                <li className="mb-3">
                  <span className="font-bold">ניתוק החשמל:</span>
                  <p className="mt-1 pr-6">נתקו את החשמל באזור המוצף דרך לוח החשמל הראשי למניעת סכנת התחשמלות</p>
                </li>
                <li className="mb-3">
                  <span className="font-bold">תיעוד הנזק:</span>
                  <p className="mt-1 pr-6">צלמו את כל הנזקים עבור חברת הביטוח וכהוכחה למצב לפני התיקון</p>
                </li>
                <li className="mb-3">
                  <span className="font-bold">פינוי רכוש:</span>
                  <p className="mt-1 pr-6">הרחיקו רהיטים, שטיחים וחפצים יקרי ערך מהאזור המוצף</p>
                </li>
                <li className="mb-3">
                  <span className="font-bold">אוורור:</span>
                  <p className="mt-1 pr-6">פתחו חלונות ודלתות לאוורור מקסימלי ומניעת עובש</p>
                </li>
              </ol>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <h3 className="text-xl font-semibold text-red-700 mb-3">התמודדות עם סתימות חמורות</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠️</span>
                  <div>
                    <span className="font-bold">שימוש בפומפה:</span>
                    <p className="mt-1">השתמשו בפומפה ידנית איכותית עם תנועות איטיות ויציבות. הימנעו מהפעלת כוח מוגזם</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠️</span>
                  <div>
                    <span className="font-bold">הימנעות מכימיקלים:</span>
                    <p className="mt-1">אל תשתמשו בחומרים כימיים חריפים שעלולים לפגוע בצנרת ולהחמיר את המצב</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠️</span>
                  <div>
                    <span className="font-bold">ניקוי מכני:</span>
                    <p className="mt-1">נסו להסיר חסימות נראות לעין בעזרת כלים ידניים בסיסיים</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">⚠️</span>
                  <div>
                    <span className="font-bold">מניעת שימוש:</span>
                    <p className="mt-1">הימנעו משימוש בנקודות המים הסתומות עד להגעת האינסטלטור</p>
                  </div>
                </li>
              </ul>
              <div className="mt-6 p-4 bg-red-50 rounded-lg">
                <h4 className="font-bold text-red-800 mb-2">חשוב לדעת!</h4>
                <p className="text-sm text-gray-700">
                  במקרה של סתימה חמורה או הצפה משמעותית בעתלית, אל תהססו להתקשר אלינו 24/7. נגיע תוך 30 דקות עם הציוד המקצועי הנדרש לפתרון הבעיה.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* השוואת מחירים - משופר */}
      <MidPageCTA
        title='צריכים אינסטלטור בעתלית?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="pricing" className="bg-white rounded-2xl p-6 shadow-lg">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מחירון שירותי אינסטלציה בעתלית - שקיפות מלאה</h2>
          <p className="text-gray-700 mb-6">
            כאינסטלטור מוביל בעתלית, חשוב לנו לספק שקיפות מלאה במחירים. הטבלה הבאה מציגה השוואת מחירים מפורטת, כולל את כל מרכיבי השירות.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead className="bg-blue-50">
                <tr>
                  <th className="p-4 border-b">סוג השירות</th>
                  <th className="p-4 border-b">מחיר ממוצע בשוק</th>
                  <th className="p-4 border-b">המחיר שלנו</th>
                  <th className="p-4 border-b">מה כולל השירות</th>
                  <th className="p-4 border-b">זמן ממוצע לביצוע</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-b">פתיחת סתימה בסיסית</td>
                  <td className="p-4 border-b">250-350 ₪</td>
                  <td className="p-4 border-b">200 ₪</td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside text-sm">
                      <li>שימוש בקפיץ מקצועי</li>
                      <li>ניקוי יסודי של האזור</li>
                      <li>בדיקת תקינות לאחר הטיפול</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">30-45 דקות</td>
                </tr>
                <tr>
                  <td className="p-4 border-b">איתור נזילה מתקדם</td>
                  <td className="p-4 border-b">400-600 ₪</td>
                  <td className="p-4 border-b">350 ₪</td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside text-sm">
                      <li>שימוש במצלמה טרמית</li>
                      <li>סריקה מקיפה של האזור</li>
                      <li>דוח מפורט + המלצות</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">60-90 דקות</td>
                </tr>
                <tr>
                  <td className="p-4 border-b">החלפת ברז</td>
                  <td className="p-4 border-b">200-300 ₪</td>
                  <td className="p-4 border-b">180 ₪</td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside text-sm">
                      <li>ברז סטנדרטי איכותי</li>
                      <li>התקנה מקצועית</li>
                      <li>בדיקת לחץ מים</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">30-45 דקות</td>
                </tr>
                <tr>
                  <td className="p-4 border-b">טיפול בנזילה מורכבת</td>
                  <td className="p-4 border-b">500-800 ₪</td>
                  <td className="p-4 border-b">450 ₪</td>
                  <td className="p-4 border-b">
                    <ul className="list-disc list-inside text-sm">
                      <li>איתור מדויק של הנזילה</li>
                      <li>תיקון מקצועי</li>
                      <li>בדיקת תקינות מקיפה</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">90-120 דקות</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-bold text-blue-800 mb-2">יתרונות המחירים שלנו:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>מחירים תחרותיים וללא הפתעות</li>
                <li>אחריות מלאה על כל עבודה</li>
                <li>שימוש בחומרים איכותיים בלבד</li>
                <li>צוות מקצועי ומנוסה</li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-bold text-green-800 mb-2">מבצעים מיוחדים:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>10% הנחה ללקוחות חוזרים</li>
                <li>15% הנחה לגמלאים ותושבי עתלית</li>
                <li>בדיקת מערכת חינם עם כל תיקון</li>
                <li>אחריות כפולה בהזמנת חבילת שירות</li>
              </ul>
            </div>
          </div>
        </section>

        {/* מדריך בטיחות - משופר */}
        <section id="safety" className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-yellow-800 mb-6">המדריך המקיף לבטיחות מערכת האינסטלציה בעתלית</h2>
          <p className="text-gray-700 mb-6">
            כאינסטלטור מקצועי בעתלית, אני מעניק דגש מיוחד לבטיחות מערכת האינסטלציה בביתכם. המדריך הבא יעזור לכם לשמור על מערכת בטוחה ותקינה.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-semibold text-yellow-700 mb-4">הנחיות בטיחות חיוניות</h3>
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <h4 className="font-bold text-gray-800 mb-2">בדיקות תקופתיות:</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>סריקה חודשית לאיתור נזילות</li>
                    <li>בדיקת לחץ מים כל 3 חודשים</li>
                    <li>ניקוי מסננים ומחסומים אחת לחודש</li>
                    <li>בדיקת תקינות ברזים ואטמים</li>
                  </ul>
                </div>
                <div className="border-b pb-4">
                  <h4 className="font-bold text-gray-800 mb-2">תחזוקה מונעת:</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>ניקוי קבוע של מסנני ברזים</li>
                    <li>טיפול מונע בבוילר פעמיים בשנה</li>
                    <li>החלפת אטמים בלויים</li>
                    <li>בדיקת איכות המים</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 mb-2">שימוש נכון:</h4>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>הימנעות משימוש בחומרים מאכלים</li>
                    <li>שמירה על ניקיון מחסומים</li>
                    <li>הקפדה על שימוש נכון באסלות</li>
                    <li>מניעת עומס יתר על הצנרת</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-yellow-700 mb-4">סימני אזהרה למערכת אינסטלציה</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "רעשים חריגים",
                      description: "נקישות, שריקות או רעשי זרימה חזקים מהרגיל",
                      severity: "בינונית",
                      action: "בדיקה מקצועית מומלצת"
                    },
                    {
                      title: "שינויים בלחץ המים",
                      description: "ירידה או עלייה פתאומית בלחץ המים",
                      severity: "גבוהה",
                      action: "בדיקה מיידית נדרשת"
                    },
                    {
                      title: "כתמי רטיבות",
                      description: "סימני רטיבות על קירות, תקרות או רצפות",
                      severity: "גבוהה מאוד",
                      action: "קריאה דחופה לאינסטלטור"
                    },
                    {
                      title: "ריחות חריגים",
                      description: "ריחות ביוב או עובש מהניקוז",
                      severity: "גבוהה",
                      action: "טיפול מקצועי נדרש"
                    }
                  ].map((item, index) => (
                    <div key={index} className="border-b pb-4">
                      <h4 className="font-bold text-gray-800 flex items-center gap-2">
                        <span className="text-yellow-500">⚠️</span>
                        {item.title}
                      </h4>
                      <p className="text-gray-600 mt-1">{item.description}</p>
                      <div className="mt-2 flex justify-between text-sm">
                        <span className="text-red-600">רמת דחיפות: {item.severity}</span>
                        <span className="text-blue-600">{item.action}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-yellow-800 mb-3">טיפים לחיסכון ובטיחות</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>התקנת חסכמים בכל הברזים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>שימוש במכלי הדחה דו-כמותיים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>התקנת מערכות לאיתור נזילות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>בדיקת חשבון המים באופן קבוע</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* אזור ירוק - משופר */}
        <section id="green" className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-6 shadow-lg">
          <h2 className="text-2xl font-bold text-green-800 mb-6">פתרונות אינסטלציה ירוקים וחסכוניים בעתלית</h2>
          <p className="text-gray-700 mb-6">
            כאינסטלטור מוביל בעתלית, אנו מחויבים לקידום פתרונות ידידותיים לסביבה. הטכנולוגיות החדשניות שאנו מציעים מאפשרות חיסכון משמעותי במים ובאנרגיה.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-green-700 mb-4">טכנולוגיות חסכוניות מתקדמות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "ברזים חכמים",
                      description: "חיישני תנועה וטיימרים לחיסכון של עד 70% בצריכת המים",
                      savings: "50-70%",
                      price: "החל מ-300 ₪"
                    },
                    {
                      title: "מערכות מחזור מים אפורים",
                      description: "שימוש חוזר במי כביסה ומקלחת להשקיה וניקיון",
                      savings: "30-40%",
                      price: "החל מ-5000 ₪"
                    },
                    {
                      title: "מכלי הדחה דו-כמותיים",
                      description: "חיסכון משמעותי במים בשירותים",
                      savings: "40-60%",
                      price: "החל מ-400 ₪"
                    },
                    {
                      title: "מערכות השקיה חכמות",
                      description: "בקרת השקיה מבוססת לחות וטמפרטורה",
                      savings: "40-50%",
                      price: "החל מ-1500 ₪"
                    }
                  ].map((item, index) => (
                    <div key={index} className="border-b pb-4">
                      <h4 className="font-bold text-gray-800 flex items-center gap-2">
                        <span className="text-green-500">🌱</span>
                        {item.title}
                      </h4>
                      <p className="text-gray-600 mt-1">{item.description}</p>
                      <div className="mt-2 flex justify-between text-sm">
                        <span className="text-green-600">חיסכון: {item.savings}</span>
                        <span className="text-blue-600">{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-green-700 mb-4">יתרונות האינסטלציה הירוקה</h3>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h4 className="font-bold text-gray-800">חיסכון כלכלי</h4>
                    <p className="text-gray-600 mt-1">
                      הפחתה משמעותית בחשבונות המים והחשמל, עם החזר השקעה תוך 12-24 חודשים בממוצע.
                    </p>
                  </div>
                  <div className="border-b pb-4">
                    <h4 className="font-bold text-gray-800">תרומה לסביבה</h4>
                    <p className="text-gray-600 mt-1">
                      הפחתת טביעת הרגל האקולוגית ושימור משאבי המים היקרים של ישראל.
                    </p>
                  </div>
                  <div className="border-b pb-4">
                    <h4 className="font-bold text-gray-800">שיפור איכות החיים</h4>
                    <p className="text-gray-600 mt-1">
                      מים נקיים יותר, מערכת יעילה יותר ותחזוקה פחותה לאורך זמן.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">עמידה בתקנים</h4>
                    <p className="text-gray-600 mt-1">
                      התאמה לתקנים הירוקים המחמירים ביותר ולדרישות המשרד להגנת הסביבה.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-green-50 rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-semibold text-green-800 mb-3">מבצע מיוחד!</h3>
                <p className="text-gray-700 mb-4">
                  בחודש הקרוב: 20% הנחה על התקנת מערכות חסכוניות במים לתושבי עתלית!
                </p>
                <a
                  href="tel:+972524516082"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
                >
                  התקשרו עכשיו לייעוץ חינם
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לעתלית</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/tirat-carmel" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בטירת הכרמל</span>
            </Link>
            <Link href="/plumbing/areas/haifa" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בחיפה</span>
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
            <Link href="/plumbing/areas/nesher" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בנשר</span>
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
            <Link href="/blog/plumbing/fix-leaking-faucet" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">תיקון ברז דולף: מדריך מקיף לאיתור וטיפול בנזילות</h3>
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
