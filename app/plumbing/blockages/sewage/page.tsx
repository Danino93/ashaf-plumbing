"use client";

import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { metadata } from './metadata';
import FAQSchema from '@/app/components/FAQSchema';

const serviceInfo: ServiceInfo = {
  id: "sewage-blockage",
  name: "פתיחת סתימות ביוב",
  description: "שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים עם ציוד מתקדם, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה.",
  shortDescription: "שירות מקצועי לפתיחת סתימות ביוב 24/7 עם ציוד מתקדם והגעה מהירה",
  features: [
    "פתיחת סתימות ביוב מקצועית",
    "שימוש בציוד מתקדם",
    "הגעה תוך 30 דקות",
    "שירות 24/7",
    "מחירים הוגנים"
  ],
  benefits: [
    "טיפול מהיר ויעיל",
    "מניעת נזקים עתידיים",
    "שירות מקצועי ואמין",
    "אחריות על העבודה",
    "ניקיון מושלם בסיום"
  ],
  equipment: [
    "ביובית מקצועית",
    "קפיץ חשמלי",
    "מצלמת ביוב",
    "ציוד לחץ מים"
  ],
  images: [
    {
      url: "/images/sewage-blockage-hero.jpg",
      width: 1200,
      height: 630,
      alt: "פתיחת סתימות ביוב מקצועית"
    }
  ],
  relatedServices: [
    "צילום צנרת",
    "שטיפת קווים",
    "ביובית"
  ],
  priceRange: "₪₪-₪₪₪"
};

const cityInfo: CityInfo = {
  id: "haifa",
  name: "חיפה",
  nameInEnglish: "Haifa",
  region: "חיפה והצפון",
  description: "שירות פתיחת סתימות ביוב בחיפה והסביבה, כולל הקריות, טירת הכרמל ונשר",
  coordinates: {
    latitude: 32.794044,
    longitude: 34.989571
  },
  neighborhoods: [
    "הדר",
    "כרמל",
    "נווה שאנן",
    "קריית חיים",
    "קריית שמואל"
  ]
};

export default function SewageBlockagePage() {
  // Prepare FAQ items for schema
  const faqItems = [
    // זמנים ועלויות
    {
      question: 'כמה זמן לוקח לפתוח סתימה?',
      answer: 'זמן הטיפול משתנה בהתאם לסוג הסתימה ומיקומה. סתימה פשוטה בכיור יכולה להיפתר תוך 30-60 דקות. סתימה מורכבת בצנרת הראשית עשויה לקחת 2-3 שעות. בכל מקרה, אנחנו מגיעים תוך 30 דקות מהקריאה.'
    },
    {
      question: 'מה העלות של פתיחת סתימה?',
      answer: 'המחיר מתחיל מ-200 ₪ לסתימה פשוטה ועשוי להגיע ל-1000 ₪ במקרים מורכבים הדורשים ביובית. אנחנו מספקים הצעת מחיר מדויקת לאחר בדיקה ראשונית, ללא התחייבות.'
    },
    {
      question: 'האם יש תוספת מחיר בלילה או בסופי שבוע?',
      answer: 'כן, קיימת תוספת מחיר על קריאות בשעות הלילה ובסופי שבוע וחגים. התוספת משתנה בהתאם לנסיבות. במקרי חירום, נגיע במהירות בכל שעה.'
    },
    // שירות ואחריות
    {
      question: 'האם יש אחריות על העבודה?',
      answer: 'כן, אנחנו מספקים אחריות מלאה על כל עבודה למשך 3 חודשים. במקרה של בעיה חוזרת באותו מקום, נגיע לטפל ללא עלות נוספת.'
    },
    {
      question: 'האם אתם עובדים בכל הארץ?',
      answer: 'אנחנו מתמקדים באזור חיפה, הקריות והצפון כדי להבטיח הגעה מהירה תוך בין חצי שעה לשעה. לאזורים מרוחקים יותר תיתכן תוספת נסיעה.'
    },
    {
      question: 'האם אתם מטפלים גם בסתימות בבניינים משותפים?',
      answer: 'כן, יש לנו ניסיון רב בטיפול בסתימות בבניינים משותפים. אנחנו מתאמים מול ועד הבית ומטפלים בכל סוגי הסתימות במערכת המשותפת.'
    },
    // טכני ומקצועי
    {
      question: 'איך אדע אם הסתימה דורשת ביובית?',
      answer: 'סתימה שחוזרת על עצמה, מערבת מספר נקודות ניקוז, או מלווה בריחות חזקים - בדרך כלל דורשת טיפול עם ביובית. נבצע בדיקה מקצועית ונמליץ על הפתרון המתאים.'
    },
    {
      question: 'האם אתם משתמשים בחומרים כימיים?',
      answer: 'אנחנו משתדלים להימנע משימוש בחומרים כימיים חזקים ומעדיפים שיטות מכניות וידידותיות לסביבה. במקרים מסוימים נשתמש בחומרים מקצועיים בטוחים לצנרת.'
    },
    {
      question: 'מה קורה אם הצנרת ישנה או פגומה?',
      answer: 'לפני כל טיפול אנחנו בודקים את מצב הצנרת. אם נזהה בעיות מבניות, נמליץ על הפתרון הבטוח ביותר ונסביר את כל האפשרויות לפני הטיפול.'
    },
    // מניעה ותחזוקה
    {
      question: 'כמה פעמים בשנה מומלץ לבצע ניקוי יזום?',
      answer: 'לבתים פרטיים מומלץ ניקוי יזום פעם בשנה. למסעדות ועסקי מזון מומלץ כל 3-4 חודשים. לבניינים משותפים מומלץ פעמיים בשנה.'
    },
    {
      question: 'האם אתם מציעים חוזה תחזוקה שנתי?',
      answer: 'כן, אנחנו מציעים חוזי תחזוקה שנתיים הכוללים בדיקות תקופתיות, ניקוי מונע והנחה על קריאות חירום. נשמח להתאים חבילה לצרכים שלכם.'
    },
    {
      question: 'איך אפשר למנוע סתימות חוזרות?',
      answer: 'מלבד תחזוקה שוטפת, אנחנו ממליצים על התקנת מסננים בכיורים, הימנעות מהשלכת שומנים ומוצרי היגיינה לאסלה, ושטיפה קבועה עם מים חמים.'
    },
    // בעיות ביוב בזמן גשם
    {
      question: 'למה ביוב מגבה דרך המקלחת או ניקוז הרצפה בזמן גשם?',
      answer: 'זה קורה כאשר מי גשמים עזים חודרים למערכת הביוב העירונית ומעמיסים עליה, או כאשר יש חסימה בקו הראשי. הביוב מחפש את נקודת היציאה הנמוכה ביותר - בדרך כלל ניקוז במרתף או מקלחת בקומת קרקע. אם אין שסתום מניעת זרימה חוזרת (אל-חוזר), הביוב יכול לזרום בחזרה לתוך הבית.'
    },
    {
      question: 'האם זו בעיה של הבית שלי או של הרשות המקומית?',
      answer: 'אם גם השכנים או בניינים אחרים מתמודדים עם אותה הבעיה, ותא הביקורת של הבית ריק, סביר שהבעיה בקו העירוני. במקרה כזה, צרו קשר עם חברת הביוב או העירייה. אם רק הבית שלכם מושפע ותא הביקורת מלא, כנראה יש חסימה בצנרת הפרטית שדורשת טיפול אינסטלטור.'
    },
    {
      question: 'מה זה שסתום מניעת זרימה חוזרת (אל-חוזר) ולמה אני צריך אותו?',
      answer: 'שסתום מניעת זרימה חוזרת הוא מכשיר המותקן על קו הביוב היוצא מהבית. הוא מאפשר זרימה של ביוב רק כיוון אחד - החוצה מהבית - ומונע חזרה של ביוב פנימה גם אם מערכת הביוב העירונית מלאה או עמוסה. זוהי ההגנה הטובה ביותר מפני גיבוי ביוב בזמן גשמים עזים. מחיר התקנה כולל השסתום: 1,000 עד 1,500 ₪.'
    },
    {
      question: 'מה עושים באמצע סופת גשם כשהביוב כבר מגבה לבית?',
      answer: 'ראשית, הפסיקו מיד כל שימוש במים בבית (אסלות, כיורים, מקלחות). שנית, התרחקו מהמים ושמרו על ילדים וחיות מחמד הרחק. שלישית, אל תפתחו את תא הביקורת במהלך הסערה. רביעית, התקשרו לאינסטלטור מקצועי. אנחנו מגיעים תוך בין חצי שעה לשעה גם במזג אויר קיצוני לאבחון ולטיפול.'
    },
    {
      question: 'איך אני יכול להתכונן לחורף ולמנוע בעיות ביוב בגשם?',
      answer: 'מומלץ לבצע ניקוי יזום של קווי הביוב בסתיו לפני תחילת עונת הגשמים. שנית, שקלו להתקין שסתום מניעת זרימה חוזרת אם אין לכם. בדקו שמכסי תאי הביקורת בחצר סגורים ואטומים. בימים של גשם עז, צמצמו את השימוש במים ככל הניתן - המתינו עם כביסות ומקלחות ארוכות עד שהגשם יפסק.'
    },
    {
      question: 'האם גיבוי ביוב בזמן גשם הוא מסוכן בריאותית?',
      answer: 'כן, מאוד. מי ביוב מכילים חיידקים, וירוסים, פתוגנים ופסולת מסוכנת. חשיפה למי ביוב יכולה לגרום לזיהומים, מחלות קיבה, זיהומי עור ובעיות נשימה. חשוב להתרחק מהמים המזוהמים, להרחיק ילדים וחיות מחמד, ולטפל בבעיה במהירות. לאחר פינוי המים יש לבצע חיטוי יסודי של האזור המושפע.'
    }
  ];

  const pageData = {
    seoData: {
      title: 'פתיחת סתימות ביוב | שירות מקצועי 24/7',
      description: 'שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים עם ציוד מתקדם, הגעה תוך 30 דקות, מחירים הוגנים ואחריות מלאה. התקשרו עכשיו 052-4516082',
      keywords: ['פתיחת סתימות ביוב', 'שחרור סתימות', 'אינסטלטור מומחה', 'פתיחת סתימות מקצועי', 'שירותי ביוב', 'תיקון סתימות', 'ביובית', 'פתיחת סתימות בלחץ מים'],
      openGraph: {
        title: 'פתיחת סתימות ביוב | שירות מקצועי 24/7',
        description: 'שירות מקצועי לפתיחת סתימות ביוב 24/7. צוות מומחים, ציוד מתקדם והגעה מהירה',
        url: 'https://ashaf-d.com/plumbing/blockages/sewage',
        type: 'website',
        locale: 'he_IL',
        siteName: 'אשף האינסטלציה',
      },
    },
    heroData: {
      title: 'פתיחת סתימות ביוב מקצועית',
      subtitle: 'שירות 24/7 עם הגעה תוך 30 דקות',
      description: 'צוות מומחים מקצועי עם ציוד מתקדם לפתיחת כל סוגי הסתימות בביוב. עבודה מהירה, נקייה ואיכותית עם אחריות מלאה.',
      mainImage: {
        src: '/images/sewage-blockage-hero.jpg',
        alt: 'פתיחת סתימות ביוב מקצועית'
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
        alt: 'אינסטלטור מומחה בפתיחת סתימות'
      },
      features: [
        "ציוד מתקדם לפתיחת סתימות",
        "צוות מקצועי ומיומן",
        "שירות אדיב ומהיר",
        "מחירים הוגנים"
      ],
      benefits: [
        "פתרון מהיר ויעיל",
        "עבודה נקייה ומקצועית",
        "אחריות על כל עבודה",
        "זמינות 24/7"
      ]
    },
    navigationData: [
      { id: 'about', label: 'מידע על סתימות', href: '#about' },
      { id: 'signs', label: 'זיהוי סתימות', href: '#signs' },
      { id: 'methods', label: 'שיטות טיפול', href: '#methods' },
      { id: 'comparison', label: 'השוואת שיטות', href: '#comparison' },
      { id: 'emergency', label: 'מדריך חירום', href: '#emergency' },
      { id: 'rain-sewage-backup', label: 'גיבוי ביוב בגשם', href: '#rain-sewage-backup' },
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

        {/* סקשן חדש: גיבוי ביוב בזמן גשם */}
        <section id="rain-sewage-backup" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg border-2 border-blue-200">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-4xl">🌧️</span>
            <h2 className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              גיבוי ביוב דרך ניקוזי רצפה ומקלחת בזמן גשם
            </h2>
          </div>
          
          <div className="bg-blue-100 rounded-xl p-4 mb-6">
            <p className="text-gray-700 leading-relaxed">
              תופעה נפוצה במיוחד בחודשי החורף: ביוב שמגבה דרך ניקוזי הרצפה במרתף, במקלחת או באמבטיה במהלך סופת גשם. זוהי בעיה מטרידה שדורשת טיפול מיידי והבנה של הסיבות.
            </p>
          </div>

          <div className="space-y-8">
            {/* למה זה קורה? */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">❓</span>
                למה ביוב מגבה דרך הניקוזים בזמן גשם?
              </h3>
              <div className="space-y-4">
                <div className="border-r-4 border-blue-500 pr-4">
                  <h4 className="font-bold text-gray-900 mb-2">1. חדירת מי גשמים למערכת הביוב העירונית</h4>
                  <p className="text-gray-700 text-sm">
                    במהלך גשמים עזים, כמויות גדולות של מי גשם חודרות למערכת הביוב העירונית דרך תאי ביקורת פתוחים, סדקים בצנרת, וחיבורים לא תקינים. מערכת הביוב העירונית לא מתוכננת להכיל את כל כמות המים הזו, והיא מתמלאה עד לגדותיה.
                  </p>
                </div>
                <div className="border-r-4 border-blue-500 pr-4">
                  <h4 className="font-bold text-gray-900 mb-2">2. חסימה או עומס בקו הביוב הראשי</h4>
                  <p className="text-gray-700 text-sm">
                    כאשר הקו הראשי ברחוב חסום או עמוס (בגלל שומנים, שורשים או פסולת), מי הביוב לא יכולים לזרום בחופשיות. במצב רגיל זה עלול לגרום לניקוז איטי, אבל בזמן גשם כבד, הלחץ הנוסף גורם למים לחפש נקודת יציאה - והנקודה הנמוכה ביותר בבית (כמו ניקוז רצפה במרתף או מקלחת) הופכת לנקודת הגיבוי.
                  </p>
                </div>
                <div className="border-r-4 border-blue-500 pr-4">
                  <h4 className="font-bold text-gray-900 mb-2">3. העדר שסתום מניעת זרימה חוזרת (אל-חוזר)</h4>
                  <p className="text-gray-700 text-sm">
                    שסתום מניעת זרימה חוזרת מתקין בצנרת הביוב היוצאת מהבית מונע חזרה של ביוב פנימה. בבתים ללא שסתום כזה, כשמערכת הביוב העירונית מתמלאה, אין שום דבר שמונע את הביוב לזרום בחזרה לתוך הבית דרך הנקודות הנמוכות.
                  </p>
                </div>
              </div>
            </div>

            {/* מה עושים ברגע שזה קורה */}
            <div className="bg-red-50 rounded-xl p-6 shadow-md border-r-4 border-red-500">
              <h3 className="font-bold text-xl text-red-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                מה עושים ברגע שהביוב מגבה לבית?
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                      <span>1️⃣</span>
                      הפסיקו מיד להשתמש במים
                    </h4>
                    <p className="text-gray-700 text-sm">
                      אל תשטפו אסלות, אל תפעילו כיורים או מקלחות. כל שימוש במים רק יוסיף ללחץ ויחמיר את הבעיה.
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                      <span>2️⃣</span>
                      התרחקו מהמים
                    </h4>
                    <p className="text-gray-700 text-sm">
                      מי ביוב מכילים חיידקים ופתוגנים מסוכנים. הרחיקו ילדים, חיות מחמד, והימנעו ממגע ישיר עם המים.
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                      <span>3️⃣</span>
                      אל תפתחו את תא הביקורת בסערה
                    </h4>
                    <p className="text-gray-700 text-sm">
                      אם תא הביקורת מלא, פתיחתו במהלך סופת גשם יכולה לגרום להצפה נוספת. המתינו עד שהגשם יפסק או שהמצב יתייצב.
                    </p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                      <span>4️⃣</span>
                      התקשרו לאינסטלטור מקצועי
                    </h4>
                    <p className="text-gray-700 text-sm">
                      צרו קשר עם אינסטלטור מנוסה שיכול להגיע במהירות. בשירות 24/7 שלנו אנחנו מגיעים תוך בין חצי שעה לשעה גם במזג אויר קיצוני.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* איך מזהים אם הבעיה בבית או בקו העירוני */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">🔍</span>
                איך מזהים אם התקלה בצנרת הבית או בקו העירוני?
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 rounded-lg p-4 border-2 border-green-400">
                  <h4 className="font-bold text-green-800 mb-3">סימנים שהבעיה בקו העירוני:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-green-600 mt-1">•</span>
                      <span>גם השכנים או בניינים סמוכים חווים את אותה הבעיה במקביל</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-green-600 mt-1">•</span>
                      <span>הבעיה מתרחשת רק בזמן גשמים עזים</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-green-600 mt-1">•</span>
                      <span>תא הביקורת של הבית ריק או אינו מלא (כלומר, הביוב זורם החוצה מהבית, אבל חוזר מהרחוב)</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-green-600 mt-1">•</span>
                      <span>כל הבניין סובל מאותה הבעיה</span>
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-white rounded">
                    <p className="text-sm text-gray-700 font-medium">
                      במקרה זה, צרו קשר עם העירייה או חברת הביוב המקומית. לעתים תצטרכו גם אינסטלטור כדי לאמת את מצב תא הביקורת הפנימי.
                    </p>
                  </div>
                </div>
                <div className="bg-red-50 rounded-lg p-4 border-2 border-red-400">
                  <h4 className="font-bold text-red-800 mb-3">סימנים שהבעיה בבית:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-red-600 mt-1">•</span>
                      <span>רק ניקוז אחד או מספר ניקוזים בבית שלכם מושפעים, השכנים בסדר</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-red-600 mt-1">•</span>
                      <span>תא הביקורת של הבית מלא ולא מתרוקן</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-red-600 mt-1">•</span>
                      <span>הבעיה מתרחשת גם בזמנים לא גשומים</span>
                    </li>
                    <li className="flex items-start gap-2 text-gray-700 text-sm">
                      <span className="text-red-600 mt-1">•</span>
                      <span>יש ריחות ביוב קבועים בבית</span>
                    </li>
                  </ul>
                  <div className="mt-4 p-3 bg-white rounded">
                    <p className="text-sm text-gray-700 font-medium">
                      במקרה זה, סביר שיש חסימה בצנרת הפרטית שלכם. נדרש טיפול מקצועי של אינסטלטור עם ציוד מתאים (ביובית, קפיץ או לחץ מים).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* מניעה והכנה לחורף */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 shadow-md text-white">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                איך להתכונן ולמנוע בעיות לפני החורף?
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                    <h4 className="font-bold mb-2">ניקוי קווים לפני החורף</h4>
                    <p className="text-blue-100 text-sm">
                      ביצעו ניקוי יזום של קווי הביוב בסתיו, לפני תחילת עונת הגשמים. זה מפחית סיכון לחסימות בזמן הגשמים הראשונים. <a href="/leak-detection" className="underline hover:text-white">שירות איתור וניקוי קווים</a> יכול לזהות בעיות לפני שהן מתפרצות.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                    <h4 className="font-bold mb-2">התקנת שסתום מניעת זרימה חוזרת</h4>
                    <p className="text-blue-100 text-sm">
                      זוהי ההשקעה הטובה ביותר למניעת גיבוי ביוב. השסתום מותקן על קו הביוב היוצא מהבית, ומאפשר זרימה החוצה בלבד. מונע לחלוטין חזרה של ביוב לבית גם אם הקו העירוני מלא. מחיר התקנה כולל השסתום: 1,000 עד 1,500 ₪.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                    <h4 className="font-bold mb-2">בדיקת תאי ביקורת</h4>
                    <p className="text-blue-100 text-sm">
                      וודאו שמכסי תאי הביקורת בחצר סגורים היטב ואטומים. תאי ביקורת פתוחים מאפשרים למי גשם להיכנס ישירות למערכת הביוב הפרטית שלכם ולהכביד עליה.
                    </p>
                  </div>
                  <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                    <h4 className="font-bold mb-2">הימנעו משטיפות מיותרות בימי גשם</h4>
                    <p className="text-blue-100 text-sm">
                      בימים של גשם עז, צמצמו את השימוש במים ככל הניתן. המתינו עם כביסות, מקלחות ארוכות ושטיפת כלים עד שהגשם יפסק. זה מפחית את הלחץ על המערכת בשעות הקריטיות.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* קישורים למידע נוסף */}
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-gray-700">
                לקריאה נוספת: {' '}
                <a href="/leak-detection/rain-leak" className="text-blue-600 font-bold hover:text-blue-700 underline">
                  איתור חדירת מי גשמים
                </a>
                {' '}|{' '}
                <a href="/leak-detection" className="text-blue-600 font-bold hover:text-blue-700 underline">
                  שירותי איתור נזילות
                </a>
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
              },
              {
                category: 'בעיות ביוב בזמן גשם',
                icon: '🌧️',
                questions: [
                  {
                    q: 'למה ביוב מגבה דרך המקלחת או ניקוז הרצפה בזמן גשם?',
                    a: 'זה קורה כאשר מי גשמים עזים חודרים למערכת הביוב העירונית ומעמיסים עליה, או כאשר יש חסימה בקו הראשי. הביוב מחפש את נקודת היציאה הנמוכה ביותר - בדרך כלל ניקוז במרתף או מקלחת בקומת קרקע. אם אין שסתום מניעת זרימה חוזרת (אל-חוזר), הביוב יכול לזרום בחזרה לתוך הבית.',
                  },
                  {
                    q: 'האם זו בעיה של הבית שלי או של הרשות המקומית?',
                    a: 'אם גם השכנים או בניינים אחרים מתמודדים עם אותה הבעיה, ותא הביקורת של הבית ריק, סביר שהבעיה בקו העירוני. במקרה כזה, צרו קשר עם חברת הביוב או העירייה. אם רק הבית שלכם מושפע ותא הביקורת מלא, כנראה יש חסימה בצנרת הפרטית שדורשת טיפול אינסטלטור.',
                  },
                  {
                    q: 'מה זה שסתום מניעת זרימה חוזרת (אל-חוזר) ולמה אני צריך אותו?',
                    a: 'שסתום מניעת זרימה חוזרת הוא מכשיר המותקן על קו הביוב היוצא מהבית. הוא מאפשר זרימה של ביוב רק כיוון אחד - החוצה מהבית - ומונע חזרה של ביוב פנימה גם אם מערכת הביוב העירונית מלאה או עמוסה. זוהי ההגנה הטובה ביותר מפני גיבוי ביוב בזמן גשמים עזים. מחיר התקנה כולל השסתום: 1,000 עד 1,500 ₪.',
                  },
                  {
                    q: 'מה עושים באמצע סופת גשם כשהביוב כבר מגבה לבית?',
                    a: 'ראשית, הפסיקו מיד כל שימוש במים בבית (אסלות, כיורים, מקלחות). שנית, התרחקו מהמים ושמרו על ילדים וחיות מחמד הרחק. שלישית, אל תפתחו את תא הביקורת במהלך הסערה. רביעית, התקשרו לאינסטלטור מקצועי. אנחנו מגיעים תוך בין חצי שעה לשעה גם במזג אויר קיצוני לאבחון ולטיפול.',
                  },
                  {
                    q: 'איך אני יכול להתכונן לחורף ולמנוע בעיות ביוב בגשם?',
                    a: 'מומלץ לבצע ניקוי יזום של קווי הביוב בסתיו לפני תחילת עונת הגשמים. שנית, שקלו להתקין שסתום מניעת זרימה חוזרת אם אין לכם. בדקו שמכסי תאי הביקורת בחצר סגורים ואטומים. בימים של גשם עז, צמצמו את השימוש במים ככל הניתן - המתינו עם כביסות ומקלחות ארוכות עד שהגשם יפסק.',
                  },
                  {
                    q: 'האם גיבוי ביוב בזמן גשם הוא מסוכן בריאותית?',
                    a: 'כן, מאוד. מי ביוב מכילים חיידקים, וירוסים, פתוגנים ופסולת מסוכנת. חשיפה למי ביוב יכולה לגרום לזיהומים, מחלות קיבה, זיהומי עור ובעיות נשימה. חשוב להתרחק מהמים המזוהמים, להרחיק ילדים וחיות מחמד, ולטפל בבעיה במהירות. לאחר פינוי המים יש לבצע חיטוי יסודי של האזור המושפע.',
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
              <a href="tel:+972524516082" className="text-blue-600 font-bold hover:text-blue-700 transition-colors">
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
              href="tel:+972524516082"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              <span className="text-xl">📞</span>
              התקשרו עכשיו
            </a>
            <a
              href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2"
             target="_blank" rel="noopener noreferrer">
              <span className="text-xl">✉️</span>
              השאירו פרטים
            </a>
          </div>
        </section>
      </div>
      
      {/* FAQ Schema for SEO */}
      <FAQSchema items={faqItems} />
    </PlumberLayout>
  );
}
