import PlumberLayout from '@/app/components/plumberlayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { ServiceInfo, PageMetadata } from '@/lib/metadata/types';
import FAQSchema from '@/app/components/FAQSchema';
import MidPageCTA from '@/app/components/MidPageCTA';

// Service Info
const serviceInfo: ServiceInfo = {
  id: "plumbing-services",
  name: "שירותי אינסטלציה",
  description: "שירותי אינסטלציה מקצועיים 24/7 בפריסה ארצית. מומחים בתיקון נזילות, החלפת צנרת, פתיחת סתימות ושירותי ביוב. התקשרו עכשיו לייעוץ חינם!",
  shortDescription: "שירותי אינסטלציה מקצועיים 24/7 בפריסה ארצית",
  features: [
    "תיקון נזילות מקצועי",
    "החלפת צנרת",
    "פתיחת סתימות",
    "שירותי ביוב",
    "שירות 24/7",
    "הגעה מהירה"
  ],
  benefits: [
    "מומחיות וניסיון רב",
    "זמינות מלאה",
    "מחירים הוגנים",
    "אחריות על העבודה",
    "שירות מקצועי"
  ],
  priceRange: "₪₪-₪₪₪",
  images: [
    {
      url: "/images/plumbing-services.jpg",
      width: 800,
      height: 600,
      alt: "שירותי אינסטלציה מקצועיים"
    }
  ]
};

// SEO Metadata
export const metadata = {
  title: 'אינסטלטור מקצועי בחיפה והצפון ✔️ מ-250 ₪ | 24/7 אשף האינסטלציה',
  description: 'אינסטלטור מקצועי בחיפה, הקריות והצפון ✔️ ביקור טכנאי מ-250 ₪ ✔️ 15+ שנות ניסיון ✔️ זמינות 24/7 ✔️ תיקון נזילות, סתימות והחלפת צנרת. התקשרו עכשיו!',
  keywords: [
    'אינסטלציה',
    'שירותי אינסטלציה',
    'תיקון נזילות',
    'החלפת צנרת',
    'פתיחת סתימות',
    'שירותי ביוב',
    'אינסטלטור מקצועי',
    'תיקון צנרת',
    'שירות 24/7',
    'אינסטלטור בחיפה',
    'אינסטלטור בקריות'
  ],
  alternates: {
    canonical: 'https://ashaf-d.com/plumbing',
  },
  openGraph: {
    title: 'אינסטלטור מקצועי בחיפה והצפון ✔️ מ-250 ₪ אשף האינסטלציה',
    description: 'אינסטלטור מקצועי בחיפה, הקריות והצפון ✔️ ביקור טכנאי מ-250 ₪ ✔️ 15+ שנות ניסיון ✔️ זמינות 24/7 ✔️ תיקון נזילות, סתימות והחלפת צנרת. התקשרו עכשיו!',
    url: 'https://ashaf-d.com/plumbing',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: serviceInfo.images
  },
  twitter: {
    card: 'summary_large_image',
    title: 'אינסטלטור מקצועי בחיפה והצפון ✔️ מ-250 ₪ אשף האינסטלציה',
    description: 'אינסטלטור מקצועי בחיפה, הקריות והצפון ✔️ ביקור טכנאי מ-250 ₪ ✔️ 15+ שנות ניסיון ✔️ זמינות 24/7 ✔️ תיקון נזילות, סתימות והחלפת צנרת. התקשרו עכשיו!',
  },
  schema: createServiceSchema(serviceInfo)
} satisfies PageMetadata;

export default function PlumbingPage() {
  // נתונים לתבנית
  const pageData = {
    seoData: {
      title: metadata.title,
      description: metadata.description,
      keywords: metadata.keywords,
      openGraph: {
        title: 'שירותי אינסטלציה מקצועיים | אשף האינסטלציה',
        description: serviceInfo.shortDescription || serviceInfo.description, // נוסיף ערך ברירת מחדל
        url: 'https://ashaf-d.com/plumbing',
        type: 'website',
        locale: 'he_IL',
        siteName: 'אשף האינסטלציה',
        images: serviceInfo.images
      },
      schema: metadata.schema
    },
    heroData: {
      title: 'שירותי אינסטלציה מקצועיים',
      subtitle: 'זמינות 24/7',
      description: 'צוות המומחים שלנו מספק פתרונות אינסטלציה מתקדמים ומקצועיים בפריסה ארצית. אנחנו כאן בשבילכם 24/7 לכל בעיית אינסטלציה.',
      mainImage: {
        src: '/images/plumbing-hero.jpg',
        alt: 'שירותי אינסטלציה מקצועיים'
      },
      breadcrumbs: [
        { label: 'דף הבית', href: '/' },
        { label: 'שירותי אינסטלציה', href: '/plumbing' }
      ]
    },
    expertData: {
      title: 'המומחים שלנו',
      subtitle: 'צוות מקצועי ומנוסה',
      description: 'הצוות שלנו מורכב ממומחי אינסטלציה מוסמכים עם שנים של ניסיון בתחום',
      image: {
        src: '/images/plumbing-expert.jpg',
        alt: 'צוות המומחים שלנו'
      },
      features: serviceInfo.features,
      benefits: serviceInfo.benefits
    },
    navigationData: [
      { id: 'services', label: 'שירותים מובילים', href: '#services' },
      { id: 'process', label: 'תהליך העבודה', href: '#process' },
      { id: 'special-services', label: 'שירותים מיוחדים', href: '#special-services' },
      { id: 'diy', label: 'מדריכי DIY', href: '#diy' },
      { id: 'materials', label: 'השוואת חומרים', href: '#materials' },
      { id: 'water-saving', label: 'חיסכון במים', href: '#water-saving' },
      { id: 'professional', label: 'מידע מקצועי', href: '#professional' },
      { id: 'green', label: 'אינסטלציה ירוקה', href: '#green' },
      { id: 'regulations', label: 'חוקים ותקנות', href: '#regulations' },
      { id: 'bathroom', label: 'שיפוץ אמבטיה', href: '#bathroom' }
    ],
    mainTitleData: {
      title: 'פתרונות אינסטלציה מתקדמים',
      subtitle: 'שירות מקצועי ואמין',
      description: 'אנחנו מספקים פתרונות אינסטלציה מתקדמים ומקצועיים לכל סוגי הבעיות. הצוות שלנו מוסמך ומנוסה, ואנחנו מתחייבים לאיכות ולשירות הטוב ביותר.'
    }
  };

  return (
    <PlumberLayout {...pageData}>
      {/* סקשן 1: שירותים מובילים */}
      <section id="services" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">השירותים המובילים שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'תיקון נזילות',
                description: 'איתור ותיקון נזילות מקצועי בכל מערכת האינסטלציה, כולל נזילות סמויות ונזילות בצנרת תת-קרקעית',
                features: [
                  'איתור נזילות בשיטות מתקדמות',
                  'תיקון ללא הרס מיותר',
                  'אחריות לשנה על התיקון'
                ],
                price: 'החל מ-200 ₪',
                arrivalTime: 'תוך שעה',
                icon: '💧'
              },
              {
                title: 'החלפת צנרת',
                description: 'החלפת צנרת ישנה בחדשה עם אחריות מלאה, שימוש בחומרים איכותיים העומדים בתקן הישראלי',
                features: [
                  'צנרת SP או פקסגול איכותית',
                  'עבודה מהירה ונקייה',
                  'אחריות ל-10 שנים'
                ],
                price: 'החל מ-1,500 ₪',
                arrivalTime: 'תיאום מראש',
                icon: '🔧'
              },
              {
                title: 'פתיחת סתימות',
                description: 'פתיחת סתימות מקצועית בכל חלקי הבית, שימוש בציוד מתקדם כולל מצלמה טרמית',
                features: [
                  'קבלת צילום וידאו של הסתימה',
                  'פתרון שורש הבעיה',
                  'המלצות למניעת סתימות'
                ],
                price: 'החל מ-250 ₪',
                arrivalTime: 'תוך 30 דקות',
                icon: '🚰'
              },
              {
                title: 'שירותי ביוב',
                description: 'טיפול מקצועי בבעיות ביוב ותשתיות, כולל שטיפת קווים בלחץ מים גבוה וצילום צנרת',
                features: [
                  'שטיפת קווים בלחץ',
                  'צילום צנרת מתקדם',
                  'פתרונות ארוכי טווח'
                ],
                price: 'החל מ-400 ₪',
                arrivalTime: 'תוך שעתיים',
                icon: '🏗️'
              },
              {
                title: 'התקנת מערכות',
                description: 'התקנת מערכות אינסטלציה חדשות, כולל מערכות חכמות לחיסכון במים וניטור צריכה',
                features: [
                  'מערכות חכמות לחיסכון',
                  'התקנה מקצועית',
                  'תכנון מותאם אישית'
                ],
                price: 'הצעת מחיר בהתאם לפרויקט',
                arrivalTime: 'תיאום מראש',
                icon: '⚡'
              },
              {
                title: 'שירות חירום',
                description: 'שירות חירום 24/7 לכל בעיית אינסטלציה, כולל שבתות וחגים, עם צוות זמין ומקצועי',
                features: [
                  'זמינות 24/7',
                  'הגעה מהירה',
                  'ציוד מקצועי'
                ],
                price: 'תוספת 50% בשעות חירום',
                arrivalTime: 'תוך 30 דקות',
                icon: '🚨'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>מחיר: {service.price}</span>
                    <span>זמן הגעה: {service.arrivalTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 2: למה לבחור בנו */}
      <section id="why-us" className="py-12 md:py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">למה לבחור באשף האינסטלציה?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'מקצועיות',
                description: 'צוות מוסמך עם ניסיון רב',
                icon: '🏆'
              },
              {
                title: 'זמינות 24/7',
                description: 'זמינים עבורכם בכל שעה',
                icon: '⏰'
              },
              {
                title: 'מחירים הוגנים',
                description: 'תמחור שקוף ללא הפתעות',
                icon: '💰'
              },
              {
                title: 'אחריות מלאה',
                description: 'אחריות על כל העבודות',
                icon: '✅'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 3: תהליך העבודה */}
      <section id="process" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">תהליך העבודה שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'יצירת קשר',
                description: 'התקשרו אלינו לתיאום ביקור',
                icon: '📞'
              },
              {
                step: '2',
                title: 'אבחון',
                description: 'נבצע אבחון מקצועי של הבעיה',
                icon: '🔍'
              },
              {
                step: '3',
                title: 'הצעת מחיר',
                description: 'נציע מחיר הוגן וברור',
                icon: '💼'
              },
              {
                step: '4',
                title: 'ביצוע',
                description: 'נבצע את העבודה במקצועיות',
                icon: '🛠️'
              }
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl shadow-lg p-6 text-center relative z-10">
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <div className="text-blue-600 font-bold text-xl mb-2">שלב {step.step}</div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-blue-200 transform translate-x-1/2">
                    <div className="absolute top-1/2 right-0 w-3 h-3 bg-blue-500 rounded-full transform -translate-y-1/2"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <MidPageCTA
          title="צריכים אינסטלטור מקצועי? אנחנו כאן"
          subtitle="הגעה תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה"
          variant="dark"
        />
      </div>

      {/* סקשן 4: שירותים מיוחדים */}
      <section id="special-services" className="py-12 md:py-16 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שירותים מיוחדים</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'צילום צנרת',
                description: 'איתור מדויק של בעיות בצנרת באמצעות מצלמה מתקדמת',
                icon: '📹'
              },
              {
                title: 'שטיפת קווים',
                description: 'ניקוי יסודי של מערכת האינסטלציה בלחץ מים',
                icon: '💦'
              },
              {
                title: 'איטום נזילות',
                description: 'איטום מקצועי של נזילות בשיטות מתקדמות',
                icon: '🛡️'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 hover:bg-white/20 transition-colors">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-blue-100">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריכי DIY לתיקונים קטנים */}
      <section id="diy" className="py-12 md:py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריכי DIY לתיקונים קטנים</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'החלפת אטם בברז דולף',
                difficulty: 'קל',
                time: '15 דקות',
                tools: ['מברג', 'מפתח צינורות', 'אטם חדש'],
                steps: [
                  'סגירת המים הראשית',
                  'פירוק ידית הברז',
                  'החלפת האטם',
                  'הרכבה מחדש'
                ],
                icon: '🔧'
              },
              {
                title: 'פתיחת סתימה בכיור',
                difficulty: 'קל',
                time: '10 דקות',
                tools: ['פומפה', 'חומר לפתיחת סתימות'],
                steps: [
                  'שימוש בפומפה',
                  'הוספת חומר מתאים',
                  'שטיפה במים חמים'
                ],
                icon: '🚰'
              },
              {
                title: 'ניקוי מסנן בראש מקלחת',
                difficulty: 'קל',
                time: '5 דקות',
                tools: ['מברג קטן', 'חומץ'],
                steps: [
                  'פירוק ראש המקלחת',
                  'ניקוי המסנן',
                  'השריה בחומץ'
                ],
                icon: '🚿'
              }
            ].map((guide, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{guide.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold">{guide.title}</h3>
                    <div className="flex gap-4 text-sm text-gray-600">
                      <span>רמת קושי: {guide.difficulty}</span>
                      <span>זמן: {guide.time}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold mb-2">כלים נדרשים:</h4>
                    <div className="flex flex-wrap gap-2">
                      {guide.tools.map((tool, i) => (
                        <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">שלבי ביצוע:</h4>
                    <ol className="list-decimal list-inside space-y-1 text-gray-600">
                      {guide.steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">
                    צפה במדריך המלא →
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center text-gray-600">
            <p className="text-sm">* המדריכים מיועדים לתיקונים פשוטים בלבד. במקרה של ספק, תמיד מומלץ להתייעץ עם איש מקצוע.</p>
          </div>
        </div>
      </section>

      {/* סקשן חדש: השוואת חומרים */}
      <section id="materials" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מדריך להשוואת חומרים וצנרת</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="col-span-1 lg:col-span-3 mb-8">
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">איך לבחור את הצנרת המתאימה?</h3>
                <p className="text-gray-700">בחירת הצנרת המתאימה היא קריטית להצלחת כל פרויקט אינסטלציה. יש להתחשב במספר גורמים כמו: סוג השימוש, תנאי הסביבה, תקציב, ואורך חיים רצוי.</p>
              </div>
            </div>
            
            {[
              {
                type: 'צנרת נחושת',
                pros: ['עמידות גבוהה', 'מוליכות חום טובה', 'אנטי-בקטריאלי'],
                cons: ['יקר יחסית', 'דורש התקנה מקצועית', 'רגיש לכימיקלים מסוימים'],
                bestFor: ['מערכות חימום', 'מים חמים', 'גז'],
                lifespan: '50+ שנים',
                price: '₪₪₪₪'
              },
              {
                type: 'צנרת פקסגול',
                pros: ['גמיש', 'קל להתקנה', 'עמיד בפני קורוזיה'],
                cons: ['רגיש לקרינת UV', 'לא מתאים לטמפרטורות גבוהות מאוד'],
                bestFor: ['מים קרים וחמים', 'חימום תת רצפתי'],
                lifespan: '40-50 שנים',
                price: '₪₪₪'
              },
              {
                type: 'צנרת PVC',
                pros: ['זול', 'קל להתקנה', 'עמיד בפני כימיקלים'],
                cons: ['לא מתאים למים חמים', 'פחות עמיד מחומרים אחרים'],
                bestFor: ['ביוב', 'ניקוז', 'מים קרים'],
                lifespan: '30-40 שנים',
                price: '₪₪'
              }
            ].map((material, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">{material.type}</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-green-600 mb-2">יתרונות:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {material.pros.map((pro, i) => (
                        <li key={i}>{pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-600 mb-2">חסרונות:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {material.cons.map((con, i) => (
                        <li key={i}>{con}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-600 mb-2">מתאים במיוחד ל:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {material.bestFor.map((use, i) => (
                        <li key={i}>{use}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div>
                      <span className="text-gray-600">אורך חיים:</span>
                      <span className="font-bold mr-2">{material.lifespan}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">עלות יחסית:</span>
                      <span className="font-bold mr-2">{material.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: חיסכון במים */}
      <section id="water-saving" className="py-12 md:py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">חיסכון במים - טיפים ופתרונות</h2>
          
          {/* מונה חיסכון */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">כמה אפשר לחסוך?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="text-4xl font-bold text-blue-600 mb-2">30%</div>
                  <p className="text-gray-600">חיסכון ממוצע בצריכת המים</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <div className="text-4xl font-bold text-green-600 mb-2">₪1,200</div>
                  <p className="text-gray-600">חיסכון שנתי ממוצע</p>
                </div>
                <div className="bg-teal-50 rounded-lg p-4">
                  <div className="text-4xl font-bold text-teal-600 mb-2">50,000</div>
                  <p className="text-gray-600">ליטרים נחסכים בשנה</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'חסכמים לברזים',
                description: 'התקנת חסכמים יכולה להפחית את צריכת המים ב-50%',
                tips: [
                  'קל להתקנה עצמית',
                  'החזר השקעה תוך חודשיים',
                  'מתאים לרוב סוגי הברזים'
                ],
                savings: '50%',
                icon: '🚰'
              },
              {
                title: 'ראשי מקלחת חסכוניים',
                description: 'מקלחת חסכונית שומרת על לחץ מים תוך חיסכון משמעותי',
                tips: [
                  'שומר על חווית מקלחת טובה',
                  'חיסכון של עד 9 ליטר לדקה',
                  'התקנה פשוטה'
                ],
                savings: '40%',
                icon: '🚿'
              },
              {
                title: 'מיכל הדחה דו-כמותי',
                description: 'מאפשר בחירה בין הדחה מלאה לחלקית',
                tips: [
                  'חיסכון של 3-6 ליטר בכל הדחה',
                  'התקנה מקצועית',
                  'תקן ישראלי'
                ],
                savings: '30%',
                icon: '🚽'
              },
              {
                title: 'מערכת השקיה חכמה',
                description: 'בקרת השקיה אוטומטית לפי תנאי מזג האוויר',
                tips: [
                  'תכנות לפי שעות וימים',
                  'חיישני גשם',
                  'שליטה מרחוק'
                ],
                savings: '35%',
                icon: '🌱'
              },
              {
                title: 'איתור נזילות',
                description: 'בדיקה תקופתית וטיפול בנזילות נסתרות',
                tips: [
                  'בדיקת מונה מים בלילה',
                  'איתור כתמי רטיבות',
                  'תיקון מיידי של טפטופים'
                ],
                savings: '20%',
                icon: '💧'
              },
              {
                title: 'מחזור מים אפורים',
                description: 'שימוש חוזר במים מהמקלחת והכיור להשקיה',
                tips: [
                  'מערכת סינון מתקדמת',
                  'חיסכון משמעותי במים',
                  'ידידותי לסביבה'
                ],
                savings: '45%',
                icon: '♻️'
              }
            ].map((solution, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{solution.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold">{solution.title}</h3>
                    <span className="text-green-600 font-bold">חיסכון עד {solution.savings}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.tips.map((tip, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
              קבל ייעוץ חינם לחיסכון במים
            </button>
          </div>
        </div>
      </section>

      {/* סקשן 5: מידע מקצועי */}
      <section id="professional" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">מידע מקצועי</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">המלצות לתחזוקת מערכת האינסטלציה</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">בדיקות תקופתיות</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">✓</span>
                      <div>
                        <span className="font-medium">בדיקת לחץ מים: </span>
                        <span className="text-gray-600">מדידה חודשית, לחץ תקין: 2.5-4 בר</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">✓</span>
                      <div>
                        <span className="font-medium">בדיקת צנרת: </span>
                        <span className="text-gray-600">סריקה חצי שנתית לאיתור נזילות וקורוזיה</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">✓</span>
                      <div>
                        <span className="font-medium">ניקוי מסננים: </span>
                        <span className="text-gray-600">ניקוי רבעוני של מסנני ברזים ומקלחות</span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">טיפול מונע</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">✓</span>
                      <div>
                        <span className="font-medium">מערכת ביוב: </span>
                        <span className="text-gray-600">שטיפת קווים שנתית בלחץ של 120-150 בר</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">✓</span>
                      <div>
                        <span className="font-medium">דוד שמש: </span>
                        <span className="text-gray-600">ניקוי אבנית כל 18 חודשים</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-500">✓</span>
                      <div>
                        <span className="font-medium">בידוד צנרת: </span>
                        <span className="text-gray-600">בדיקת תקינות שנתית, עובי מינימלי 9 מ"מ</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">זיהוי ואבחון בעיות נפוצות</h3>
              <p className="mb-4 text-gray-700">
                מדריכים מפורטים לכל תקלה (לחץ מים נמוך, ריח ביוב, ברז מטפטף ועוד) מרוכזים ב
                <a href="/plumbing/plumbing-problems" className="font-bold text-blue-700 hover:underline">מרכז בעיות האינסטלציה הנפוצות</a>.
              </p>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-red-800 mb-2">סימני אזהרה מיידיים</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">⚠️</span>
                      <div>
                        <span className="font-medium">רעשים מהצנרת: </span>
                        <span className="text-gray-600">נקישות מעל 60 דציבל מעידות על לחץ מים גבוה</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">⚠️</span>
                      <div>
                        <span className="font-medium">לחץ מים חלש: </span>
                        <span className="text-gray-600">מתחת ל-2 בר דורש בדיקה מיידית</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-red-500">⚠️</span>
                      <div>
                        <span className="font-medium">שינוי בצבע המים: </span>
                        <span className="text-gray-600">מעיד על קורוזיה בצנרת או חדירת חלודה</span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-800 mb-2">בעיות מתפתחות</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <span className="text-orange-500">⚠️</span>
                      <div>
                        <span className="font-medium">עליה בחשבון המים: </span>
                        <span className="text-gray-600">שינוי של מעל 20% דורש בדיקת נזילות</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-orange-500">⚠️</span>
                      <div>
                        <span className="font-medium">סתימות חוזרות: </span>
                        <span className="text-gray-600">יותר מ-3 סתימות בחודש מצביעות על בעיה מבנית</span>
                      </div>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-orange-500">⚠️</span>
                      <div>
                        <span className="font-medium">ריח ביוב: </span>
                        <span className="text-gray-600">מעיד על אוורור לקוי או סדקים בצנרת</span>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* מידע טכני נוסף */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h4 className="font-bold text-lg mb-4">תקנים ישראליים רלוונטיים</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• ת"י 1205 - מתקני תברואה</li>
                <li>• ת"י 5452 - איכות מי שתייה</li>
                <li>• ת"י 4476 - מערכות שרברבות</li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6">
              <h4 className="font-bold text-lg mb-4">חיסכון וייעול</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• חסכמים תקניים: חיסכון של 30-50%</li>
                <li>• בידוד צנרת: חיסכון של 20-30% באנרגיה</li>
                <li>• מערכות חכמות: התראה על נזילות בזמן אמת</li>
              </ul>
            </div>
            <div className="bg-purple-50 rounded-xl p-6">
              <h4 className="font-bold text-lg mb-4">אורך חיים צפוי</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• צנרת נחושת: 50+ שנים</li>
                <li>• צנרת פקסגול: 40-50 שנים</li>
                <li>• צנרת PVC: 30-40 שנים</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 6: אזורי שירות */}
      <section id="areas" className="py-12 md:py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אזורי שירות</h2>
          
          {/* מפת אזורי שירות */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="aspect-w-16 aspect-h-9 mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d107178.95106522589!2d34.9421011754172!3d32.79754523099668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151dba4c750de845%3A0xc35d23982a81529a!2z15fXmdek15Q!5e0!3m2!1siw!2sil!4v1647887774745!5m2!1siw!2sil"
                className="w-full h-full rounded-lg"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <p className="text-center text-gray-600 mb-4">אנחנו מספקים שירותי אינסטלציה מקצועיים בכל אזור חיפה והקריות</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                city: 'חיפה',
                areas: ['הדר', 'כרמל', 'נווה שאנן', 'קריית חיים'],
                arrivalTime: '15-30 דקות',
                services: ['שירות 24/7', 'טיפול בנזילות', 'החלפת צנרת'],
                specialServices: 'שירותי חירום זמינים 24/7',
                icon: '🏢'
              },
              {
                city: 'קריות',
                areas: ['קריית ביאליק', 'קריית מוצקין', 'קריית ים', 'קריית אתא'],
                arrivalTime: '20-35 דקות',
                services: ['פתיחת סתימות', 'איתור נזילות', 'שיפוץ אמבטיה'],
                specialServices: 'מחירים מיוחדים לתושבי הקריות',
                icon: '🏘️'
              },
              {
                city: 'נשר',
                areas: ['רמות יצחק', 'גבעת עמוס', 'תל חנן'],
                arrivalTime: '25-40 דקות',
                services: ['תיקוני צנרת', 'התקנת דודים', 'שיפוץ מקלחות'],
                specialServices: 'שירות מותאם לבנייה ותיקה',
                icon: '🏭'
              },
              {
                city: 'טירת הכרמל',
                areas: ['גלי כרמל', 'רמת חן', 'קריית עמל'],
                arrivalTime: '30-45 דקות',
                services: ['החלפת צנרת', 'טיפול בביוב', 'התקנת מערכות'],
                specialServices: 'מומחיות בבניינים רבי קומות',
                icon: '🌅'
              },
              {
                city: 'עכו',
                areas: ['העיר העתיקה', 'צפון', 'דרום'],
                arrivalTime: '35-50 דקות',
                services: ['שיקום צנרת', 'טיפול במשאבות', 'איטום רטיבות'],
                specialServices: 'התמחות במבנים היסטוריים',
                icon: '🏰'
              },
              {
                city: 'נהריה',
                areas: ['מרכז', 'עין שרה', 'גבעת אוסישקין'],
                arrivalTime: '40-55 דקות',
                services: ['תיקון נזילות', 'החלפת צנרת', 'התקנת מערכות'],
                specialServices: 'פתרונות לבתים צמודי קרקע',
                icon: '🌊'
              }
            ].map((area, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{area.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold">{area.city}</h3>
                    <p className="text-gray-500">זמן הגעה: {area.arrivalTime}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-blue-800 mb-2">שכונות עיקריות:</h4>
                    <div className="flex flex-wrap gap-2">
                      {area.areas.map((subArea, i) => (
                        <span key={i} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                          {subArea}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-green-800 mb-2">שירותים זמינים:</h4>
                    <ul className="space-y-1">
                      {area.services.map((service, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-600">
                          <span className="text-green-500">✓</span>
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-purple-800 mb-2">שירות מיוחד:</h4>
                    <p className="text-gray-600">{area.specialServices}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">לא מצאת את האזור שלך? צור קשר ונשמח לבדוק אם אנחנו מגיעים לאזורך</p>
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">
              בדוק זמינות באזורך
            </button>
          </div>
        </div>
      </section>

      {/* סקשן 7: שאלות נפוצות */}
      <section id="faq" className="py-12 md:py-16">
        <FAQSchema items={[
          { question: 'כמה עולה קריאת שירות אינסטלציה?', answer: 'מחיר קריאת שירות מתחיל מ-150 ₪ בשעות היום ו-250 ₪ בלילה. המחיר הסופי נקבע לפי סוג הבעיה ומורכבות התיקון. אנו מספקים הצעת מחיר מפורטת לפני תחילת העבודה.' },
          { question: 'איזה סוג צנרת מומלץ להתקין בבית?', answer: 'ההמלצה שלנו היא צנרת SP או פקסגול, שמציעות יחס מצוין בין עלות לאיכות. צנרת SP עמידה לאורך שנים, קלה להתקנה ועמידה בפני קורוזיה. אורך החיים הצפוי הוא 50 שנה.' },
          { question: 'מה כולל שירות איתור נזילות?', answer: 'שירות איתור נזילות כולל סריקה עם מצלמה תרמית, בדיקת לחץ מים, שימוש במכשור אקוסטי מתקדם וצילום צנרת במידת הצורך. התהליך מאפשר איתור מדויק ללא הרס מיותר.' },
          { question: 'האם אתם נותנים אחריות על עבודות אינסטלציה?', answer: 'כן, אנחנו מספקים אחריות מקיפה: שנה על תיקוני נזילות, 10 שנים על החלפת צנרת, ו-3 חודשים על פתיחת סתימות. האחריות מגובה בתעודה כתובה.' },
          { question: 'כמה זמן לוקח להחליף צנרת בדירה?', answer: 'החלפת צנרת מלאה בדירה ממוצעת (3-4 חדרים) אורכת 3-5 ימי עבודה. אנו עובדים במקביל בכמה חדרים כדי לקצר את משך העבודה.' },
          { question: 'האם אתם עובדים בשבת ובחגים?', answer: 'כן, אנחנו מספקים שירותי חירום 24/7 כולל שבתות וחגים למקרים כמו פיצוץ צינור או הצפה, עם תוספת תשלום מתאימה.' },
        ]} />
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">שאלות נפוצות</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: 'כמה עולה קריאת שירות?',
                answer: 'מחיר קריאת שירות מתחיל מ-150 ₪ בשעות היום ו-250 ₪ בלילה. המחיר הסופי נקבע לפי סוג הבעיה, מורכבות התיקון, והחלפים הנדרשים. אנו מספקים הצעת מחיר מפורטת לפני תחילת העבודה.',
                category: 'מחירים'
              },
              {
                question: 'איזה סוג צנרת מומלץ להתקין בבית?',
                answer: 'ההמלצה שלנו היא צנרת SP או פקסגול, שמציעות את היחס הטוב ביותר בין עלות לאיכות. צנרת SP עמידה לאורך שנים, קלה להתקנה ועמידה בפני קורוזיה. אורך החיים הצפוי הוא 50 שנה, והיא עומדת בתקן הישראלי 5433.',
                category: 'טכני'
              },
              {
                question: 'מה כולל שירות איתור נזילות?',
                answer: 'שירות איתור נזילות כולל: 1) סריקה ראשונית עם מצלמה תרמית 2) בדיקת לחץ מים 3) שימוש במכשור אקוסטי מתקדם 4) צילום צנרת במידת הצורך. התהליך לוקח בין שעה לשעתיים ומאפשר איתור מדויק של הנזילה ללא הרס מיותר.',
                category: 'טכני'
              },
              {
                question: 'האם אתם נותנים אחריות?',
                answer: 'כן, אנחנו מספקים אחריות מקיפה: שנה על תיקוני נזילות, 10 שנים על החלפת צנרת, ו-3 חודשים על פתיחת סתימות. האחריות מגובה בתעודה כתובה ומכסה את העבודה והחלקים שהותקנו.',
                category: 'שירות'
              },
              {
                question: 'מה ההבדל בין סתימה רגילה לסתימה מורכבת?',
                answer: 'סתימה רגילה נמצאת בצנרת הפנימית של הבית וניתנת לפתיחה עם ציוד בסיסי תוך 30-60 דקות. סתימה מורכבת נמצאת בקווים ראשיים או דורשת שימוש בציוד מיוחד כמו קפיץ חשמלי או מכונת לחץ מים. זמן הטיפול יכול להגיע ל-3 שעות.',
                category: 'טכני'
              },
              {
                question: 'כמה זמן לוקח להחליף צנרת בדירה?',
                answer: 'החלפת צנרת מלאה בדירה ממוצעת (3-4 חדרים) אורכת 3-5 ימי עבודה. התהליך כולל: יום להכנות והגנה על הריהוט, 2-3 ימים לעבודות האינסטלציה עצמן, ויום לסגירת הקירות וניקיון. אנו עובדים במקביל בכמה חדרים כדי לקצר את משך העבודה.',
                category: 'טכני'
              },
              {
                question: 'האם אתם עובדים בשבת?',
                answer: 'כן, אנחנו מספקים שירותי חירום 24/7 כולל שבתות וחגים. בשבת וחג אנו מטפלים רק במקרי חירום כמו פיצוץ צינור או הצפה, עם תוספת תשלום של 50%. שירותים רגילים מתבצעים בימי חול.',
                category: 'שירות'
              },
              {
                question: 'איך מונעים היווצרות אבנית בצנרת?',
                answer: 'למניעת אבנית אנו ממליצים על: 1) התקנת מרכך מים במערכת המים הראשית 2) שימוש בפילטר מקדים 3) ניקוי תקופתי של ראשי ברזים ומקלחות 4) שמירה על טמפרטורת דוד לא גבוהה מ-60 מעלות. אנו מציעים גם טיפול מונע שנתי להסרת אבנית קיימת.',
                category: 'תחזוקה'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                    faq.category === 'טכני' ? 'bg-blue-100 text-blue-800' :
                    faq.category === 'מחירים' ? 'bg-green-100 text-green-800' :
                    faq.category === 'שירות' ? 'bg-purple-100 text-purple-800' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {faq.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך לבחירת אינסטלטור */}
      <section id="plumber-guide" className="py-12 md:py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">איך לבחור אינסטלטור מקצועי?</h2>
          
          {/* רשימת בדיקה */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-blue-800">רשימת בדיקה לפני בחירת אינסטלטור</h3>
              <div className="space-y-4">
                {[
                  'רישיון והסמכות מקצועיות',
                  'ביטוח מקצועי ואחריות',
                  'ניסיון וותק בתחום',
                  'המלצות מלקוחות קודמים',
                  'שקיפות במחירים',
                  'זמינות ומהירות תגובה',
                  'אחריות על העבודה'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-green-500 text-xl">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-red-800">סימני אזהרה - למה לשים לב</h3>
              <div className="space-y-4">
                {[
                  'מחירים נמוכים באופן חשוד',
                  'חוסר שקיפות במחירים',
                  'אי מתן אחריות בכתב',
                  'היעדר המלצות או ביקורות',
                  'אי הצגת תעודות הסמכה',
                  'תקשורת לקויה',
                  'איחורים תכופים'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-red-500 text-xl">⚠️</span>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* שאלות מומלצות */}
          <div className="bg-blue-50 rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold text-center mb-8">שאלות חשובות לשאול לפני בחירת אינסטלטור</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  question: 'כמה שנות ניסיון יש לך?',
                  why: 'ניסיון מעיד על מקצועיות ואמינות'
                },
                {
                  question: 'האם יש לך רישיון והסמכות?',
                  why: 'חשוב לוודא עבודה עם איש מקצוע מוסמך'
                },
                {
                  question: 'האם אתה נותן אחריות?',
                  why: 'אחריות מעידה על ביטחון באיכות העבודה'
                },
                {
                  question: 'מה כולל המחיר?',
                  why: 'חשוב להבין את כל העלויות מראש'
                },
                {
                  question: 'כמה זמן תיקח העבודה?',
                  why: 'תכנון זמנים נכון חשוב להצלחת הפרויקט'
                },
                {
                  question: 'האם יש לך ביטוח?',
                  why: 'ביטוח מגן עליך במקרה של תקלות'
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow">
                  <h4 className="font-bold text-blue-800 mb-2">{item.question}</h4>
                  <p className="text-sm text-gray-600">{item.why}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: אינסטלציה ירוקה */}
      <section id="green" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">אינסטלציה ירוקה וחסכונית</h2>
          
          {/* מידע על חיסכון */}
          <div className="bg-green-50 rounded-xl p-8 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">40%</div>
                <p className="text-gray-700">חיסכון בצריכת המים</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">30%</div>
                <p className="text-gray-700">חיסכון בחשבון החשמל</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600 mb-2">50%</div>
                <p className="text-gray-700">הפחתת פליטת גזי חממה</p>
              </div>
            </div>
          </div>

          {/* פתרונות ירוקים */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'מערכות סולאריות',
                description: 'חימום מים באמצעות אנרגיית השמש',
                features: [
                  'חיסכון משמעותי בחשמל',
                  'ידידותי לסביבה',
                  'תחזוקה מינימלית'
                ],
                icon: '☀️'
              },
              {
                title: 'מחזור מים אפורים',
                description: 'שימוש חוזר במים ממקלחות וכיורים',
                features: [
                  'חיסכון במים',
                  'הפחתת עומס על מערכת הביוב',
                  'מתאים להשקיה'
                ],
                icon: '♻️'
              },
              {
                title: 'מערכות חכמות',
                description: 'בקרה וניטור חכם של צריכת המים',
                features: [
                  'זיהוי נזילות בזמן אמת',
                  'שליטה מרחוק',
                  'התראות חריגה'
                ],
                icon: '🤖'
              },
              {
                title: 'ברזים חסכוניים',
                description: 'ברזים עם חיישנים וחסכמים',
                features: [
                  'הפחתת בזבוז מים',
                  'היגיינה משופרת',
                  'קל להתקנה'
                ],
                icon: '🚰'
              },
              {
                title: 'בידוד צנרת',
                description: 'בידוד מתקדם לצנרת מים חמים',
                features: [
                  'חיסכון באנרגיה',
                  'מניעת איבוד חום',
                  'הגנה על הצנרת'
                ],
                icon: '🔧'
              },
              {
                title: 'איסוף מי גשמים',
                description: 'מערכות לאיסוף וניצול מי גשמים',
                features: [
                  'חיסכון במים',
                  'מתאים להשקיה',
                  'ידידותי לסביבה'
                ],
                icon: '🌧️'
              }
            ].map((solution, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl">{solution.icon}</span>
                  <h3 className="text-xl font-bold">{solution.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600">
                      <span className="text-green-500">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: חוקים ותקנות */}
      <section id="regulations" className="py-12 md:py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">חוקים ותקנות באינסטלציה</h2>
          
          {/* תקנים עיקריים */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-blue-800">תקנים ישראליים חשובים</h3>
              <div className="space-y-4">
                {[
                  'ת"י 1205 - מתקני תברואה',
                  'ת"י 158 - צינורות פלדה',
                  'ת"י 349 - צינורות נחושת',
                  'ת"י 4476 - מערכות שרברבות',
                  'ת"י 5433 - מערכות נקזים'
                ].map((standard, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-blue-500">📋</span>
                    <span className="text-gray-700">{standard}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 text-blue-800">דרישות רישוי והסמכה</h3>
              <div className="space-y-4">
                {[
                  'רישיון משרד העבודה',
                  'הסמכת מתקין גז מוסמך',
                  'אישור עבודה בגובה',
                  'ביטוח אחריות מקצועית',
                  'היתרי בנייה לשינויים מבניים'
                ].map((requirement, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="text-blue-500">✔️</span>
                    <span className="text-gray-700">{requirement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* הנחיות חשובות */}
          <div className="bg-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8">הנחיות חשובות לעבודות אינסטלציה</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'מרחקי בטיחות',
                  content: 'שמירה על מרחקים תקניים בין מערכות שונות'
                },
                {
                  title: 'איכות חומרים',
                  content: 'שימוש בחומרים העומדים בתקן הישראלי'
                },
                {
                  title: 'בטיחות בעבודה',
                  content: 'עמידה בכללי בטיחות ושימוש בציוד מגן'
                },
                {
                  title: 'תיעוד ובקרה',
                  content: 'תיעוד כל השינויים והעבודות שבוצעו'
                },
                {
                  title: 'אישורי רשויות',
                  content: 'קבלת אישורים נדרשים לפני ביצוע שינויים'
                },
                {
                  title: 'בדיקות תקופתיות',
                  content: 'ביצוע בדיקות תקופתיות למערכות'
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow">
                  <h4 className="font-bold text-blue-800 mb-2">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך לשיפוץ חדר אמבטיה */}
      <section id="bathroom" className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">המדריך המקיף לשיפוץ חדר אמבטיה</h2>

          {/* שלבי התכנון */}
          <div className="max-w-4xl mx-auto mb-12">
            <h3 className="text-2xl font-bold mb-6">שלבי תכנון השיפוץ</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: '1',
                  title: 'תכנון ועיצוב',
                  content: 'בחירת סגנון, צבעים וחומרים',
                  icon: '📐'
                },
                {
                  step: '2',
                  title: 'תקציב',
                  content: 'הגדרת תקציב ותעדוף עבודות',
                  icon: '💰'
                },
                {
                  step: '3',
                  title: 'בחירת קבלנים',
                  content: 'בחירת אנשי מקצוע מתאימים',
                  icon: '👷'
                },
                {
                  step: '4',
                  title: 'ביצוע',
                  content: 'ניהול וביצוע העבודות',
                  icon: '🏗️'
                }
              ].map((phase, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
                  <div className="text-4xl mb-4">{phase.icon}</div>
                  <div className="text-blue-600 font-bold mb-2">שלב {phase.step}</div>
                  <h4 className="font-bold mb-2">{phase.title}</h4>
                  <p className="text-gray-600 text-sm">{phase.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* טיפים חשובים */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6">טיפים לחיסכון בעלויות</h3>
              <ul className="space-y-4">
                {[
                  'תכנון מדויק של מיקום כלים סניטריים',
                  'שימוש בחומרים איכותיים אך במחיר סביר',
                  'שמירה על תשתיות קיימות במידת האפשר',
                  'בחירת אריחים בגדלים סטנדרטיים',
                  'תכנון נכון של תאורה טבעית'
                ].map((tip, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="text-green-500">💡</span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6">נקודות חשובות לתשומת לב</h3>
              <ul className="space-y-4">
                {[
                  'איטום מקצועי של הרצפה והקירות',
                  'אוורור נכון של החדר',
                  'תכנון נקודות חשמל בטיחותיות',
                  'שיפועים נכונים לניקוז',
                  'גישה נוחה לצנרת לתחזוקה עתידית'
                ].map((point, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="text-red-500">⚠️</span>
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* מפרט טכני */}
          <div className="bg-gray-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8">מפרט טכני מומלץ</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  category: 'צנרת',
                  items: [
                    'צנרת SP או פקסגול',
                    'בידוד תרמי לצנרת חמה',
                    'ברזי ניתוק נגישים'
                  ]
                },
                {
                  category: 'איטום',
                  items: [
                    'שכבת איטום כפולה',
                    'יריעות איטום תקניות',
                    'איטום סביב חדירות צנרת'
                  ]
                },
                {
                  category: 'אביזרים',
                  items: [
                    'ברזים חסכוניים',
                    'מוצרים עם תו תקן',
                    'אחריות יצרן מלאה'
                  ]
                }
              ].map((spec, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow">
                  <h4 className="font-bold text-blue-800 mb-4">{spec.category}</h4>
                  <ul className="space-y-2">
                    {spec.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <span className="text-blue-500">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
