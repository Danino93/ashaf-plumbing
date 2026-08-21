"use client";

import PlumberLayout from "@/app/components/plumberlayout";
import Link from 'next/link';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function TivonPlumberPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "plumber-tivon",
    name: "אשף האינסטלציה - אינסטלטור בטבעון",
    description: "שירותי אינסטלציה מקצועיים בטבעון והסביבה. מומחים בפתיחת סתימות, תיקון נזילות, והחלפת צנרת. זמינות 24/7 ומחירים הוגנים.",
    priceRange: "₪₪-₪₪₪",
    images: [
      {
        url: "/images/plumber-tivon-hero.jpg",
        width: 1200,
        height: 800,
        alt: "אינסטלטור מקצועי בטבעון בעבודה"
      }
    ],
    features: [
      "שירות מקצועי 24/7",
      "הגעה תוך 30 דקות",
      "צוות מוסמך ומנוסה",
      "מחירים הוגנים"
    ],
    benefits: [
      "שירות מקצועי ואמין",
      "אחריות על כל עבודה",
      "צוות מיומן ומנוסה",
      "ציוד מתקדם"
    ]
  };

  // City Info
  const cityInfo: CityInfo = {
    id: "tivon",
    name: "טבעון",
    nameInEnglish: "Tivon",
    region: "חיפה",
    description: "קריית טבעון היא מועצה מקומית במחוז חיפה, ישראל. ממוקמת בלב הגליל התחתון.",
    coordinates: {
      latitude: 32.7227,
      longitude: 35.1308
    }
  };

  // נתוני SEO
  const seoData = {
    title: "אינסטלטור בטבעון | פתרון מהיר לכל בעיית אינסטלציה",
    description: "ברז שבור? סתימה בטבעון? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      "אינסטלטור בטבעון",
      "שירותי אינסטלציה בטבעון",
      "אינסטלטור מומחה בטבעון",
      "תיקון נזילות בטבעון",
      "פתיחת סתימות בטבעון",
      "החלפת צנרת בטבעון"
    ],
    openGraph: {
      title: "אינסטלטור בטבעון | פתרון מהיר לכל בעיית אינסטלציה",
      description: "ברז שבור? סתימה בטבעון? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      image: "/images/plumber-tivon-hero.jpg",
      url: "https://ashaf-d.com/plumbing/areas/tivon"
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/tivon",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // נתוני Hero Section
  const heroData = {
    title: "אינסטלטור מקצועי בטבעון",
    subtitle: "שירות 24/7 עם הגעה תוך 30 דקות",
    description: "שירות אינסטלציה מקצועי בטבעון — קריית טבעון, נופים ועין השופט. מומחים בבתים פרטיים עם גינות, מערכות השקייה ובעיות צנרת חיצונית. הגעה תוך 30 דקות.",
    mainImage: {
      src: "/images/plumber-tivon-hero.jpg",
      alt: "אינסטלטור מקצועי בטבעון בעבודה"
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
        label: "אזורי שירות",
        href: "/plumbing/areas"
      },
      {
        label: "אינסטלטור בטבעון",
        href: "/plumbing/areas/tivon"
      }
    ]
  };

  // נתוני Expert Section
  const expertData = {
    title: "למה לבחור באשף האינסטלציה בטבעון?",
    subtitle: "המומחים שלנו כאן בשבילכם",
    description: "אנחנו מספקים שירותי אינסטלציה מקצועיים בטבעון והסביבה כבר למעלה מ-15 שנה. הצוות שלנו מוסמך, מנוסה ומצויד בכלים המתקדמים ביותר.",
    image: {
      src: "/images/plumber-tivon-expert.jpg",
      alt: "צוות אשף האינסטלציה בטבעון"
    },
    features: [
      "מקצועיות וניסיון",
      "זמינות 24/7",
      "מחירים הוגנים",
      "אחריות מלאה"
    ],
    benefits: [
      "שירות מקצועי ואמין",
      "הגעה מהירה תוך 30 דקות",
      "אחריות על כל עבודה",
      "מענה 24/7 כולל שבתות"
    ]
  };

  // נתוני Navigation
  const navigationData = [
    
    {
      id: "guide",
      label: "מדריך בחירת אינסטלטור",
      href: "#guide"
    },
    {
      id: "sustainability",
      label: "חיסכון וקיימות",
      href: "#sustainability"
    },
    {
      id: "standards",
      label: "תקנים ואישורים",
      href: "#standards"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "services",
      label: "שירותים נפוצים",
      href: "#services"
    },
    {
      id: "faq",
      label: "שאלות ותשובות",
      href: "#faq"
    },
    {
      id: "news",
      label: "חדשות ועדכונים",
      href: "#news"
    },
    {
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    },
    {
      id: "pricing",
      label: "מחירון",
      href: "#pricing"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // נתוני Main Title
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בטבעון",
    subtitle: "פתרונות אינסטלציה מתקדמים",
    description: "אנחנו באשף האינסטלציה מספקים שירותי אינסטלציה מקיפים בטבעון והסביבה. הצוות המקצועי שלנו מומחה בפתיחת סתימות, תיקון נזילות, החלפת צנרת ועוד. אנחנו מחויבים לאיכות, מקצועיות ושירות מעולה."
  };

  const reviews = [
      {
        "name": "אמיר ד.",
        "location": "קרית טבעון",
        "rating": 5,
        "text": "שירות אינסטלציה מצוין! תיקנו ברז ראשי שדלף בשעת חירום. מהירים ומקצועיים."
      },
      {
        "name": "שירה ב.",
        "location": "אבטין, טבעון",
        "rating": 5,
        "text": "פתרו בעיית ביוב שהטרידה אותנו. הגיעו עם ציוד מיוחד ופתרו בצורה מקצועית. תודה רבה!"
      },
      {
        "name": "יאיר מ.",
        "location": "נוף יגאל, טבעון",
        "rating": 5,
        "text": "תיקון נזילה בקיר בלי נזק גדול לטיח. מצאו את הבעיה בדיוק. שירות מקצועי ומחיר הוגן."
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
      {/* תוכן מותאם לטבעון */}
      <div className="space-y-8 md:space-y-12">
        {/* אודות */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 text-center">אינסטלטור מקצועי בטבעון - המומחים שלכם לאינסטלציה</h2>
          <div className="prose prose-lg max-w-none">
            <div className="mb-8">
              <p className="text-lg leading-relaxed mb-4">
                אשף האינסטלציה הוא השם שהפך לסמל של מקצועיות, אמינות ושירות מעולה בתחום האינסטלציה בטבעון והסביבה. 
                כחברה מובילה עם למעלה מ-15 שנות ניסיון, אנחנו גאים להיות הבחירה הראשונה של תושבי טבעון לכל צרכי האינסטלציה שלהם.
              </p>
              <p className="text-lg leading-relaxed mb-4">
                הצוות שלנו, המורכב מאינסטלטורים מוסמכים ומנוסים, עבר הכשרות מתקדמות ומצויד בטכנולוגיה החדישה ביותר בתחום. 
                אנחנו מתמחים במתן פתרונות מקיפים ומקצועיים, תוך הקפדה על סטנדרטים גבוהים של איכות ושירות.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">השירותים המקצועיים שלנו</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold">פתיחת סתימות מקצועית</span>
                      <p className="text-gray-600 text-sm">שימוש בציוד מתקדם לפתיחת סתימות בכיורים, אסלות וביוב</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold">איתור ותיקון נזילות</span>
                      <p className="text-gray-600 text-sm">מערכות מתקדמות לאיתור נזילות סמויות ותיקון מקצועי</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <span className="font-semibold">החלפת צנרת מקצועית</span>
                      <p className="text-gray-600 text-sm">שימוש בחומרים איכותיים העומדים בתקן הישראלי</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-semibold">זמינות מיידית 24/7</span>
                      <p className="text-gray-600 text-sm">הגעה תוך 30 דקות לכל נקודה בטבעון והסביבה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <div>
                      <span className="font-semibold">אחריות מלאה</span>
                      <p className="text-gray-600 text-sm">אחריות כתובה על כל עבודה שאנחנו מבצעים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-blue-600 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-semibold">מחירים הוגנים</span>
                      <p className="text-gray-600 text-sm">תעריפים שקופים ותחרותיים ללא הפתעות</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-blue-900 mb-4">הציוד המתקדם שלנו</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  {
                    title: "מצלמות ביוב",
                    description: "לאיתור מדויק של בעיות בצנרת"
                  },
                  {
                    title: "ציוד תרמי",
                    description: "לגילוי נזילות סמויות"
                  },
                  {
                    title: "מכשור מתקדם",
                    description: "לפתיחת סתימות קשות"
                  }
                ].map((item, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* יתרונות */}
        <section id="advantages" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "זמינות 24/7",
              description: "צוות האינסטלטורים שלנו זמין 24 שעות ביממה, 7 ימים בשבוע, כולל שבתות וחגים",
              icon: "⏰"
            },
            {
              title: "הגעה מהירה",
              description: "אנחנו מתחייבים להגיע תוך 30 דקות לכל קריאה דחופה בטבעון והסביבה",
              icon: "🚗"
            },
            {
              title: "מחירים הוגנים",
              description: "מחירים תחרותיים ושקופים, ללא הפתעות או תוספות מיותרות",
              icon: "💰"
            },
            {
              title: "צוות מקצועי",
              description: "אינסטלטורים מוסמכים עם ניסיון רב בכל סוגי עבודות האינסטלציה",
              icon: "👨‍🔧"
            },
            {
              title: "ציוד מתקדם",
              description: "שימוש בטכנולוגיה מתקדמת וכלים חדישים לאבחון ותיקון בעיות",
              icon: "🔧"
            },
            {
              title: "אחריות מלאה",
              description: "אחריות על כל העבודות שלנו, עם מחויבות לשביעות רצון מלאה של הלקוח",
              icon: "✅"
            }
          ].map((advantage, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{advantage.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{advantage.title}</h3>
              <p className="text-gray-600">{advantage.description}</p>
            </div>
          ))}
        </section>

        {/* מדריך לבחירת אינסטלטור */}
        <section id="guide" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איך לבחור אינסטלטור מקצועי?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-blue-900 mb-4">קריטריונים חשובים לבדיקה</h3>
                <ul className="space-y-3">
                  {[
                    "רישיון והסמכות מקצועיות בתוקף",
                    "ותק וניסיון בתחום",
                    "המלצות ודירוגים מלקוחות קודמים",
                    "זמינות ומהירות תגובה",
                    "שקיפות במחירים",
                    "אחריות על העבודה"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-red-900 mb-4">סימני אזהרה</h3>
                <ul className="space-y-3">
                  {[
                    "מחירים נמוכים באופן חשוד",
                    "חוסר שקיפות במחירים",
                    "אי מתן אחריות בכתב",
                    "היעדר המלצות או ביקורות",
                    "אי הגעה בזמן שנקבע",
                    "שימוש בחומרים לא תקניים"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* חיסכון וקיימות */}
        <section id="sustainability" className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">חיסכון במים וקיימות סביבתית</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">💧</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">חיסכון במים</h3>
              <ul className="space-y-2">
                {[
                  "התקנת חסכמים בכל הברזים",
                  "שימוש במכלי הדחה דו-כמותיים",
                  "תיקון נזילות באופן מיידי",
                  "מערכות השקיה חכמות"
                ].map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">מיחזור מים</h3>
              <ul className="space-y-2">
                {[
                  "שימוש במים אפורים להשקיה",
                  "מערכות טיהור מים ביתיות",
                  "איסוף מי גשמים",
                  "שימוש חוזר במי מזגנים"
                ].map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">טכנולוגיות ירוקות</h3>
              <ul className="space-y-2">
                {[
                  "דודי שמש יעילים אנרגטית",
                  "מערכות חימום מים חכמות",
                  "צנרת ידידותית לסביבה",
                  "פתרונות לטיפול אקולוגי בשפכים"
                ].map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* תו תקן ואישורים */}
        <section id="standards" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">תקנים, אישורים והסמכות</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-4">תעודות והסמכות</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      title: "רישיון משרד העבודה",
                      icon: "📜",
                      description: "הסמכה רשמית לעבודות אינסטלציה"
                    },
                    {
                      title: "תו תקן ישראלי",
                      icon: "✅",
                      description: "עמידה בתקנים הישראליים"
                    },
                    {
                      title: "אישור בטיחות",
                      icon: "🛡️",
                      description: "עמידה בתקני בטיחות"
                    },
                    {
                      title: "הסמכת מקצועית",
                      icon: "🎓",
                      description: "הכשרה מקצועית מתקדמת"
                    }
                  ].map((cert, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="text-3xl mb-2">{cert.icon}</div>
                      <h4 className="font-bold text-gray-900 mb-1">{cert.title}</h4>
                      <p className="text-sm text-gray-600">{cert.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-blue-900 mb-4">התחייבות לאיכות</h3>
                <ul className="space-y-3">
                  {[
                    "שימוש בחומרים העומדים בתקן הישראלי",
                    "ביצוע העבודה לפי תקנות משרד הבריאות",
                    "עמידה בתקני בטיחות מחמירים",
                    "אחריות מלאה על כל עבודה",
                    "ביטוח מקצועי מקיף"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* אזורי שירות */}
        <section id="areas" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות בטבעון והסביבה</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "קרית טבעון",
              "אלוני אבא",
              "אלונים",
              "בית זייד",
              "רמת ישי",
              "קרית עמל",
              "טבעון הוותיקה",
              "קרית חרושת"
            ].map((area, index) => (
              <div key={index} className="bg-white rounded-lg p-4 text-center shadow hover:shadow-md transition-shadow">
                <span className="text-gray-800">{area}</span>
              </div>
            ))}
          </div>
        </section>

        {/* שירותים נפוצים */}
        <section id="services" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שירותי אינסטלציה נפוצים בטבעון</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "פתיחת סתימות",
                description: "שירות מקצועי לפתיחת סתימות בכיורים, אסלות, מקלחות וביוב",
                price: "החל מ-250 ₪",
                features: [
                  "שימוש בקפיץ מקצועי",
                  "מכשור אלקטרוני מתקדם",
                  "פתרון מהיר ויעיל",
                  "אחריות על העבודה"
                ]
              },
              {
                title: "איתור ותיקון נזילות",
                description: "איתור מדויק של נזילות נסתרות ותיקון מקצועי",
                price: "החל מ-300 ₪",
                features: [
                  "מכשור טרמי לאיתור נזילות",
                  "תיקון ללא הרס מיותר",
                  "פתרון שורש הבעיה",
                  "מניעת נזקי רטיבות"
                ]
              }
            ].map((service, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-lg font-bold text-blue-600 mb-4">{service.price}</div>
                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* מידע מקצועי */}
        <section id="tips" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים מקצועיים לתחזוקת מערכת האינסטלציה</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "מניעת סתימות",
                tips: [
                  "הימנעו מהשלכת שאריות מזון לכיור",
                  "התקינו מסנן בכיור המטבח",
                  "הרתיחו מים רותחים פעם בשבוע",
                  "נקו שיער ממסנני המקלחת"
                ]
              },
              {
                title: "חיסכון במים",
                tips: [
                  "תקנו נזילות מיד כשמתגלות",
                  "התקינו חסכמים בברזים",
                  "בחרו מכשירי חשמל חסכוניים במים",
                  "השקו את הגינה בשעות הערב"
                ]
              }
            ].map((section, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.tips.map((tip, tIndex) => (
                    <li key={tIndex} className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* שאלות ותשובות נפוצות */}
      <MidPageCTA
        title='צריכים אינסטלטור בטבעון?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">שאלות ותשובות נפוצות - אינסטלציה בטבעון</h2>
          <div className="grid gap-6">
            {[
              {
                question: "כמה זמן לוקח להגיע לטבעון במקרה חירום?",
                answer: "אנחנו מתחייבים להגיע תוך 30 דקות לכל קריאת חירום בטבעון והסביבה. הצוות שלנו ממוקם באזור ומכיר היטב את כל השכונות."
              },
              {
                question: "האם אתם נותנים שירות גם בסופי שבוע וחגים?",
                answer: "כן, אנחנו זמינים 24/7, כולל שבתות, חגים וסופי שבוע. אנחנו מבינים שבעיות אינסטלציה לא מחכות ליום עבודה רגיל."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "בהחלט! אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים. משך האחריות משתנה בהתאם לסוג העבודה, ואנחנו מפרטים זאת בכתב."
              },
              {
                question: "מה המחיר לפתיחת סתימה בטבעון?",
                answer: "המחיר מתחיל מ-250 ₪, אך יכול להשתנות בהתאם למורכבות הבעיה. אנחנו תמיד נותנים הערכת מחיר מדויקת לפני תחילת העבודה."
              },
              {
                question: "האם אתם מטפלים גם בבעיות ביוב מורכבות?",
                answer: "כן, יש לנו את הציוד והניסיון לטפל בכל סוגי בעיות הביוב, כולל שימוש במצלמות ביוב, ציוד לפתיחת סתימות קשות ועוד."
              },
              {
                question: "האם אתם עובדים עם חברות ביטוח?",
                answer: "כן, אנחנו עובדים עם כל חברות הביטוח המובילות ויכולים לסייע בתהליך מול הביטוח, כולל הגשת דוחות ותיעוד מפורט."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-500 text-white p-3 rounded-full flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* חדשות ועדכונים */}
        <section id="news" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">חדשות ועדכונים בתחום האינסטלציה</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "טכנולוגיה חדשה לאיתור נזילות",
                date: "15.03.2024",
                category: "חדשנות",
                content: "השקנו מערכת חדשה לאיתור נזילות בצנרת מוסתרת באמצעות טכנולוגיית אינפרא-אדום מתקדמת, המאפשרת איתור מדויק ללא הרס.",
                icon: "🔍"
              },
              {
                title: "מבצע מיוחד לתושבי טבעון",
                date: "01.03.2024",
                category: "מבצעים",
                content: "לרגל האביב, אנחנו מציעים 20% הנחה על בדיקת מערכת האינסטלציה הביתית לתושבי טבעון והסביבה.",
                icon: "💰"
              },
              {
                title: "שיטות חדשות לשטיפת צנרת",
                date: "20.02.2024",
                category: "טכנולוגיה",
                content: "הטמענו שיטה חדשנית לשטיפת צנרת בלחץ גבוה, המאפשרת ניקוי יסודי יותר ומניעת סתימות עתידיות.",
                icon: "🚰"
              },
              {
                title: "הרחבת שירות בטבעון",
                date: "10.02.2024",
                category: "שירות",
                content: "הוספנו צוות נוסף באזור טבעון כדי לשפר עוד יותר את זמני התגובה שלנו לקריאות חירום.",
                icon: "⚡"
              }
            ].map((news, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{news.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <span>{news.date}</span>
                      <span>•</span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{news.category}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{news.title}</h3>
                    <p className="text-gray-600">{news.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition-colors inline-flex items-center gap-2">
              <span>לכל החדשות והעדכונים</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </section>
      </div>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לטבעון</h2>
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
            <Link href="/plumbing/areas/haifa" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בחיפה</span>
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
            <Link href="/blog/plumbing/low-water-pressure" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">זרם חלש בברז או במקלחת? למה יש בעיות בלחץ המים בבית ואיך לפתור</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
