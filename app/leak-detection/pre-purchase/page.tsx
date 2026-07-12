"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';


export default function PrePurchasePage() {
  // SEO Data
  const seoData = {
    title: 'בדיקת צנרת לפני קנייה | בדיקת אינסטלציה לפני רכישת דירה | אשף האינסטלציה',
    description: 'שירות מקצועי לבדיקת צנרת לפני קניית דירה. כולל בדיקה מקיפה של מערכת האינסטלציה, איתור נזילות סמויות ודוח מפורט. מנעו הפתעות לא נעימות ✓ מומחים מוסמכים ✓ ציוד מתקדם',
    keywords: 'בדיקת צנרת לפני קנייה, בדיקת אינסטלציה לפני רכישת דירה, בדיקת צנרת לדירה, בדיקת אינסטלציה בדירה, בדיקת נזילות לפני קנייה',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/pre-purchase',
    openGraph: {

      title: 'בדיקת צנרת מקצועית לפני קניית דירה | אשף האינסטלציה',
      url: 'https://ashaf-d.com/leak-detection/pre-purchase',
      description: 'שירות מקצועי ומקיף לבדיקת מערכת האינסטלציה לפני רכישת דירה. מומחים בבדיקת צנרת וזיהוי בעיות פוטנציאליות.',

      image: 'https://ashaf-d.com/images/pre-purchase-inspection.jpg'
    }
  };


  // Hero Data
  const heroData = {
    title: 'בדיקת צנרת לפני קנייה',
    subtitle: 'הגנה על ההשקעה שלכם',
    description: 'בדיקה מקצועית ומקיפה של מערכת האינסטלציה בנכס לפני הרכישה. מונעים הפתעות לא נעימות ומצילים אלפי שקלים בעלויות עתידיות.',
    mainImage: {
      src: '/images/pre-purchase-inspection.jpg',
      alt: 'בדיקת צנרת מקצועית לפני קניית דירה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'בדיקת צנרת לפני קנייה', href: '/leak-detection/pre-purchase' }
    ]
  };

  // Service Info
  const serviceInfo = {
    id: 'pre-purchase-inspection',
    name: 'בדיקת צנרת לפני קנייה',
    description: 'שירות מקצועי לבדיקת מערכת האינסטלציה לפני רכישת דירה, כולל איתור נזילות סמויות ובדיקת תקינות הצנרת',
    shortDescription: 'בדיקה מקיפה של מערכת האינסטלציה לפני רכישת דירה',
    features: [
      'בדיקת לחץ מים מקצועית',
      'איתור נזילות סמויות',
      'בדיקת תקינות צנרת',
      'צילום תרמי מקיף'
    ],
    benefits: [
      'מניעת הפתעות לא נעימות',
      'חיסכון בעלויות עתידיות',
      'קבלת החלטה מושכלת',
      'שקט נפשי בעסקה'
    ],
    equipment: [
      'מצלמה תרמית',
      'מד לחץ דיגיטלי',
      'גלאי נזילות מתקדם'
    ],
    images: [
      {
        url: 'https://ashaf-insta.co.il/images/pre-purchase-inspection.jpg',
        alt: 'בדיקת צנרת מקצועית לפני קניית דירה',
        width: 1200,
        height: 800
      }
    ],
    priceRange: '₪₪₪'
  };

  // City Info
  const cityInfo = {
    id: 'haifa',
    name: 'חיפה והצפון',
    nameInEnglish: 'Haifa and the North',
    region: 'צפון',
    description: 'שירות בדיקת צנרת לפני קנייה בחיפה והסביבה, כולל הקריות, עכו, והגליל המערבי',
    coordinates: {
      lat: 32.794044,
      lng: 34.989571
    },
    neighborhoods: [
      'הדר',
      'כרמל',
      'נווה שאנן',
      'קריית חיים',
      'קריית ים'
    ],
    nearbyAreas: [
      'קריות',
      'עכו',
      'טירת הכרמל',
      'נשר'
    ]
  };

  // Main Title Data
  const mainTitleData = {
    title: 'בדיקת צנרת לפני קנייה',
    subtitle: 'הגנה על ההשקעה שלכם',
    description: 'בדיקה מקצועית ומקיפה של מערכת האינסטלציה בנכס לפני הרכישה. מונעים הפתעות לא נעימות ומצילים אלפי שקלים בעלויות עתידיות.',
    mainImage: {
      src: '/images/pre-purchase-inspection.jpg',
      alt: 'בדיקת צנרת מקצועית לפני קניית דירה'
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'בדיקת צנרת לפני קנייה', href: '/leak-detection/pre-purchase' }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: 'בדיקת צנרת מקצועית לפני קניית דירה',
    subtitle: 'המומחים שלנו לשירותכם',
    description: 'צוות המומחים שלנו מבצע בדיקה מקיפה של מערכת האינסטלציה בנכס, כולל איתור נזילות סמויות ובדיקת תקינות הצנרת. אנו מספקים דוח מפורט עם המלצות וממצאים.',
    image: {
      src: '/images/expert-inspection.jpg',
      alt: 'מומחה בודק צנרת עם ציוד מתקדם',
      width: 1200,
      height: 800
    },
    features: [
      'בדיקה מקיפה של כל מערכת האינסטלציה',
      'שימוש בטכנולוגיה מתקדמת',
      'צוות מקצועי ומנוסה'
    ],
    benefits: [
      'חיסכון בעלויות עתידיות',
      'מניעת נזקים מיותרים',
      'קבלת החלטה מושכלת'
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: 'process', label: 'תהליך הבדיקה', href: '#process' },
    { id: 'benefits', label: 'יתרונות', href: '#benefits' },
    { id: 'technology', label: 'טכנולוגיה', href: '#technology' },
    { id: 'cost-simulator', label: 'סימולטור עלויות', href: '#cost-simulator' },
    { id: 'buyers-guide', label: 'מדריך לרוכש', href: '#buyers-guide' },
    { id: 'methods-comparison', label: 'השוואת שיטות', href: '#methods-comparison' },
    { id: 'legal', label: 'מידע משפטי', href: '#legal' },
    { id: 'health-index', label: 'מדד בריאות הצנרת', href: '#health-index' },
    { id: 'environmental', label: 'השפעה סביבתית', href: '#environmental' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' }
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      mainTitleData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* About Section */}
      <section id="about" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            למה חשוב לבצע בדיקת צנרת לפני קניית דירה?
          </h2>
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              רכישת דירה היא אחת ההחלטות הכלכליות המשמעותיות ביותר בחיים. בדיקת צנרת מקצועית לפני הרכישה יכולה לחסוך לכם עשרות אלפי שקלים בתיקונים עתידיים ולמנוע הפתעות לא נעימות.
            </p>
            <div className="grid md:grid-cols-2 gap-6 my-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">היתרונות בבדיקה מקדימה:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>גילוי נזילות סמויות</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדיקת תקינות הצנרת</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>חיסכון בעלויות עתידיות</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">מה כוללת הבדיקה:</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדיקת לחץ מים</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>צילום תרמי מקיף</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>בדיקת מערכת הביוב</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            תהליך הבדיקה המקצועי שלנו
          </h2>
          <div className="space-y-8">
            {[
              {
                step: "1",
                title: "תיאום והערכה ראשונית",
                content: "שיחה מקדימה להבנת צרכי הלקוח וקביעת מועד לבדיקה",
                details: [
                  "תיאום מועד נוח",
                  "הערכת היקף הבדיקה",
                  "הסבר על התהליך",
                  "הצעת מחיר מדויקת"
                ]
              },
              {
                step: "2",
                title: "בדיקה מקיפה בשטח",
                content: "שימוש במכשור מתקדם לבדיקת כל מערכת האינסטלציה",
                details: [
                  "בדיקת לחץ מים",
                  "צילום תרמי",
                  "בדיקת מערכת הביוב",
                  "איתור נזילות סמויות"
                ]
              },
              {
                step: "3",
                title: "ניתוח ממצאים",
                content: "ניתוח מעמיק של כל הממצאים והכנת דוח מפורט",
                details: [
                  "ניתוח תוצאות",
                  "הערכת מצב הצנרת",
                  "זיהוי בעיות",
                  "המלצות לטיפול"
                ]
              },
              {
                step: "4",
                title: "הגשת דוח מפורט",
                content: "מסירת דוח מקיף עם כל הממצאים וההמלצות",
                details: [
                  "תיעוד מצולם",
                  "פירוט ממצאים",
                  "המלצות לתיקון",
                  "הערכת עלויות"
                ]
              }
            ].map((phase, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {phase.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                  <p className="text-gray-600 mb-4">{phase.content}</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {phase.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700">
                        <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="mb-16">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            היתרונות בבדיקת צנרת מקצועית
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🎯",
                title: "מניעת הפתעות",
                description: "גילוי בעיות פוטנציאליות לפני הרכישה"
              },
              {
                icon: "💰",
                title: "חיסכון כספי",
                description: "מניעת הוצאות גבוהות על תיקונים עתידיים"
              },
              {
                icon: "📊",
                title: "כוח מיקוח",
                description: "שיפור עמדת המיקוח במשא ומתן על מחיר הדירה"
              },
              {
                icon: "🏠",
                title: "ביטחון ברכישה",
                description: "קבלת החלטה מושכלת על בסיס מידע מקצועי"
              },
              {
                icon: "📝",
                title: "תיעוד מקצועי",
                description: "קבלת דוח מפורט עם כל הממצאים וההמלצות"
              },
              {
                icon: "⚡",
                title: "מניעת נזקים",
                description: "איתור בעיות לפני שהן הופכות לנזקים חמורים"
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            הטכנולוגיה המתקדמת שלנו
          </h2>
          <div className="grid gap-8">
            {[
              {
                title: "מצלמה תרמית FLIR E96",
                description: "לאיתור נזילות סמויות ובעיות בצנרת",
                features: [
                  "רזולוציה תרמית גבוהה",
                  "דיוק של 0.05°C",
                  "זיהוי נזילות מאחורי קירות",
                  "מיפוי תרמי מדויק"
                ]
              },
              {
                title: "מערכת צילום צנרת מתקדמת",
                description: "לבדיקת מצב הצנרת מבפנים",
                features: [
                  "צילום HD באיכות גבוהה",
                  "תאורת LED מתקדמת",
                  "יכולת ניווט בצנרת",
                  "תיעוד דיגיטלי מלא"
                ]
              }
            ].map((tech, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{tech.title}</h3>
                <p className="text-gray-600 mb-6">{tech.description}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  {tech.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
        {/* MidPage CTA */}
        <MidPageCTA
          title="זקוקים לאיתור נזילה מקצועי?"
          subtitle="מגיעים אליכם תוך 30 דקות · ציוד תרמי מתקדם · מחיר סופי לפני תחילת עבודה"
        />


      {/* FAQ Section */}
      <section id="faq" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "כמה זמן אורכת בדיקת צנרת מקיפה?",
                a: "בדיקה מקיפה אורכת בין שעתיים לשלוש שעות, תלוי בגודל הנכס ומורכבות המערכת."
              },
              {
                q: "האם הבדיקה פולשנית או הרסנית?",
                a: "לא! אנו משתמשים בטכנולוגיה מתקדמת שמאפשרת בדיקה מקיפה ללא צורך בהרס או פגיעה במבנה."
              },
              {
                q: "מה כולל הדוח שמקבלים?",
                a: "הדוח כולל תיעוד מצולם, ממצאי הבדיקה, הערכת מצב הצנרת, המלצות לתיקונים נדרשים והערכת עלויות."
              },
              {
                q: "האם כדאי לבצע את הבדיקה לפני חתימת החוזה?",
                a: "בהחלט! ביצוע הבדיקה לפני חתימת החוזה מאפשר לכם כוח מיקוח טוב יותר ומניעת הפתעות לא נעימות."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section id="contact" className="mb-16">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">מוכנים להגן על ההשקעה שלכם?</h2>
            <p className="text-xl mb-8">צרו קשר עכשיו לתיאום בדיקת צנרת מקצועית</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+972524516082" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                התקשרו עכשיו - 052-4516082
              </a>
              <a href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8" className="bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-400 transition-colors" target="_blank" rel="noopener noreferrer">
                השאירו פרטים
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Cost Simulator Section */}
      <section id="cost-simulator" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            סימולטור עלויות תיקוני צנרת
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-blue-50 rounded-xl p-6 mb-8">
              <p className="text-gray-700 mb-4">
                הזינו את פרטי הנכס לקבלת הערכת עלויות לתיקוני צנרת פוטנציאליים
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">גודל הדירה (מ"ר)</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="הכניסו גודל"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">גיל הבניין (שנים)</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="הכניסו גיל"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">מיקום הנכס</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">בחרו מיקום</option>
                    <option value="center">מרכז</option>
                    <option value="north">צפון</option>
                    <option value="south">דרום</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">סוג הבנייה</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">בחרו סוג</option>
                    <option value="new">בנייה חדשה</option>
                    <option value="old">בנייה ישנה</option>
                  </select>
                </div>
              </div>
              <button className="mt-6 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                חשב עלויות
              </button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-red-900 mb-2">עלות תיקונים ללא בדיקה</h3>
                <p className="text-3xl font-bold text-red-600">₪15,000 - ₪50,000</p>
                <p className="text-sm text-red-700 mt-2">*הערכה ממוצעת לתיקוני צנרת בדירה ללא בדיקה מקדימה</p>
              </div>
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-green-900 mb-2">עלות עם בדיקה מקדימה</h3>
                <p className="text-3xl font-bold text-green-600">₪2,000 - ₪5,000</p>
                <p className="text-sm text-green-700 mt-2">*כולל עלות הבדיקה ותיקונים מונעים</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-blue-900 mb-2">חיסכון פוטנציאלי</h3>
                <p className="text-3xl font-bold text-blue-600">₪13,000 - ₪45,000</p>
                <p className="text-sm text-blue-700 mt-2">*החיסכון הממוצע בזכות בדיקה מקדימה</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer's Guide Section */}
      <section id="buyers-guide" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            המדריך המקיף לרוכש הדירה
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-yellow-50 rounded-xl p-6 mb-8">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h3 className="text-xl font-bold text-gray-900">צ'קליסט לבדיקת צנרת מקיפה</h3>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: "בדיקות מקדימות",
                    items: [
                      "בדיקת חשבונות מים אחרונים",
                      "תיעוד סימני רטיבות נראים לעין",
                      "בירור היסטוריית תיקוני צנרת",
                      "בדיקת גיל הצנרת בבניין"
                    ]
                  },
                  {
                    title: "בדיקות מערכת המים",
                    items: [
                      "בדיקת לחץ מים בברזים",
                      "בדיקת איכות המים",
                      "בדיקת מד מים",
                      "בדיקת צנרת גלויה"
                    ]
                  },
                  {
                    title: "בדיקות ביוב וניקוז",
                    items: [
                      "בדיקת מערכת הביוב",
                      "בדיקת ניקוז במקלחות",
                      "בדיקת מרזבים",
                      "בדיקת נקודות חיבור"
                    ]
                  }
                ].map((category, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                    <h4 className="font-bold text-gray-900 mb-3">{category.title}</h4>
                    <ul className="space-y-2">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                          />
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <button className="mt-6 bg-yellow-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-yellow-600 transition-colors flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                הורד צ'קליסט PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Inspection Methods Comparison */}
      <section id="methods-comparison" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            השוואת שיטות בדיקה
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50">
                  <th className="px-6 py-4 text-right font-bold text-gray-900">שיטת בדיקה</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900">יתרונות</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900">חסרונות</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900">דיוק</th>
                  <th className="px-6 py-4 text-right font-bold text-gray-900">מחיר</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    method: "מצלמה תרמית",
                    pros: ["איתור מדויק", "ללא הרס", "תיעוד ויזואלי"],
                    cons: ["מחיר גבוה", "דורש מומחיות"],
                    accuracy: "98%",
                    price: "₪₪₪"
                  },
                  {
                    method: "בדיקת לחץ",
                    pros: ["פשוט לביצוע", "מחיר נמוך", "מהיר"],
                    cons: ["פחות מדויק", "לא מזהה מיקום מדויק"],
                    accuracy: "85%",
                    price: "₪"
                  },
                  {
                    method: "צילום צנרת",
                    pros: ["תיעוד מפורט", "זיהוי בעיות פנימיות"],
                    cons: ["מוגבל לצנרת נגישה", "זמן ביצוע ארוך"],
                    accuracy: "95%",
                    price: "₪₪"
                  }
                ].map((method, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900">{method.method}</div>
                    </td>
                    <td className="px-6 py-4">
                      <ul className="list-disc list-inside text-gray-700">
                        {method.pros.map((pro, idx) => (
                          <li key={idx}>{pro}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-4">
                      <ul className="list-disc list-inside text-gray-700">
                        {method.cons.map((con, idx) => (
                          <li key={idx}>{con}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-blue-600">{method.accuracy}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-900">{method.price}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Legal Section */}
      <section id="legal" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מידע משפטי וזכויות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">זכויות הקונה</h3>
              <div className="bg-blue-50 rounded-xl p-6">
                <ul className="space-y-3">
                  {[
                    "זכות לקבלת מידע מלא על מצב הצנרת",
                    "זכות לביצוע בדיקות לפני הרכישה",
                    "זכות לביטול עסקה במקרה של הסתרת מידע",
                    "זכות לפיצוי במקרה של נזק שהוסתר"
                  ].map((right, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span className="text-gray-700">{right}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">חובות המוכר</h3>
              <div className="bg-red-50 rounded-xl p-6">
                <ul className="space-y-3">
                  {[
                    "חובת גילוי מלא של בעיות ידועות",
                    "חובת מתן גישה לביצוע בדיקות",
                    "חובת הצגת היסטוריית תיקונים",
                    "חובת תיקון ליקויים מהותיים"
                  ].map((duty, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span className="text-gray-700">{duty}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-xl font-bold text-gray-900 mb-4">משמעות משפטית של ממצאי הבדיקה</h3>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="prose max-w-none">
                  <p className="text-gray-700 mb-4">
                    דוח בדיקת הצנרת המקצועי שלנו מהווה מסמך משפטי בעל משקל במשא ומתן ובהליכים משפטיים. הדוח כולל:
                  </p>
                  <ul className="space-y-2">
                    <li className="text-gray-700">תיעוד מפורט של כל הממצאים</li>
                    <li className="text-gray-700">הערכת עלויות תיקון מקצועית</li>
                    <li className="text-gray-700">המלצות לטיפול בליקויים</li>
                    <li className="text-gray-700">חוות דעת מומחה מוסמך</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plumbing Health Index */}
      <section id="health-index" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מדד בריאות הצנרת
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-4 rounded-full mb-6">
              <div className="bg-white h-full w-1 transform translate-x-[75%]"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-red-500 font-bold">0-40</div>
                <div className="text-sm text-gray-600">מצב קריטי</div>
              </div>
              <div className="text-center">
                <div className="text-yellow-500 font-bold">41-75</div>
                <div className="text-sm text-gray-600">מצב בינוני</div>
              </div>
              <div className="text-center">
                <div className="text-green-500 font-bold">76-100</div>
                <div className="text-sm text-gray-600">מצב טוב</div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">פרמטרים נבדקים</h3>
              {[
                {
                  category: "תשתית הצנרת",
                  weight: 30,
                  items: ["גיל הצנרת", "סוג החומר", "איכות ההתקנה"]
                },
                {
                  category: "מצב נוכחי",
                  weight: 40,
                  items: ["נזילות קיימות", "לחץ מים", "איכות הזרימה"]
                },
                {
                  category: "תחזוקה",
                  weight: 30,
                  items: ["היסטוריית תיקונים", "תחזוקה שוטפת", "טיפול מונע"]
                }
              ].map((param, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-gray-900">{param.category}</h4>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      משקל: {param.weight}%
                    </span>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    {param.items.map((item, idx) => (
                      <div key={idx} className="bg-white rounded-lg p-4 shadow-sm">
                        <div className="text-gray-700">{item}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Impact Section */}
      <section id="environmental" className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            ההשפעה הסביבתית
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">השפעת נזילות על הסביבה</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "בזבוז מים",
                    value: "1,000",
                    unit: "ליטר",
                    period: "ליום",
                    icon: "💧"
                  },
                  {
                    title: "פליטת גזי חממה",
                    value: "500",
                    unit: "ק\"ג",
                    period: "לשנה",
                    icon: "🌡️"
                  },
                  {
                    title: "צריכת אנרגיה מיותרת",
                    value: "1,200",
                    unit: "קוט\"ש",
                    period: "לשנה",
                    icon: "⚡"
                  }
                ].map((stat, index) => (
                  <div key={index} className="bg-green-50 rounded-xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="text-4xl">{stat.icon}</div>
                      <div>
                        <h4 className="font-bold text-gray-900">{stat.title}</h4>
                        <div className="text-2xl font-bold text-green-600">
                          {stat.value} {stat.unit}
                        </div>
                        <div className="text-sm text-gray-600">{stat.period}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">פתרונות ירוקים</h3>
              <div className="bg-blue-50 rounded-xl p-6">
                <ul className="space-y-4">
                  {[
                    {
                      title: "בדיקות תקופתיות",
                      description: "מניעת בזבוז מים וזיהום קרקע"
                    },
                    {
                      title: "שימוש בחומרים ידידותיים לסביבה",
                      description: "הפחתת פליטת חומרים מזיקים"
                    },
                    {
                      title: "מערכות חכמות",
                      description: "ניטור וחיסכון במשאבים"
                    },
                    {
                      title: "שיקום צנרת",
                      description: "שימוש בשיטות לא הרסניות"
                    }
                  ].map((solution, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <svg className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <div>
                        <h4 className="font-bold text-gray-900">{solution.title}</h4>
                        <p className="text-gray-700">{solution.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LeakDetectionLayout>
  );
}
