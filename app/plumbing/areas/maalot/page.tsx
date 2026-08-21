"use client";

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function MaalotPlumberPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "maalot-plumbing",
    name: "אשף האינסטלציה - שירותי אינסטלציה במעלות תרשיחא",
    description: "שירותי אינסטלציה מקצועיים במעלות תרשיחא. מתמחים בפתיחת סתימות, איתור נזילות, תיקוני צנרת ושירותי ביוב. זמינות 24/7 ומחירים הוגנים.",
    priceRange: "₪₪",
    images: [{
      url: "/images/plumber-maalot.jpg",
      width: 800,
      height: 600,
      alt: "שירותי אינסטלציה במעלות תרשיחא"
    }],
    features: [
      "פתיחת סתימות מקצועית",
      "איתור נזילות מתקדם",
      "תיקוני צנרת",
      "שירותי ביוב"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "אחריות מלאה"
    ]
  };

  // City Info
  const cityInfo: CityInfo = {
    id: "maalot",
    name: "מעלות תרשיחא",
    nameInEnglish: "Maalot-Tarshiha",
    region: "צפון",
    description: "מעלות תרשיחא היא עיר בצפון ישראל המשלבת אוכלוסייה יהודית וערבית. העיר מציעה איכות חיים גבוהה ושירותים מקצועיים לתושביה.",
    coordinates: {
      latitude: 33.0167,
      longitude: 35.2833
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור במעלות תרשיחא | שירות מקצועי 24/7",
    description: "בעיית אינסטלציה במעלות? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      "אינסטלטור במעלות",
      "אינסטלטור במעלות תרשיחא",
      "שירותי אינסטלציה במעלות",
      "פתיחת סתימות במעלות",
      "איתור נזילות במעלות",
      "תיקון צנרת במעלות"
    ],
    openGraph: {
      title: "אינסטלטור במעלות תרשיחא | שירות מקצועי 24/7",
      description: "בעיית אינסטלציה במעלות? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      url: "https://ashaf-d.com/plumbing/areas/maalot",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [{
        url: "/images/plumber-maalot.jpg",
        width: 800,
        height: 600,
        alt: "שירותי אינסטלציה במעלות תרשיחא"
      }]
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/maalot",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי במעלות תרשיחא",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "שירות אינסטלציה מקצועי במעלות ובתרשיחא — מרכז העיר, שכונות מזרח ומערב. מומחים בבתים פרטיים ובניינים, פתיחת סתימות, תיקון נזילות, החלפת צנרת. הגעה מהירה מחיפה ומהצפון.",
    mainImage: {
      src: "/images/plumber-maalot-hero.jpg",
      alt: "אינסטלטור מקצועי במעלות תרשיחא"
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
        label: "אינסטלטור במעלות",
        href: "/plumbing/areas/maalot"
      }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "למה לבחור באשף האינסטלציה במעלות?",
    subtitle: "המומחים שלנו לשירותכם",
    description: "צוות האינסטלטורים המקצועי שלנו במעלות תרשיחא עומד לרשותכם 24/7 עם ניסיון של שנים בפתרון כל בעיות האינסטלציה.",
    image: {
      src: "/images/plumber-maalot-expert.jpg",
      alt: "צוות האינסטלטורים שלנו במעלות"
    },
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

  // Navigation Data
  const navigationData = [

    {
      id: "maintenance",
      label: "תחזוקה מונעת",
      href: "#maintenance"
    },
    {
      id: "green",
      label: "אינסטלציה ירוקה",
      href: "#green"
    },
    {
      id: "guide",
      label: "בחירת אינסטלטור",
      href: "#guide"
    },
    {
      id: "advantages",
      label: "היתרונות שלנו",
      href: "#advantages"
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
      id: "tips",
      label: "טיפים לחיסכון",
      href: "#tips"
    },
    {
      id: "tech",
      label: "טכנולוגיות",
      href: "#tech"
    },
    {
      id: "safety",
      label: "בטיחות",
      href: "#safety"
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
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים במעלות תרשיחא",
    subtitle: "מענה מהיר ומקצועי 24/7",
    description: "אנחנו באשף האינסטלציה מספקים שירותי אינסטלציה מקצועיים בכל מעלות תרשיחא והסביבה. הצוות שלנו מומחה בפתיחת סתימות, איתור נזילות, תיקוני צנרת ועוד. אנחנו מתחייבים למחירים הוגנים, שירות מקצועי ואחריות מלאה על כל עבודה."
  };

  const reviews = [
      {
        "name": "כרמית ל.",
        "location": "מעלות-תרשיחא",
        "rating": 5,
        "text": "שירות מעולה לתיקון ברז ראשי. הגיעו מהר גם אל הפריפריה. מקצועיים ומחיר הוגן מאוד."
      },
      {
        "name": "ישראל ד.",
        "location": "מרכז מעלות",
        "rating": 5,
        "text": "פתחו סתימה שסבלנו ממנה חודשים. ציוד מתקדם, עבודה יעילה ומחיר שהפתיע לטובה."
      },
      {
        "name": "יפה ש.",
        "location": "שכונת הדקל, מעלות",
        "rating": 5,
        "text": "תיקון נזילה מתחת לכיור בלי לשבור את הרצפה. מצאו בדיוק ותיקנו. שירות 10/10!"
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
      {/* תוכן מותאם למעלות */}
      <div className="space-y-12">
        {/* סקשן 1: אודות השירות */}
        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אודות השירות שלנו</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed">
                    אשף האינסטלציה הוא השם המוביל בתחום שירותי האינסטלציה במעלות תרשיחא והסביבה. עם ניסיון של למעלה מ-15 שנה, אנחנו מתמחים במתן פתרונות מקצועיים ומקיפים לכל בעיות האינסטלציה.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, בעלי הסמכות מקצועיות מהמובילות בתחום. אנחנו משקיעים בהכשרה מתמדת ומתעדכנים בטכנולוגיות החדשות ביותר בענף.
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-blue-800 mb-4">המומחיות שלנו</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">פתרונות אינסטלציה מתקדמים</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">שימוש בטכנולוגיות חדישות</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">צוות מקצועי ומיומן</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו?</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg mt-1">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block text-gray-800">זמינות 24/7</span>
                        <span className="text-gray-600 text-sm">מענה מיידי בכל שעה, כולל שבתות וחגים</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg mt-1">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block text-gray-800">אחריות מלאה</span>
                        <span className="text-gray-600 text-sm">אחריות על כל עבודה למשך שנה</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg mt-1">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block text-gray-800">מחירים הוגנים</span>
                        <span className="text-gray-600 text-sm">תעריפים תחרותיים ושקופים</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4">הסמכות ורישיונות</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">רישיון משרד העבודה</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">הסמכת מכון התקנים</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">ביטוח אחריות מקצועית</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: מדריך תחזוקה מונעת */}
        <section id="maintenance" className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך תחזוקה מונעת</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-blue-600">בדיקות תקופתיות מומלצות</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת לחץ מים חודשית</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>ניקוי מסננים כל 3 חודשים</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>בדיקת אטימות צנרת חצי שנתית</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-blue-600">סימני אזהרה לבעיות</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>רעשים חריגים בצנרת</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>שינויים בלחץ המים</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>כתמי רטיבות</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-blue-600">המלצות לתחזוקה שוטפת</h3>
                  <p className="text-gray-600 mb-4">
                    תחזוקה מונעת חוסכת כסף רב בטווח הארוך ומונעת נזקים משמעותיים. הנה כמה המלצות חשובות:
                  </p>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span>ניהול יומן תחזוקה</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span>בדיקות תקופתיות</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span>טיפול מיידי בבעיות קטנות</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: אינסטלציה ירוקה */}
        <section id="green" className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אינסטלציה ירוקה וחסכונית</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="bg-white rounded-xl p-6 shadow-md mb-6">
                  <h3 className="text-xl font-bold mb-4 text-teal-600">פתרונות חסכוניים במים</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-teal-100 p-2 rounded-lg">
                        <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block">ברזים חסכוניים</span>
                        <span className="text-gray-600 text-sm">חיסכון של עד 50% בצריכת המים</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-teal-100 p-2 rounded-lg">
                        <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block">מערכות השקיה חכמות</span>
                        <span className="text-gray-600 text-sm">בקרה וחיסכון בהשקיית הגינה</span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-teal-600">טכנולוגיות חדשניות</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-teal-100 p-2 rounded-lg">
                        <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block">מערכות סינון מתקדמות</span>
                        <span className="text-gray-600 text-sm">שימוש חוזר במים אפורים</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-teal-600">היתרונות הסביבתיים</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">הפחתת צריכת המים</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">חיסכון באנרגיה</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">הפחתת זיהום</span>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-teal-600">החזר השקעה</h3>
                  <p className="text-gray-600">
                    ההשקעה במערכות חסכוניות מחזירה את עצמה תוך 12-24 חודשים בממוצע, 
                    עם חיסכון משמעותי בחשבונות המים והאנרגיה.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: מדריך לבחירת אינסטלטור */}
        <section id="guide" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">איך לבחור אינסטלטור מקצועי?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-blue-600">קריטריונים חשובים</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block">רישיון והסמכות</span>
                        <span className="text-gray-600 text-sm">וודאו שיש רישיון ממשרד העבודה</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block">ניסיון מוכח</span>
                        <span className="text-gray-600 text-sm">בדקו המלצות וביקורות</span>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-bold block">זמינות ושירות</span>
                        <span className="text-gray-600 text-sm">שירות 24/7 ומענה מהיר</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-blue-600">שאלות שחשוב לשאול</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">1.</span>
                      <span className="text-gray-600">האם יש אחריות על העבודה?</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">2.</span>
                      <span className="text-gray-600">מה כולל המחיר המוצע?</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">3.</span>
                      <span className="text-gray-600">האם יש ביטוח מקצועי?</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-600 font-bold">4.</span>
                      <span className="text-gray-600">כמה זמן צפוי להימשך התיקון?</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-xl font-bold mb-4 text-blue-600">דגלים אדומים</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-red-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>אי מתן הצעת מחיר בכתב</span>
                    </li>
                    <li className="flex items-center gap-2 text-red-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>חוסר שקיפות במחירים</span>
                    </li>
                    <li className="flex items-center gap-2 text-red-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span>היעדר המלצות</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 2: היתרונות שלנו */}
        <section id="advantages" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">למה לבחור באשף האינסטלציה?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold">זמינות 24/7</h3>
                </div>
                <p className="text-gray-600">זמינים עבורכם בכל שעה, בכל יום בשבוע, כולל שבתות וחגים</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold">הגעה מהירה</h3>
                </div>
                <p className="text-gray-600">מתחייבים להגיע תוך 30 דקות לכל מקום במעלות תרשיחא</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold">אחריות מלאה</h3>
                </div>
                <p className="text-gray-600">אחריות מלאה על כל עבודה שאנחנו מבצעים</p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold">מחירים הוגנים</h3>
                </div>
                <p className="text-gray-600">תעריפים הוגנים ושקופים, ללא הפתעות</p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 3: שירותים מיוחדים */}
        <section id="services" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השירותים שלנו במעלות תרשיחא</h2>
            <div className="grid gap-6">
              <div className="border border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold mb-4">פתיחת סתימות מקצועית</h3>
                <p className="text-gray-600 mb-4">
                  אנחנו מתמחים בפתיחת סתימות בכיורים, אסלות, מקלחות וביוב. 
                  אנחנו משתמשים בציוד המתקדם ביותר כדי לטפל בסתימות באופן יסודי ומקצועי.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>פתיחת סתימות בכיור</li>
                  <li>פתיחת סתימות באסלה</li>
                  <li>פתיחת סתימות בביוב</li>
                  <li>שטיפת קווים</li>
                </ul>
              </div>
              
              <div className="border border-gray-200 rounded-xl p-6 hover:border-blue-500 transition-colors">
                <h3 className="text-xl font-bold mb-4">איתור נזילות מתקדם</h3>
                <p className="text-gray-600 mb-4">
                  אנחנו מבצעים איתור נזילות מקצועי באמצעות ציוד מתקדם, 
                  כולל מצלמות תרמיות וציוד אלקטרוני לאיתור מדויק של נזילות.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>איתור נזילות בקירות</li>
                  <li>איתור נזילות בצנרת</li>
                  <li>איתור נזילות תת קרקעיות</li>
                  <li>תיקון נזילות</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: אזורי שירות */}
        <section id="areas" className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות במעלות תרשיחא</h2>
            <p className="text-gray-600 mb-8">
              אנחנו מספקים שירותי אינסטלציה בכל רחבי מעלות תרשיחא והסביבה, כולל:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 shadow-md">
                <h3 className="font-bold mb-2">מעלות</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>שכונת האורנים</li>
                  <li>שכונת רבין</li>
                  <li>מרכז העיר</li>
                  <li>גבעת הזיתים</li>
                </ul>
              </div>
              
              <div className="bg-white rounded-xl p-4 shadow-md">
                <h3 className="font-bold mb-2">תרשיחא</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>העיר העתיקה</li>
                  <li>שכונת הורדים</li>
                  <li>מרכז תרשיחא</li>
                  <li>שכונת הגליל</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: טיפים לחיסכון במים */}
        <section id="tips" className="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טיפים מקצועיים לחיסכון במים</h2>
            <p className="text-gray-600 mb-8">
              חיסכון במים הוא לא רק טוב לסביבה, אלא גם לכיס שלכם. הנה כמה טיפים מקצועיים שיעזרו לכם לחסוך:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-cyan-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold">במטבח</h3>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• התקנת חסכם בברז</li>
                  <li>• תיקון נזילות מיידי</li>
                  <li>• שימוש במדיח כשהוא מלא</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-cyan-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold">באמבטיה</h3>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• ראש מקלחת חסכוני</li>
                  <li>• מיכל הדחה דו-כמותי</li>
                  <li>• בדיקת אטימות</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-cyan-100 p-3 rounded-lg">
                    <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold">בגינה</h3>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li>• השקיה בשעות הערב</li>
                  <li>• מערכת טפטפות</li>
                  <li>• איסוף מי גשמים</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: השוואת טכנולוגיות */}
        <section id="tech" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">טכנולוגיות חדשניות באינסטלציה</h2>
            <p className="text-gray-600 mb-8">
              השוואה בין טכנולוגיות מתקדמות בתחום האינסטלציה שיכולות לשפר את איכות החיים שלכם:
            </p>
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">מערכות איתור נזילות</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold mb-2">טכנולוגיה מסורתית</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• בדיקה ויזואלית</li>
                      <li>• מדידת לחץ ידנית</li>
                      <li>• חיפוש פיזי</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">טכנולוגיה מתקדמת</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• מצלמות תרמיות</li>
                      <li>• חיישנים אלקטרוניים</li>
                      <li>• מערכות ניטור חכמות</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-800 mb-4">מערכות חימום מים</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold mb-2">מערכות מסורתיות</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• דוד חשמל רגיל</li>
                      <li>• דוד שמש בסיסי</li>
                      <li>• חימום מים מיידי</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">מערכות חדשניות</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• משאבות חום</li>
                      <li>• מערכות היברידיות</li>
                      <li>• בקרה חכמה</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן: מדריך בטיחות */}
        <section id="safety" className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">מדריך בטיחות באינסטלציה</h2>
            <p className="text-gray-600 mb-8">
              בטיחות היא הדבר החשוב ביותר במערכת האינסטלציה שלכם. הנה כמה הנחיות חשובות:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-red-800 mb-4">מניעת תאונות</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>בדקו נזילות גז באופן קבוע</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>התקינו גלאי עשן ופחמן חד חמצני</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>שמרו על אוורור תקין</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-red-800 mb-4">במקרה חירום</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>דעו היכן נמצא ברז המים הראשי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>שמרו מספרי חירום נגישים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>פעלו לפי נהלי החירום</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-red-800 mb-4">תחזוקה בטיחותית</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>בדיקות תקופתיות למערכת הגז</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>ניקוי קבוע של מסננים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>החלפת רכיבים בלויים</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-red-800 mb-4">ציוד בטיחות מומלץ</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>גלאי נזילות אוטומטי</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>שסתומי בטיחות</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-5 h-5 mt-1 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>מערכת ניתוק אוטומטית</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: שאלות נפוצות */}
      <MidPageCTA
        title='צריכים אינסטלטור במעלות?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות</h2>
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-bold mb-3">כמה עולה קריאת אינסטלטור במעלות?</h3>
                <p className="text-gray-600">
                  המחיר משתנה בהתאם לסוג השירות הנדרש. אנחנו מציעים מחירים תחרותיים והוגנים, 
                  ותמיד נספק הצעת מחיר מראש. קריאת שירות בסיסית מתחילה מ-150 ש"ח.
                </p>
              </div>
              
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-bold mb-3">תוך כמה זמן מגיעים?</h3>
                <p className="text-gray-600">
                  אנחנו מתחייבים להגיע תוך 30 דקות לכל מקום במעלות תרשיחא. 
                  במקרים דחופים, נעשה כל מאמץ להגיע אף מהר יותר.
                </p>
              </div>
              
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-bold mb-3">האם אתם נותנים אחריות על העבודה?</h3>
                <p className="text-gray-600">
                  כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים. 
                  משך האחריות משתנה בהתאם לסוג העבודה, ויכול להגיע עד שנה.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 6: המלצות לקוחות */}
        <section id="testimonials" className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מה הלקוחות שלנו אומרים</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-yellow-400">
                    {"★".repeat(5)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  "הגיעו ממש מהר, פתרו את הבעיה ביסודיות ובמקצועיות. מחיר הוגן ושירות אדיב. ממליץ בחום!"
                </p>
                <div className="font-bold">יוסי כהן, מעלות</div>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-yellow-400">
                    {"★".repeat(5)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">
                  "אינסטלטור מקצועי ואמין. טיפל בנזילה מורכבת בצורה יסודית. שירות מעולה!"
                </p>
                <div className="font-bold">שרה לוי, תרשיחא</div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 7: צור קשר */}
        <section id="contact" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">צור קשר</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">פרטי התקשרות</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:+972524516082" className="text-blue-600 hover:underline">052-4516082</a>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>מעלות תרשיחא והסביבה</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>זמינות 24/7</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-4">שירותים נוספים</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• התקנת דודי שמש וחשמל</li>
                  <li>• החלפת צנרת</li>
                  <li>• שיפוץ חדרי אמבטיה</li>
                  <li>• התקנת מערכות אינסטלציה</li>
                  <li>• טיפול בביוב</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים למעלות תרשיחא</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/karmiel" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בכרמיאל</span>
            </Link>
            <Link href="/plumbing/areas/shlomi" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בשלומי</span>
            </Link>
            <Link href="/plumbing/areas/nahariya" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בנהריה</span>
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
            <Link href="/blog/plumbing/low-water-pressure" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">זרם חלש בברז או במקלחת? למה יש בעיות בלחץ המים בבית ואיך לפתור</h3>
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
