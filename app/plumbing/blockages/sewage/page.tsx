import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'פתיחת סתימות ביוב | שירות מקצועי 24/7 | אשף האינסטלציה',
  description: 'שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים עם ציוד מתקדם, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה. התקשרו עכשיו 052-4516082',
  keywords: ['פתיחת סתימות ביוב', 'שחרור סתימות', 'אינסטלטור מומחה', 'פתיחת סתימות מקצועי', 'שירותי ביוב', 'תיקון סתימות', 'ביובית', 'פתיחת סתימות בלחץ מים'],
  openGraph: {
    title: 'פתיחת סתימות ביוב | שירות מקצועי 24/7',
    description: 'שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים, ציוד מתקדם והגעה מהירה',
    url: 'https://ashaf-inst.co.il/plumbing/blockages/sewage',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
  },
};

export default function SewageBlockagePage() {
  const pageData = {
    seoData: {
      title: 'פתיחת סתימות ביוב | שירות מקצועי 24/7',
      description: 'שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים עם ציוד מתקדם, הגעה תוך 30 דקות',
      keywords: ['פתיחת סתימות ביוב', 'שחרור סתימות', 'אינסטלטור מומחה'],
      openGraph: {
        title: 'פתיחת סתימות ביוב | שירות מקצועי 24/7',
        description: 'שירות מקצועי לפתיחת סתימות ביוב 24/7',
        url: 'https://ashaf-d.com/plumbing/blockages/sewage',
        type: 'website',
        locale: 'he_IL',
        site_name: 'אשף האינסטלציה',
      },
    },
    schemaData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'פתיחת סתימות ביוב - אשף האינסטלציה',
      description: 'שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים עם ציוד מתקדם',
      provider: {
        '@type': 'LocalBusiness',
        name: 'אשף האינסטלציה',
        image: 'https://ashaf-inst.co.il/images/logo.png',
        telephone: '052-4516082',
        priceRange: '₪₪',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'חיפה והקריות',
          addressRegion: 'חיפה',
          addressCountry: 'IL',
        },
      },
      areaServed: [
        {
          '@type': 'City',
          name: 'חיפה',
          sameAs: 'https://www.wikidata.org/wiki/Q41782',
        },
        {
          '@type': 'City',
          name: 'קריות',
          sameAs: 'https://www.wikidata.org/wiki/Q1153924',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'שירותי פתיחת סתימות ביוב',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'פתיחת סתימות ביוב',
              description: 'שירות מקצועי לפתיחת סתימות ביוב כולל שימוש בציוד מתקדם',
            },
          },
        ],
      },
    },
    heroData: {
      title: 'פתיחת סתימות ביוב מקצועית',
      subtitle: 'שירות 24/7 עם הגעה תוך 30 דקות',
      description: 'צוות מומחים מקצועי עם ציוד מתקדם לפתיחת כל סוגי הסתימות בביוב. עבודה מהירה, נקייה ואיכותית עם אחריות מלאה.',
      mainImage: {
        src: '/images/sewage-blockage-hero.jpg',
        alt: 'פתיחת סתימות ביוב מקצועית',
      },
      breadcrumbs: [
        { label: 'דף הבית', href: '/' },
        { label: 'שירותי אינסטלציה', href: '/plumbing' },
        { label: 'פתיחת סתימות', href: '/plumbing/blockages' },
        { label: 'פתיחת סתימות ביוב', href: '/plumbing/blockages/sewage' },
      ],
    },
    expertData: {
      title: 'המומחים לפתיחת סתימות ביוב',
      subtitle: 'ניסיון של שנים בטיפול בכל סוגי הסתימות',
      description: 'צוות המומחים שלנו מצויד בידע, ניסיון וטכנולוגיה מתקדמת לטיפול בכל סוגי הסתימות בביוב',
      image: {
        src: '/images/expert-plumber.jpg',
        alt: 'אינסטלטור מומחה בפתיחת סתימות',
      },
      stats: [
        { value: '15+', label: 'שנות ניסיון', icon: '🏆' },
        { value: '24/7', label: 'זמינות', icon: '⏰' },
        { value: '30', label: 'דקות הגעה', icon: '🚗' },
      ],
      features: [
        { title: 'ציוד מתקדם', description: 'שימוש בטכנולוגיה חדישה' },
        { title: 'מחיר הוגן', description: 'תמחור שקוף ללא הפתעות' },
      ],
    },
    navigationData: [
      { id: 'about', label: 'מידע על סתימות', href: '#about' },
      { id: 'signs', label: 'זיהוי סתימות', href: '#signs' },
      { id: 'methods', label: 'שיטות טיפול', href: '#methods' },
      { id: 'comparison', label: 'השוואת שיטות', href: '#comparison' },
      { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
      { id: 'regulations', label: 'תקנות ותקנים', href: '#regulations' },
      { id: 'advantages', label: 'יתרונות השירות', href: '#advantages' },
      { id: 'process', label: 'תהליך העבודה', href: '#process' },
      { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
      { id: 'prevention', label: 'טיפים למניעה', href: '#prevention' },
      { id: 'safety', label: 'מדריך בטיחות', href: '#safety' },
      { id: 'roi', label: 'חיסכון כלכלי', href: '#roi' },
      { id: 'contact', label: 'צור קשר', href: '#contact' },
    ],
    mainTitleData: {
      title: 'פתיחת סתימות ביוב מקצועית',
      subtitle: 'שירות מהיר ואיכותי 24/7',
      description: 'אנחנו מספקים שירות מקצועי לפתיחת סתימות ביוב בכל שעות היממה. הצוות שלנו מצויד בציוד המתקדם ביותר ומגיע אליכם תוך 30 דקות.',
    },
  };

  return (
    <PlumberLayout {...pageData}>
      {/* תוכן עשיר לקידום */}
      <div className="space-y-12 md:space-y-16 lg:space-y-20">
        {/* סקשן 1: מידע מקיף על סתימות ביוב */}
        <section id="about" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            סתימות ביוב - כל מה שצריך לדעת
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                סתימות ביוב הן בעיה נפוצה שיכולה להופיע בכל בית או עסק. הן נגרמות ממגוון סיבות, החל מהצטברות של שומנים וחומרים אורגניים, ועד לחדירת שורשים וקריסת צנרת.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-500">✓</span>
                  טיפול מהיר ומקצועי בכל סוגי הסתימות
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-500">✓</span>
                  שימוש בטכנולוגיה מתקדמת
                </li>
                <li className="flex items-center gap-2 text-gray-700">
                  <span className="text-blue-500">✓</span>
                  צוות מיומן עם ניסיון רב
                </li>
              </ul>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image
                src="/images/sewage-info.jpg"
                alt="טיפול בסתימות ביוב"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* סקשן 2: סימנים לסתימות ביוב */}
        <section id="signs" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            איך מזהים סתימה בביוב?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'מים עומדים',
                description: 'מים שאינם מתנקזים או מתנקזים לאט מאוד',
                icon: '💧',
              },
              {
                title: 'ריחות רעים',
                description: 'ריחות ביוב חזקים מהכיורים או האסלות',
                icon: '👃',
              },
              {
                title: 'רעשים מוזרים',
                description: 'קולות בעבוע או גרגור מהצנרת',
                icon: '👂',
              },
              {
                title: 'הצפות',
                description: 'מים שעולים באסלה או בכיורים',
                icon: '🌊',
              },
              {
                title: 'ניקוז איטי',
                description: 'זמן ארוך יותר מהרגיל לניקוז המים',
                icon: '⏱️',
              },
              {
                title: 'בעיות בכל הבית',
                description: 'בעיות ניקוז במספר נקודות במקביל',
                icon: '🏠',
              },
            ].map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-2">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 3: שיטות טיפול */}
        <section id="methods" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            שיטות מתקדמות לפתיחת סתימות
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-8">
              {[
                {
                  title: 'קפיץ מכני מקצועי',
                  description: 'שיטה יעילה לסתימות בצנרת ביתית ומסחרית קלה',
                  icon: '🔧',
                  pros: ['מחיר נמוך יחסית', 'יעיל לסתימות קלות', 'לא פוגע בצנרת', 'מתאים למרבית סוגי הצנרת'],
                  cons: ['לא יעיל לסתימות קשות', 'מוגבל באורך הצנרת', 'עלול להיתקע בצנרת ישנה'],
                  bestFor: ['סתימות בכיור המטבח', 'סתימות באמבטיה', 'צנרת בקוטר סטנדרטי'],
                  price: 'החל מ-200 ₪',
                },
                {
                  title: 'לחץ מים גבוה',
                  description: 'טכנולוגיה מתקדמת המשתמשת בלחץ מים חזק לפתיחת סתימות קשות',
                  icon: '💨',
                  pros: ['יעיל מאוד לסתימות קשות', 'מנקה את הצנרת ביסודיות', 'מונע סתימות עתידיות', 'מתאים לצנרת ארוכה'],
                  cons: ['יקר יותר', 'עלול להזיק לצנרת ישנה', 'דורש גישה נוחה לצנרת'],
                  bestFor: ['סתימות קשות בביוב', 'צנרת ראשית', 'הצטברות משקעים'],
                  price: 'החל מ-400 ₪',
                },
                {
                  title: 'שטיפה בלחץ משולבת',
                  description: 'שילוב של לחץ מים וחומרים מיוחדים לניקוי יסודי',
                  icon: '🚿',
                  pros: ['ניקוי יסודי ומקיף', 'מטפל גם בשומנים', 'אפקט ארוך טווח', 'ידידותי לסביבה'],
                  cons: ['דורש זמן ארוך יותר', 'עלות גבוהה יחסית', 'לא מתאים לכל סוגי הצנרת'],
                  bestFor: ['מסעדות ועסקי מזון', 'בתים עם היסטוריה של סתימות', 'צנרת עם הצטברות שומנים'],
                  price: 'החל מ-600 ₪',
                },
                {
                  title: 'ביובית מקצועית',
                  description: 'פתרון מקיף לבעיות ביוב מורכבות עם ציוד מתקדם',
                  icon: '🚛',
                  pros: ['פתרון לכל סוגי הסתימות', 'מתאים למערכות גדולות', 'כולל צילום וידאו', 'טיפול שורש בבעיה'],
                  cons: ['העלות הגבוהה ביותר', 'דורש גישה לרכב גדול', 'לא תמיד נדרש לסתימות פשוטות'],
                  bestFor: ['בניינים משותפים', 'מערכות ביוב מורכבות', 'סתימות חוזרות ונשנות'],
                  price: 'החל מ-1000 ₪',
                },
              ].map((method, index) => (
                <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{method.icon}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-gray-900 mb-2">{method.title}</h3>
                      <p className="text-gray-600 mb-4">{method.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-bold text-green-600 mb-2">יתרונות</h4>
                          <ul className="space-y-1">
                            {method.pros.map((pro, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                <span className="text-green-500">✓</span>
                                {pro}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold text-red-600 mb-2">חסרונות</h4>
                          <ul className="space-y-1">
                            {method.cons.map((con, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                <span className="text-red-500">•</span>
                                {con}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="bg-blue-50 rounded-lg p-4">
                        <h4 className="font-bold text-blue-900 mb-2">מתאים במיוחד ל:</h4>
                        <ul className="space-y-1">
                          {method.bestFor.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                              <span className="text-blue-500">•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-3 text-right">
                          <span className="font-bold text-blue-900">{method.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 shadow-md">
                <h3 className="font-bold text-xl text-gray-900 mb-4">איך בוחרים את השיטה המתאימה?</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: 'מיקום הסתימה',
                      description: 'ככל שהסתימה עמוקה יותר, נדרשת שיטה מתקדמת יותר',
                      icon: '📍'
                    },
                    {
                      title: 'חומרת הסתימה',
                      description: 'סתימה קלה יכולה להיפתר בשיטות פשוטות, סתימה קשה דורשת טיפול מקיף',
                      icon: '📊'
                    },
                    {
                      title: 'סוג הצנרת',
                      description: 'צנרת ישנה דורשת טיפול עדין יותר, צנרת חדשה מתאימה לכל השיטות',
                      icon: '🔧'
                    },
                    {
                      title: 'תדירות הבעיה',
                      description: 'סתימות חוזרות מצריכות פתרון מקיף יותר וטיפול שורש',
                      icon: '🔄'
                    }
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative h-[300px] rounded-xl overflow-hidden">
                <Image
                  src="/images/advanced-tools.jpg"
                  alt="ציוד מתקדם לפתיחת סתימות"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="bg-yellow-50 rounded-xl p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  טיפ מקצועי
                </h3>
                <p className="text-gray-700">
                  לפני בחירת השיטה, מומלץ לבצע צילום וידאו של הצנרת. זה יכול לחסוך זמן וכסף על ידי זיהוי מדויק של הבעיה והתאמת הפתרון המיטבי.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן חדש: השוואת שיטות טיפול */}
        <section id="comparison" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            השוואת שיטות לפתיחת סתימות
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="p-4 text-right border-l border-blue-800">שיטת טיפול</th>
                  <th className="p-4 text-center border-l border-blue-800">יעילות</th>
                  <th className="p-4 text-center border-l border-blue-800">זמן טיפול</th>
                  <th className="p-4 text-center border-l border-blue-800">מחיר יחסי</th>
                  <th className="p-4 text-center">מתאים במיוחד ל</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    method: 'קפיץ מכני',
                    efficiency: 'בינונית',
                    time: '30-60 דקות',
                    price: '₪',
                    bestFor: 'סתימות קלות בכיורים ואסלות',
                  },
                  {
                    method: 'לחץ מים',
                    efficiency: 'גבוהה',
                    time: '60-90 דקות',
                    price: '₪₪',
                    bestFor: 'סתימות קשות וצנרת ראשית',
                  },
                  {
                    method: 'ביובית',
                    efficiency: 'גבוהה מאוד',
                    time: '90-120 דקות',
                    price: '₪₪₪',
                    bestFor: 'בעיות מורכבות ומערכות גדולות',
                  },
                  {
                    method: 'שטיפה כימית',
                    efficiency: 'בינונית-גבוהה',
                    time: '30-45 דקות',
                    price: '₪₪',
                    bestFor: 'הצטברות שומנים וחומרים אורגניים',
                  },
                ].map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                    <td className="p-4 border-l border-gray-200 font-medium">{row.method}</td>
                    <td className="p-4 border-l border-gray-200 text-center">{row.efficiency}</td>
                    <td className="p-4 border-l border-gray-200 text-center">{row.time}</td>
                    <td className="p-4 border-l border-gray-200 text-center">{row.price}</td>
                    <td className="p-4 text-center">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-4 text-center">
            * המחירים והזמנים המוצגים הם הערכה בלבד ועשויים להשתנות בהתאם למורכבות העבודה
          </p>
        </section>

        {/* סקשן חדש: מדריך חירום */}
        <section id="emergency" className="bg-red-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="text-4xl">🚨</span>
              <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-8">
                מדריך חירום: מה עושים במקרה של הצפת ביוב?
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <h3 className="font-bold text-red-600 mb-3 flex items-center gap-2">
                    <span className="text-xl">1️⃣</span>
                    פעולות מיידיות
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">⚡</span>
                      סגרו מיד את ברז המים הראשי
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">⚡</span>
                      נתקו חשמל באזור המוצף
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">⚡</span>
                      פנו את האזור מאנשים וחפצים
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-md">
                  <h3 className="font-bold text-red-600 mb-3 flex items-center gap-2">
                    <span className="text-xl">2️⃣</span>
                    צעדי בטיחות
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">🛡️</span>
                      הימנעו ממגע עם המים
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">🛡️</span>
                      אווררו את המקום
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">🛡️</span>
                      הרחיקו ילדים וחיות מחמד
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <h3 className="font-bold text-red-600 mb-3 flex items-center gap-2">
                    <span className="text-xl">3️⃣</span>
                    התקשרו למומחים
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">📞</span>
                      שירות 24/7 זמין עבורכם
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">📞</span>
                      הגעה תוך 30 דקות
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">📞</span>
                      צוות מקצועי ומיומן
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-4 shadow-md">
                  <h3 className="font-bold text-red-600 mb-3 flex items-center gap-2">
                    <span className="text-xl">4️⃣</span>
                    לאחר הטיפול
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">✨</span>
                      חיטוי וניקוי יסודי
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">✨</span>
                      בדיקת נזקים אפשריים
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">✨</span>
                      המלצות למניעה בעתיד
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-red-100 rounded-xl">
              <p className="text-red-800 font-bold text-center">
                במקרה חירום התקשרו: 052-4516082
              </p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך רגולציה */}
        <section id="regulations" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            תקנות ותקנים בתחום הביוב
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📜</span>
                  תקנות עיקריות
                </h3>
                <ul className="space-y-3">
                  {[
                    'חוק המים התשי"ט-1959',
                    'תקנות המים (מניעת זיהום מים)',
                    'חוק תאגידי מים וביוב',
                    'תקנות התכנון והבנייה',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-500">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🏢</span>
                  גופים מפקחים
                </h3>
                <ul className="space-y-3">
                  {[
                    'רשות המים הממשלתית',
                    'המשרד להגנת הסביבה',
                    'תאגידי המים והביוב',
                    'הרשויות המקומיות',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-500">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-4">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  תקנים מחייבים
                </h3>
                <ul className="space-y-3">
                  {[
                    'ת"י 1205 - מתקני תברואה',
                    'ת"י 349 - צינורות פלדה',
                    'ת"י 884 - צינורות פלסטיק',
                    'ת"י 4476 - מערכות נקזים',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <span className="text-blue-500">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  למה זה חשוב?
                </h3>
                <ul className="space-y-3">
                  {[
                    'הבטחת איכות העבודה',
                    'שמירה על בריאות הציבור',
                    'הגנה על הסביבה',
                    'מניעת נזקים עתידיים',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <span>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 4: יתרונות השירות */}
        <section id="advantages" className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-6 md:p-8 shadow-lg text-white">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-8">
            למה לבחור בשירות שלנו?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* יתרונות עיקריים */}
            <div className="space-y-6">
              {[
                {
                  title: 'זמינות 24/7',
                  description: 'צוות מקצועי זמין עבורכם בכל שעה, כולל שבתות וחגים',
                  icon: '⏰',
                  stats: [
                    { value: '30', unit: 'דקות', label: 'זמן הגעה ממוצע' },
                    { value: '98%', unit: '', label: 'מהלקוחות קיבלו שירות תוך שעה' }
                  ]
                },
                {
                  title: 'צוות מקצועי ומנוסה',
                  description: 'אנשי מקצוע מוסמכים עם ניסיון של שנים בתחום',
                  icon: '👨‍🔧',
                  stats: [
                    { value: '15+', unit: 'שנות', label: 'ניסיון בתחום' },
                    { value: '1000+', unit: '', label: 'לקוחות מרוצים' }
                  ]
                },
                {
                  title: 'ציוד מתקדם',
                  description: 'שימוש בטכנולוגיה חדישה לאיתור ופתיחת סתימות',
                  icon: '🛠️',
                  stats: [
                    { value: '99%', unit: '', label: 'הצלחה בטיפול בסתימות' },
                    { value: '100%', unit: '', label: 'ציוד מקצועי ומתקדם' }
                  ]
                }
              ].map((advantage, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{advantage.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                      <p className="text-blue-100 mb-4">{advantage.description}</p>
                      <div className="grid grid-cols-2 gap-4">
                        {advantage.stats.map((stat, idx) => (
                          <div key={idx} className="bg-white/5 rounded-lg p-3">
                            <div className="text-2xl font-bold text-blue-300">{stat.value}</div>
                            <div className="text-sm text-blue-100">
                              {stat.unit} {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* חוות דעת ואחריות */}
            <div className="space-y-6">
              {/* חוות דעת לקוחות */}
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">⭐</span>
                  חוות דעת לקוחות
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      name: 'דני כהן',
                      location: 'חיפה',
                      rating: 5,
                      text: 'הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. מומלץ בחום!'
                    },
                    {
                      name: 'מירי לוי',
                      location: 'קריות',
                      rating: 5,
                      text: 'שירות מעולה, מחיר הוגן ועבודה נקייה. אשמח להמליץ לכל מי שצריך.'
                    }
                  ].map((review, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-medium">{review.name}</div>
                          <div className="text-sm text-blue-200">{review.location}</div>
                        </div>
                        <div className="text-yellow-400">{'★'.repeat(review.rating)}</div>
                      </div>
                      <p className="text-sm text-blue-100">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* תעודות והסמכות */}
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🏆</span>
                  תעודות והסמכות
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: 'רישיון קבלן רשום', icon: '📜' },
                    { title: 'תו תקן ISO 9001', icon: '✅' },
                    { title: 'אישור משרד הבריאות', icon: '🏥' },
                    { title: 'חבר בארגון האינסטלטורים', icon: '🤝' }
                  ].map((cert, idx) => (
                    <div key={idx} className="bg-white/5 rounded-lg p-3 flex items-center gap-2">
                      <span className="text-2xl">{cert.icon}</span>
                      <span className="text-sm">{cert.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* אחריות ומחיר */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">💎</span>
                  אחריות ומחיר
                </h3>
                <ul className="space-y-3">
                  {[
                    'אחריות מלאה על כל עבודה',
                    'מחירון שקוף וברור',
                    'אפשרות לתשלומים ללא ריבית',
                    'החזר כספי במקרה של אי שביעות רצון'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-blue-300">✓</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 p-3 bg-white/10 rounded-lg text-center">
                  <p className="text-sm text-blue-100">
                    מחירים החל מ-200 ₪ | הצעת מחיר מדויקת לאחר בדיקה
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 5: תהליך העבודה */}
        <section id="process" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            תהליך הטיפול בסתימות ביוב
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '1',
                title: 'יצירת קשר',
                description: 'התקשרו אלינו ותארו את הבעיה',
                icon: '📞',
              },
              {
                step: '2',
                title: 'אבחון',
                description: 'בדיקה מקצועית של הסתימה',
                icon: '🔍',
              },
              {
                step: '3',
                title: 'טיפול',
                description: 'שימוש בשיטה המתאימה ביותר',
                icon: '🛠️',
              },
              {
                step: '4',
                title: 'בדיקה',
                description: 'וידוא שהבעיה נפתרה לחלוטין',
                icon: '✅',
              },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-blue-50 rounded-xl p-4 text-center h-full">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    {step.step}
                  </div>
                  <div className="text-4xl mb-3">{step.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 text-blue-300 text-4xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* סקשן 6: שאלות נפוצות */}
        <section id="faq" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            שאלות נפוצות
          </h2>

          <div className="space-y-8">
            {[
              {
                category: 'זמנים ועלויות',
                icon: '⏰',
                questions: [
                  {
                    q: 'כמה זמן לוקח לפתוח סתימה?',
                    a: 'זמן הטיפול משתנה בהתאם לסוג הסתימה ומיקומה. סתימה פשוטה בכיור יכולה להיפתר תוך 30-60 דקות. סתימה מורכבת בצנרת הראשית עשויה לקחת 2-3 שעות. בכל מקרה, אנחנו מגיעים תוך 30 דקות מהקריאה.',
                  },
                  {
                    q: 'מה העלות של פתיחת סתימה?',
                    a: 'המחיר מתחיל מ-200 ₪ לסתימה פשוטה ועשוי להגיע ל-1000 ₪ במקרים מורכבים הדורשים ביובית. אנחנו מספקים הצעת מחיר מדויקת לאחר בדיקה ראשונית, ללא התחייבות.',
                  },
                  {
                    q: 'האם יש תוספת מחיר בלילה או בסופי שבוע?',
                    a: 'כן, קיימת תוספת של 25% על קריאות בין השעות 20:00-07:00 ובסופי שבוע. במקרי חירום, נגיע במהירות בכל שעה.',
                  }
                ]
              },
              {
                category: 'שירות ואחריות',
                icon: '🛡️',
                questions: [
                  {
                    q: 'האם יש אחריות על העבודה?',
                    a: 'כן, אנחנו מספקים אחריות מלאה על כל עבודה למשך 3 חודשים. במקרה של בעיה חוזרת באותו מקום, נגיע לטפל ללא עלות נוספת.',
                  },
                  {
                    q: 'האם אתם עובדים בכל הארץ?',
                    a: 'אנחנו מתמקדים באזור חיפה והקריות כדי להבטיח הגעה מהירה. לאזורים מרוחקים יותר תיתכן תוספת נסיעה.',
                  },
                  {
                    q: 'האם אתם מטפלים גם בסתימות בבניינים משותפים?',
                    a: 'כן, יש לנו ניסיון רב בטיפול בסתימות בבניינים משותפים. אנחנו מתאמים מול ועד הבית ומטפלים בכל סוגי הסתימות במערכת המשותפת.',
                  }
                ]
              },
              {
                category: 'טכני ומקצועי',
                icon: '🔧',
                questions: [
                  {
                    q: 'איך אדע אם הסתימה דורשת ביובית?',
                    a: 'סתימה שחוזרת על עצמה, מערבת מספר נקודות ניקוז, או מלווה בריחות חזקים - בדרך כלל דורשת טיפול עם ביובית. נבצע בדיקה מקצועית ונמליץ על הפתרון המתאים.',
                  },
                  {
                    q: 'האם אתם משתמשים בחומרים כימיים?',
                    a: 'אנחנו משתדלים להימנע משימוש בחומרים כימיים חזקים ומעדיפים שיטות מכניות וידידותיות לסביבה. במקרים מסוימים נשתמש בחומרים מקצועיים בטוחים לצנרת.',
                  },
                  {
                    q: 'מה קורה אם הצנרת ישנה או פגומה?',
                    a: 'לפני כל טיפול אנחנו בודקים את מצב הצנרת. אם נזהה בעיות מבניות, נמליץ על הפתרון הבטוח ביותר ונסביר את כל האפשרויות לפני הטיפול.',
                  }
                ]
              },
              {
                category: 'מניעה ותחזוקה',
                icon: '🔄',
                questions: [
                  {
                    q: 'כמה פעמים בשנה מומלץ לבצע ניקוי יזום?',
                    a: 'לבתים פרטיים מומלץ ניקוי יזום פעם בשנה. למסעדות ועסקי מזון מומלץ כל 3-4 חודשים. לבניינים משותפים מומלץ פעמיים בשנה.',
                  },
                  {
                    q: 'האם אתם מציעים חוזה תחזוקה שנתי?',
                    a: 'כן, אנחנו מציעים חוזי תחזוקה שנתיים הכוללים בדיקות תקופתיות, ניקוי מונע והנחה על קריאות חירום. נשמח להתאים חבילה לצרכים שלכם.',
                  },
                  {
                    q: 'איך אפשר למנוע סתימות חוזרות?',
                    a: 'מלבד תחזוקה שוטפת, אנחנו ממליצים על התקנת מסננים בכיורים, הימנעות מהשלכת שומנים ומוצרי היגיינה לאסלה, ושטיפה קבועה עם מים חמים.',
                  }
                ]
              }
            ].map((category, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                  <span className="text-2xl">{category.icon}</span>
                  {category.category}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {category.questions.map((faq, index) => (
                    <div key={index} className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                      <h4 className="font-bold text-gray-900 mb-2">{faq.q}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-xl text-center">
            <p className="text-gray-700">
              יש לכם שאלה שלא מופיעה כאן? <br />
              <a href="tel:052-4516082" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
                התקשרו אלינו עכשיו
              </a>
              {' '}ונשמח לעזור!
            </p>
          </div>
        </section>

        {/* סקשן 7: טיפים למניעה */}
        <section id="prevention" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            טיפים למניעת סתימות ביוב
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <ul className="space-y-3">
                {[
                  'הימנעו מהשלכת שאריות מזון לכיור',
                  'אל תשליכו מגבונים לאסלה',
                  'התקינו מסננים בכיורים',
                  'בצעו ניקוי תקופתי של הצנרת',
                  'הימנעו משפיכת שמנים וגריז לכיור',
                  'שימרו על תחזוקה שוטפת',
                ].map((tip, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="text-blue-500 text-xl">✓</span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <Image
                src="/images/prevention-tips.jpg"
                alt="טיפים למניעת סתימות"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* סקשן חדש: מדריך בטיחות */}
        <section id="safety" className="bg-yellow-50 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-8">
              <span className="text-4xl">⚠️</span>
              <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
                מדריך בטיחות לטיפול בבעיות ביוב
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md border-r-4 border-yellow-400">
                  <h3 className="font-bold text-xl text-gray-900 mb-4">ציוד מגן אישי חובה</h3>
                  <ul className="space-y-3">
                    {[
                      { text: 'כפפות גומי עמידות', icon: '🧤' },
                      { text: 'משקפי מגן', icon: '👓' },
                      { text: 'מגפי בטיחות', icon: '👢' },
                      { text: 'מסכת נשימה', icon: '😷' },
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="text-gray-700">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md border-r-4 border-red-400">
                  <h3 className="font-bold text-xl text-gray-900 mb-4">סכנות עיקריות</h3>
                  <ul className="space-y-3">
                    {[
                      { text: 'גזים רעילים', icon: '☠️' },
                      { text: 'חומרים מסוכנים', icon: '⚠️' },
                      { text: 'סכנת החלקה', icon: '🚫' },
                      { text: 'זיהומים וחיידקים', icon: '🦠' },
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="text-gray-700">{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-md border-r-4 border-green-400">
                  <h3 className="font-bold text-xl text-gray-900 mb-4">כללי בטיחות חשובים</h3>
                  <ul className="space-y-3">
                    {[
                      'אוורור מתאים של אזור העבודה',
                      'שימוש בציוד תקני בלבד',
                      'עבודה בזוגות במקרה הצורך',
                      'הכרת נהלי חירום',
                      'בדיקת ציוד לפני השימוש',
                    ].map((rule, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <span className="text-green-500 font-bold">✓</span>
                        <span className="text-gray-700">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
                  <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                    <span className="text-2xl">💡</span>
                    זכרו תמיד
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'בטיחות קודמת לכל',
                      'עדיף למנוע מאשר לטפל',
                      'במקרה של ספק - התייעצו',
                      'אין קיצורי דרך בבטיחות',
                    ].map((tip, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span>•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-yellow-100 rounded-xl text-center">
              <p className="text-yellow-800 font-bold">
                במקרה חירום או ספק - התקשרו מיד למומחים: 052-4516082
              </p>
            </div>
          </div>
        </section>

        {/* סקשן חדש: חישוב ROI */}
        <section id="roi" className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">
            החיסכון הכלכלי בטיפול מונע
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  עלויות נזקי סתימות
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      item: 'תיקון נזקי הצפה',
                      cost: '5,000-15,000 ₪',
                      details: 'כולל החלפת ריצוף ותיקוני רטיבות',
                    },
                    {
                      item: 'החלפת צנרת פגומה',
                      cost: '3,000-8,000 ₪',
                      details: 'במקרה של נזק מתמשך לצנרת',
                    },
                    {
                      item: 'טיפול בעובש',
                      cost: '2,000-4,000 ₪',
                      details: 'כולל איתור וטיפול בנזקי רטיבות',
                    },
                  ].map((cost, index) => (
                    <li key={index} className="border-b border-gray-100 pb-4">
                      <div className="flex justify-between items-start">
                        <span className="font-medium text-gray-900">{cost.item}</span>
                        <span className="text-red-600 font-bold">{cost.cost}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{cost.details}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-green-600 rounded-xl p-6 text-white">
                <h3 className="font-bold text-xl mb-4">חיסכון שנתי פוטנציאלי</h3>
                <div className="text-4xl font-bold mb-2">
                  עד 20,000 ₪
                </div>
                <p className="text-green-100">
                  באמצעות תחזוקה מונעת וטיפול מקצועי
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📊</span>
                  השוואת עלויות
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">טיפול מונע</h4>
                    <div className="bg-gray-100 rounded-full h-4 overflow-hidden">
                      <div className="bg-green-500 h-full w-1/4" />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      כ-1,000 ₪ לשנה
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">טיפול בנזקים</h4>
                    <div className="bg-gray-100 rounded-full h-4 overflow-hidden">
                      <div className="bg-red-500 h-full w-full" />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      5,000-20,000 ₪ למקרה
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="font-bold text-xl text-gray-900 mb-4">יתרונות נוספים</h3>
                <ul className="space-y-3">
                  {[
                    {
                      title: 'מניעת נזקים עתידיים',
                      description: 'חיסכון בעלויות תיקון והחלפה',
                    },
                    {
                      title: 'שמירה על ערך הנכס',
                      description: 'מניעת ירידת ערך עקב נזקי רטיבות',
                    },
                    {
                      title: 'חיסכון בזמן',
                      description: 'מניעת הפרעות לשגרת החיים',
                    },
                    {
                      title: 'שקט נפשי',
                      description: 'ביטחון במערכת האינסטלציה',
                    },
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-green-500 mt-1">✓</span>
                      <div>
                        <h4 className="font-medium text-gray-900">{benefit.title}</h4>
                        <p className="text-sm text-gray-600">{benefit.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* סקשן 8: קריאה לפעולה */}
        <section id="contact" className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 md:p-12 shadow-lg text-white text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
            יש לכם סתימה בביוב?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            אל תחכו! צרו קשר עכשיו ונגיע תוך 30 דקות
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:052-4516082"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <span className="text-xl">📞</span>
              התקשרו עכשיו
            </a>
            <a
              href="#contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
            >
              <span className="text-xl">✉️</span>
              השאירו פרטים
            </a>
          </div>
        </section>
      </div>
    </PlumberLayout>
  );
}
