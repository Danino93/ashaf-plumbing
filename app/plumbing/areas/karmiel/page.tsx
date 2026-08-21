"use client";

import PlumberLayout from '@/app/components/plumberlayout';
import Link from 'next/link';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function KarmielPlumberPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "plumber-karmiel",
    name: "אינסטלטור בכרמיאל",
    description: "שירותי אינסטלציה מקצועיים בכרמיאל והסביבה. מתמחים בפתיחת סתימות, תיקון נזילות, התקנת צנרת ושירותי ביוב. זמינות 24/7.",
    features: [
      "פתיחת סתימות",
      "תיקון נזילות",
      "התקנת צנרת",
      "שירותי ביוב"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "אחריות מלאה"
    ],
    images: [{
      url: "/images/plumber-karmiel-hero.jpg",
      width: 1200,
      height: 800,
      alt: "אינסטלטור מקצועי בכרמיאל בעבודה"
    }],
    priceRange: "₪₪-₪₪₪"
  };

  // City Info
  const cityInfo: CityInfo = {
    id: "karmiel",
    name: "כרמיאל",
    nameInEnglish: "Karmiel",
    region: "צפון",
    description: "כרמיאל היא עיר במחוז הצפון של ישראל, הממוקמת בלב הגליל התחתון. העיר מציעה שירותי אינסטלציה מקצועיים לתושביה.",
    coordinates: {
      latitude: 32.9186,
      longitude: 35.2957
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בכרמיאל | שירות 24/7 | אחריות מלאה",
    description: "ברז מטפטף? צינור פצוע בכרמיאל? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: "אינסטלטור בכרמיאל, שירותי אינסטלציה בכרמיאל, אינסטלטור מקצועי בכרמיאל, פתיחת סתימות בכרמיאל, תיקון נזילות בכרמיאל",
    openGraph: {
      title: "אינסטלטור בכרמיאל | שירות 24/7 | אחריות מלאה",
      description: "ברז מטפטף? צינור פצוע בכרמיאל? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      url: "https://ashaf-d.com/plumbing/areas/karmiel",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה",
      images: [{
        url: "/images/plumber-karmiel-hero.jpg",
        width: 1200,
        height: 800,
        alt: "אינסטלטור מקצועי בכרמיאל בעבודה"
      }]
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/karmiel",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בכרמיאל",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "אינסטלטור מקצועי בכרמיאל ובסביבתה — גבעה א׳, גבעה ב׳, גבעה ג׳ ורמות. מומחים בפתיחת סתימות עמוקות, תיקון נזילות ותחזוקת צנרת בבניינים חדשים וישנים. הגעה תוך 30 דקות, מחיר שקוף, אחריות מלאה.",
    mainImage: {
      src: "/images/plumber-karmiel-hero.jpg",
      alt: "אינסטלטור מקצועי בכרמיאל בעבודה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור בכרמיאל", href: "/plumbing/areas/karmiel" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "השירותים שלנו בכרמיאל",
    subtitle: "מומחי אינסטלציה מקצועיים",
    description: "אנחנו מספקים מגוון רחב של שירותי אינסטלציה בכרמיאל והסביבה. הצוות שלנו מוסמך ומנוסה בטיפול בכל סוגי בעיות האינסטלציה.",
    image: {
      src: "/images/plumber-karmiel-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בכרמיאל"
    },
    features: [
      "פתיחת סתימות",
      "תיקון נזילות",
      "התקנת צנרת",
      "שירותי ביוב"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "אחריות מלאה"
    ]
  };

  // Navigation Data
  const navigationData = [
    { id: "main-services", label: "שירותים מובילים", href: "#main-services" },
    { id: "prevention-guide", label: "מדריך מניעה", href: "#prevention-guide" },
    { id: "green-solutions", label: "פתרונות ירוקים", href: "#green-solutions" },
    { id: "service-areas", label: "אזורי שירות", href: "#service-areas" },
    { id: "benefits", label: "יתרונות", href: "#benefits" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "testimonials", label: "המלצות", href: "#testimonials" },
    { id: "contact", label: "צור קשר", href: "#contact" },
    { id: "materials-comparison", label: "השוואת חומרים", href: "#materials-comparison" },
    { id: "seasonal-guide", label: "מדריך עונתי", href: "#seasonal-guide" },
    { id: "innovation", label: "חדשנות", href: "#innovation" }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "אינסטלטור מקצועי בכרמיאל",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירותי אינסטלציה מקצועיים בכרמיאל והסביבה. הצוות שלנו מוסמך ומנוסה בטיפול בכל סוגי בעיות האינסטלציה."
  };

  const reviews = [
      {
        "name": "רון ב.",
        "location": "גבעת הגפן, כרמיאל",
        "rating": 5,
        "text": "אינסטלטור מצוין! הגיע לתיקון ברז דולף ועשה עבודה מושלמת. מחיר הוגן וזמן תגובה מהיר."
      },
      {
        "name": "ליאת ד.",
        "location": "רובע ג', כרמיאל",
        "rating": 5,
        "text": "פתיחת סתימה קשה עם ציוד מיוחד. הסבירו מה הבעיה לפני שהתחילו. שירות 10/10!"
      },
      {
        "name": "ניר א.",
        "location": "מרכז כרמיאל",
        "rating": 5,
        "text": "תיקון צינור פרוץ מתחת לרצפה. מצאו את המיקום המדויק ותיקנו עם נזק מינימלי. תותחים!"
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
      {/* Section 1: אודות השירות */}
      <section id="about" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אינסטלטור מקצועי בכרמיאל - למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-gray-700 mb-4">
                אנחנו מספקים שירותי אינסטלציה מקצועיים בכרמיאל והסביבה כבר למעלה מ-10 שנים. הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, המתמחים בפתרון כל סוגי בעיות האינסטלציה.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>זמינות 24/7 לקריאות חירום</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>הגעה מהירה תוך 30 דקות</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>מחירים הוגנים ושקופים</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>אחריות מלאה על כל עבודה</span>
                </li>
              </ul>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <img
                src="/images/plumber-karmiel-about.jpg"
                alt="אינסטלטור בכרמיאל בעבודה"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: שירותים מובילים ומדריך לבחירת אינסטלטור */}
      <section id="main-services" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">השירותים המובילים שלנו בכרמיאל</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: "פתיחת סתימות",
                description: "טיפול מקצועי בסתימות בכיורים, אסלות, ומערכות ביוב",
                icon: "🚰"
              },
              {
                title: "תיקון נזילות",
                description: "איתור ותיקון נזילות בצנרת, ברזים ואסלות",
                icon: "💧"
              },
              {
                title: "התקנת צנרת",
                description: "התקנה והחלפת צנרת מים וביוב בסטנדרטים הגבוהים ביותר",
                icon: "🔧"
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>

          {/* מדריך לבחירת אינסטלטור */}
          <div className="mt-16">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">איך לבחור אינסטלטור מקצועי בכרמיאל?</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-xl font-bold mb-4 text-blue-600">הסמכות ורישיונות</h4>
                  <p className="text-gray-700">ודאו שהאינסטלטור מחזיק ברישיון תקף ממשרד העבודה והרווחה. אינסטלטור מורשה יציג בשמחה את תעודותיו.</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-xl font-bold mb-4 text-blue-600">ניסיון וותק</h4>
                  <p className="text-gray-700">חפשו אינסטלטור עם ניסיון מוכח של לפחות 5 שנים. ניסיון רב מבטיח התמודדות טובה יותר עם מגוון בעיות.</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-xl font-bold mb-4 text-blue-600">זמינות ושירות</h4>
                  <p className="text-gray-700">בחרו באינסטלטור הזמין 24/7 לקריאות חירום. שירות מהיר ומקצועי חיוני במקרי חירום.</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-xl font-bold mb-4 text-blue-600">מחיר ושקיפות</h4>
                  <p className="text-gray-700">בקשו הצעת מחיר מפורטת מראש. אינסטלטור מקצועי יספק מחירון ברור ושקוף.</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-xl font-bold mb-4 text-blue-600">המלצות ודירוגים</h4>
                  <p className="text-gray-700">בדקו המלצות מלקוחות קודמים וחפשו דירוגים באינטרנט. המלצות חיוביות מעידות על איכות השירות.</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h4 className="text-xl font-bold mb-4 text-blue-600">אחריות על העבודה</h4>
                  <p className="text-gray-700">ודאו שהאינסטלטור מספק אחריות על העבודה. אחריות מקיפה מעידה על ביטחון באיכות השירות.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* מדריך מניעת נזקי אינסטלציה */}
      <section id="prevention-guide" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">המדריך המקיף למניעת נזקי אינסטלציה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-gray-700 mb-6">
                  מניעת בעיות אינסטלציה חוסכת זמן, כסף ועוגמת נפש. הנה המדריך המקיף שלנו לתחזוקה נכונה של מערכת האינסטלציה בביתכם.
                </p>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-blue-800 mb-4">בדיקות תקופתיות מומלצות</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3">
                        <span className="text-blue-600">🔍</span>
                        <span>בדיקת לחץ מים חודשית</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-blue-600">🔍</span>
                        <span>ניקוז מים עומדים</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-blue-600">🔍</span>
                        <span>בדיקת צנרת לנזילות כל חצי שנה</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-green-800 mb-4">טיפים למניעת סתימות</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3">
                        <span className="text-green-600">💡</span>
                        <span>התקנת מסנני שיער בכיורים</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-green-600">💡</span>
                        <span>הימנעות מהשלכת שמן למערכת הביוב</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-green-600">💡</span>
                        <span>שטיפת צנרת תקופתית עם מים חמים</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-yellow-800 mb-4">סימני אזהרה לבעיות אינסטלציה</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-yellow-600">⚠️</span>
                    <span>רעשים חריגים מהצנרת</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-yellow-600">⚠️</span>
                    <span>שינויים בלחץ המים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-yellow-600">⚠️</span>
                    <span>ריחות רעים מהכיורים</span>
                  </li>
                </ul>
              </div>
              <div className="bg-red-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-red-800 mb-4">מצבי חירום - מה עושים?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-red-600">🚨</span>
                    <span>סגירת ברז המים הראשי</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-red-600">🚨</span>
                    <span>ניקוז מים עומדים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-red-600">🚨</span>
                    <span>התקשרות לשירות חירום 24/7</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* אזור ירוק - פתרונות חסכוניים */}
      <section id="green-solutions" className="py-12">
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">פתרונות אינסטלציה ירוקים וחסכוניים</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold mb-4 text-green-700">חיסכון במים</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>התקנת ברזים חסכוניים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>מערכות השקיה חכמות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>ניצול מי גשמים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">♻️</div>
              <h3 className="text-xl font-bold mb-4 text-green-700">מיחזור מים</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>מערכות טיהור מים אפורים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>שימוש חוזר במי מזגנים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>מערכות השבת מים</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-bold mb-4 text-green-700">טכנולוגיה חכמה</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>חיישני נזילות חכמים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>מערכות ניטור צריכה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>בקרת לחץ מים אוטומטית</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 bg-green-100 rounded-xl p-6">
            <h3 className="text-2xl font-bold text-green-800 mb-4">למה לבחור בפתרונות ירוקים?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span>
                    <span>חיסכון משמעותי בהוצאות המים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span>
                    <span>הפחתת טביעת הרגל האקולוגית</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span>
                    <span>שמירה על משאבי הטבע</span>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span>
                    <span>התאמה לתקנים ירוקים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span>
                    <span>שיפור איכות המים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-600">✓</span>
                    <span>תמיכה בקיימות סביבתית</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: אזורי שירות */}
      <section id="service-areas" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אזורי שירות בכרמיאל והסביבה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                אנחנו מספקים שירותי אינסטלציה בכרמיאל וביישובי הסביבה. הצוות שלנו זמין 24/7 לכל קריאה באזורים הבאים:
              </p>
              <div className="grid grid-cols-2 gap-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span>
                    <span>רמת רבין</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span>
                    <span>גבעת רם</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span>
                    <span>מורד הגיא</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span>
                    <span>רמת נשיא</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span>
                    <span>גבעת מכוש</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span>
                    <span>אזור התעשייה</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <img
                src="/images/karmiel-map.jpg"
                alt="מפת אזורי שירות בכרמיאל"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: יתרונות */}
      <section id="benefits" className="py-12">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">למה לבחור באשף האינסטלציה בכרמיאל?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                title: "מקצועיות",
                description: "צוות מוסמך ומנוסה",
                icon: "👨‍🔧"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות וחגים",
                icon: "⏰"
              },
              {
                title: "מחיר הוגן",
                description: "תעריפים שקופים ותחרותיים",
                icon: "💰"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה",
                icon: "🛡️"
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: שאלות נפוצות */}
      <MidPageCTA
        title='צריכים אינסטלטור בכרמיאל?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">שאלות נפוצות על שירותי אינסטלציה בכרמיאל</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "כמה זמן לוקח להגיע לכרמיאל?",
                answer: "אנחנו מתחייבים להגיע תוך 30 דקות לכל נקודה בכרמיאל."
              },
              {
                question: "האם אתם נותנים שירות בשבת?",
                answer: "כן, אנחנו זמינים 24/7 כולל שבתות וחגים לקריאות חירום."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים."
              },
              {
                question: "מה המחיר לפתיחת סתימה?",
                answer: "המחיר משתנה בהתאם לסוג הסתימה והעבודה הנדרשת. אנחנו תמיד נותנים הצעת מחיר מראש."
              }
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4">
                <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: המלצות לקוחות */}
      <section id="testimonials" className="py-12">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מה הלקוחות שלנו בכרמיאל אומרים</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "יוסי כהן",
                location: "רמת רבין, כרמיאל",
                text: "הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. מומלץ בחום!",
                rating: 5
              },
              {
                name: "מירי לוי",
                location: "גבעת רם, כרמיאל",
                text: "שירות אדיב ומקצועי, מחיר הוגן ועבודה נקייה. אשמח להמליץ לחברים.",
                rating: 5
              },
              {
                name: "דוד שמעוני",
                location: "מורד הגיא, כרמיאל",
                text: "טיפלו בנזילה מורכבת בצורה מקצועית. צוות אמין ומקצועי מאוד.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center mb-4">
                  {"⭐".repeat(testimonial.rating)}
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: צור קשר */}
      <section id="contact" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">צור קשר - אינסטלטור בכרמיאל</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                צריכים אינסטלטור בכרמיאל? אנחנו כאן בשבילכם 24/7. צרו קשר עכשיו וקבלו שירות מקצועי ואמין.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">📞</span>
                  </div>
                  <div>
                    <p className="font-bold">טלפון</p>
                    <a href="tel:+972524516082" className="text-blue-600">052-4516082</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div>
                    <p className="font-bold">כתובת</p>
                    <p>כרמיאל והסביבה</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl">⏰</span>
                  </div>
                  <div>
                    <p className="font-bold">שעות פעילות</p>
                    <p>24/7 כולל שבתות וחגים</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <img
                src="/images/plumber-karmiel-contact.jpg"
                alt="צור קשר - אינסטלטור בכרמיאל"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* השוואת חומרים וטכנולוגיות */}
      <section id="materials-comparison" className="py-12">
        <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">מדריך השוואת חומרים וטכנולוגיות באינסטלציה</h2>
          
          {/* טבלת השוואה */}
          <div className="overflow-x-auto mb-12">
            <table className="w-full bg-white rounded-xl shadow-md">
              <thead className="bg-purple-100">
                <tr>
                  <th className="p-4 text-right">סוג חומר</th>
                  <th className="p-4 text-right">יתרונות</th>
                  <th className="p-4 text-right">חסרונות</th>
                  <th className="p-4 text-right">אורך חיים</th>
                  <th className="p-4 text-right">מחיר יחסי</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-bold">צנרת נחושת</td>
                  <td className="p-4">
                    <ul className="list-disc list-inside">
                      <li>עמידות גבוהה</li>
                      <li>אנטי-בקטריאלי</li>
                      <li>מוליכות חום טובה</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside">
                      <li>מחיר גבוה</li>
                      <li>התקנה מורכבת</li>
                    </ul>
                  </td>
                  <td className="p-4">50+ שנים</td>
                  <td className="p-4">₪₪₪₪</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-bold">צנרת פקסגול</td>
                  <td className="p-4">
                    <ul className="list-disc list-inside">
                      <li>גמישות גבוהה</li>
                      <li>התקנה קלה</li>
                      <li>עמידות בפני קורוזיה</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside">
                      <li>רגישות לקרינת UV</li>
                      <li>פחות חזק מנחושת</li>
                    </ul>
                  </td>
                  <td className="p-4">30-40 שנים</td>
                  <td className="p-4">₪₪₪</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">צנרת פלדה מגולוונת</td>
                  <td className="p-4">
                    <ul className="list-disc list-inside">
                      <li>חוזק מכני גבוה</li>
                      <li>מחיר נמוך יחסית</li>
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="list-disc list-inside">
                      <li>נטייה לקורוזיה</li>
                      <li>משקל כבד</li>
                    </ul>
                  </td>
                  <td className="p-4">20-30 שנים</td>
                  <td className="p-4">₪₪</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* קטגוריות מוצרים */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-purple-700">ברזים חכמים</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>חיסכון במים עד 70%</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>בקרת טמפרטורה מדויקת</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>חיישני תנועה מתקדמים</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-purple-700">מערכות סינון</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>סינון ברמת מיקרון</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>הסרת כלור ומזהמים</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>תחזוקה מינימלית</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4 text-purple-700">מערכות חימום</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>חימום מים מיידי</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>יעילות אנרגטית גבוהה</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600">✓</span>
                  <span>בקרה דיגיטלית</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* מדריך עונתי */}
      <section id="seasonal-guide" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">מדריך עונתי לתחזוקת אינסטלציה בכרמיאל</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* חורף */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="text-4xl mb-4">❄️</div>
              <h3 className="text-xl font-bold text-blue-800 mb-4">חורף</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>בידוד צנרת חיצונית למניעת קפיאה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>בדיקת תקינות דוד השמש</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>ניקוי מרזבים ותעלות ניקוז</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>בדיקת אטימות חלונות וגג</span>
                </li>
              </ul>
            </div>

            {/* אביב */}
            <div className="bg-green-50 rounded-xl p-6">
              <div className="text-4xl mb-4">🌸</div>
              <h3 className="text-xl font-bold text-green-800 mb-4">אביב</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>ניקוי מסנני מים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>בדיקת מערכת השקיה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>טיפול במשאבות מים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>ניקוי יסודי של מרזבים</span>
                </li>
              </ul>
            </div>

            {/* קיץ */}
            <div className="bg-yellow-50 rounded-xl p-6">
              <div className="text-4xl mb-4">☀️</div>
              <h3 className="text-xl font-bold text-yellow-800 mb-4">קיץ</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>בדיקת יעילות מזגנים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>כיוון מערכות השקיה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>ניקוי קולטי שמש</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1">•</span>
                  <span>בדיקת לחץ מים</span>
                </li>
              </ul>
            </div>

            {/* סתיו */}
            <div className="bg-orange-50 rounded-xl p-6">
              <div className="text-4xl mb-4">🍂</div>
              <h3 className="text-xl font-bold text-orange-800 mb-4">סתיו</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>הכנה לחורף</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>בדיקת מערכת חימום</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>ניקוי מרזבים מעלים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-600 mt-1">•</span>
                  <span>בדיקת בידוד צנרת</span>
                </li>
              </ul>
            </div>
          </div>

          {/* טיפים כלליים */}
          <div className="mt-12 bg-gray-50 rounded-xl p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">טיפים לתחזוקה שוטפת בכל עונות השנה</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>בדיקת נזילות חודשית</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>ניקוי סיפונים תקופתי</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>בדיקת תקינות ברזים</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>ניטור צריכת מים</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>תחזוקת מסנני מים</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-blue-600">✓</span>
                  <span>בדיקת לחץ מים</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* חדשנות באינסטלציה */}
      <section id="innovation" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">חדשנות וטכנולוגיה באינסטלציה</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* מערכות חכמות */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-4 text-blue-700">מערכות חכמות</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>ניטור צריכת מים בזמן אמת</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>התראות על נזילות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>שליטה מרחוק במערכות</span>
                </li>
              </ul>
            </div>

            {/* טכנולוגיות חיסכון */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">💧</div>
              <h3 className="text-xl font-bold mb-4 text-blue-700">טכנולוגיות חיסכון</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>ברזים אלקטרוניים חסכוניים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>מערכות מחזור מים אפורים</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>חימום מים סולארי מתקדם</span>
                </li>
              </ul>
            </div>

            {/* פתרונות אקולוגיים */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold mb-4 text-blue-700">פתרונות אקולוגיים</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>מערכות טיהור מים טבעיות</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>חומרים ידידותיים לסביבה</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>מערכות השקיה חכמות</span>
                </li>
              </ul>
            </div>
          </div>

          {/* יתרונות הטכנולוגיה */}
          <div className="bg-blue-100 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">היתרונות של טכנולוגיה חדשנית באינסטלציה</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-bold text-blue-800 mb-4">חיסכון ויעילות</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-600">✓</span>
                    <span>חיסכון של עד 50% בצריכת המים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-600">✓</span>
                    <span>הפחתת עלויות אנרגיה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-600">✓</span>
                    <span>זיהוי מוקדם של בעיות</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-800 mb-4">נוחות ובטיחות</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-600">✓</span>
                    <span>שליטה מלאה דרך הסמארטפון</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-600">✓</span>
                    <span>התראות בזמן אמת</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-600">✓</span>
                    <span>מניעת נזקי מים</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לכרמיאל</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/maalot" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור במעלות תרשיחא</span>
            </Link>
            <Link href="/plumbing/areas/akko" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בעכו</span>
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
            <Link href="/blog/plumbing/fix-leaking-faucet" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">תיקון ברז דולף: מדריך מקיף לאיתור וטיפול בנזילות</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
            <Link href="/blog/plumbing/hidden-toilet-leaks" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">הנזילה השקטה: פתרונות לאיתור נזילות בניאגרה סמויה ומרחפת</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
