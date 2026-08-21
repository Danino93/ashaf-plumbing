import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import FAQSchema from '@/app/components/FAQSchema';
import MidPageCTA from '@/app/components/MidPageCTA';

export const metadata: Metadata = {
  title: 'דוח איתור נזילות לביטוח מ-1,550 ₪ ✔️ קביל | אשף האינסטלציה',
  description:
    'בדיקה מקצועית, תיעוד מצולם ודוח ממצאים מסודר לביטוח, לעורך הדין או לשמאי. מ-1,550 ₪, שקיפות מלאה על מה שכלול בבדיקה. חייגו לתיאום.',
  keywords:
    'דוח איתור נזילות לביטוח, דוח נזילות לבית משפט, דוח נזקי מים, דוח מקצועי לאיתור נזילות, תיעוד נזילה לביטוח',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/court-report',
  },
  openGraph: {
    title: 'דוח איתור נזילות לביטוח מ-1,550 ₪ ✔️ קביל | אשף האינסטלציה',
    description:
      'בדיקה מקצועית, תיעוד מצולם ודוח ממצאים מסודר לביטוח, לעורך הדין או לשמאי. מ-1,550 ₪, שקיפות מלאה על מה שכלול בבדיקה.',
    url: 'https://ashaf-d.com/leak-detection/court-report',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: '/images/court-report-og.jpg',
        width: 1200,
        height: 630,
        alt: 'דוח איתור נזילות לביטוח ולהליך משפטי',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'דוח איתור נזילות לביטוח מ-1,550 ₪ ✔️ קביל | אשף האינסטלציה',
    description: 'בדיקה מקצועית, תיעוד מצולם ודוח ממצאים מסודר לביטוח, לעורך דין או לשמאי. מ-1,550 ₪.',
  },
};

const phoneDisplay = '052-4516082';
const phoneHref = 'tel:+972524516082';
const whatsappHref =
  'https://wa.me/972524516082?text=%D7%94%D7%99%2C%20%D7%90%D7%A0%D7%99%20%D7%A6%D7%A8%D7%99%D7%9A%2F%D7%94%20%D7%93%D7%95%D7%97%20%D7%90%D7%99%D7%AA%D7%95%D7%A8%20%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA%20%D7%9C%D7%91%D7%99%D7%98%D7%95%D7%97';

const faqItems = [
  {
    question: 'האם הדוח מבטיח שחברת הביטוח תאשר את התביעה?',
    answer:
      'לא. הדוח מתעד את הבדיקה ואת הממצאים בצורה מקצועית וברורה, אך ההחלטה על אישור תביעה נתונה לחברת הביטוח בהתאם לפוליסה ולנסיבות המקרה. אנחנו לא יכולים ולא מבטיחים תוצאה כלשהי.',
  },
  {
    question: 'האם אפשר להעביר את הדוח לעורך דין?',
    answer:
      'כן, ניתן להעביר את הדוח לעורך הדין המלווה אתכם כחלק מהתיעוד בתיק. אם מדובר בהליך משפטי, מומלץ לוודא מראש מול עורך הדין אילו דרישות פורמליות נדרשות מהמסמך, ולבדוק איתנו אם השירות שלנו מתאים לצורך.',
  },
  {
    question: 'מה ההבדל בין דוח בדיקה לחוות דעת מומחה?',
    answer:
      'דוח ממצאי בדיקה מתעד את מה שנבדק ומה שנמצא בשטח, ומתאים כתיעוד ראשוני לביטוח או לבעלי מקצוע. חוות דעת מומחה להליך משפטי היא מסמך עם מבנה, הצהרות והסמכה מסוימת בהתאם לדרישות ההליך — לא כל מקרה דורש זאת, וחשוב לברר מראש מה נדרש.',
  },
  {
    question: 'האם הדוח כולל תמונות?',
    answer:
      'כן, הדוח כולל תיעוד מצולם של האזורים שנבדקו והממצאים, ובמקרים המתאימים גם צילומים תרמיים או תיעוד באמצעות ציוד סיב אופטי.',
  },
  {
    question: 'האם אפשר להעביר מראש את דרישות עורך הדין?',
    answer:
      'בהחלט, ומומלץ לעשות זאת. אם יש לכם רשימת דרישות מעורך הדין לגבי מבנה המסמך או תוכנו, שלחו אותה אלינו לפני קביעת הבדיקה כדי שנוכל לוודא התאמה.',
  },
  {
    question: 'כמה זמן אורכת הבדיקה?',
    answer:
      'משך הבדיקה בשטח משתנה לפי היקף הבעיה והנגישות, ובדרך כלל נע בין כשעה לשעתיים. את הזמן המדויק נעריך מראש בשיחת הבירור.',
  },
  {
    question: 'מתי מקבלים את הדוח?',
    answer:
      'לאחר הבדיקה בשטח אנחנו מעבדים את הממצאים ומכינים את הדוח. זמן ההכנה משתנה לפי היקף הבדיקה, ונמסר לכם מראש בהתאם למקרה.',
  },
  {
    question: 'מה קורה אם לא ניתן לקבוע את מקור הנזילה בוודאות?',
    answer:
      'יש מקרים שבהם מקור הנזילה אינו ניתן לקביעה חד־משמעית בבדיקה אחת, בשל מגבלות גישה או מורכבות המבנה. במקרים כאלה נציין זאת בדוח באופן ברור, ונמליץ על הבדיקה או הבירור הנוסף הנדרש.',
  },
  {
    question: 'האם השירות כולל גם תיקון הנזילה?',
    answer:
      'איתור ותיעוד הם שירות נפרד מתיקון. אם נדרש תיקון בעקבות הבדיקה, נסביר מה מומלץ לעשות ונציג הצעה נפרדת וברורה.',
  },
  {
    question: 'באילו אזורים ניתן השירות?',
    answer:
      'אנחנו פועלים בעיקר בצפון הארץ ובאזור השרון. אפשר לברר התאמה לאזור המגורים שלכם בשיחת הבירור.',
  },
];

export default function CourtReportPage() {
  const mainTitleData = {
    title: 'דוח איתור נזילות לביטוח ולהליך משפטי',
    subtitle: 'בדיקה מקצועית, תיעוד ודוח ממצאים מסודר',
    description:
      'בדיקה מקצועית, תיעוד מצולם ודוח ממצאים מסודר — כדי שתוכלו להציג תמונה ברורה לחברת הביטוח, לעורך הדין או לבעל המקצוע שמלווה אתכם.',
    mainImage: {
      src: '/images/court-report-hero.jpg',
      alt: 'בדיקת איתור נזילות ותיעוד לצורך דוח לביטוח ולהליך משפטי',
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'דוח לביטוח ולבית משפט', href: '/leak-detection/court-report' },
    ],
  };

  const expertData = {
    title: 'מה אנחנו בפועל עושים',
    subtitle: 'בדיקה, תיעוד ודוח — לא ייצוג משפטי',
    description:
      'אנחנו מבצעים בדיקת נזילות מקצועית בשטח, מתעדים את הבדיקה והממצאים בתמונות ובהסבר ברור, ומכינים דוח מסודר שניתן להעביר לחברת הביטוח, לעורך הדין, לשמאי או למהנדס שמלווה אתכם. הדוח אינו הבטחה משפטית, ואיננו עורכי דין, שמאים או מומחים מטעם בית המשפט.',
    image: {
      src: '/images/court-report-expert.jpg',
      alt: 'תיעוד ממצאי בדיקת איתור נזילות לצורך דוח',
    },
    features: [
      'בדיקה מקצועית בשטח',
      'תיעוד מצולם של הממצאים',
      'דוח מסודר וברור',
      'שקיפות לגבי מה ניתן לקבוע',
    ],
    benefits: [
      'ניסיון מעשי באיתור נזילות',
      'דוח שאפשר להעביר הלאה',
      'הסבר בגובה העיניים',
      'מחיר שנמסר מראש',
    ],
  };

  const seoData = {
    title: mainTitleData.title,
    description: mainTitleData.description,
    keywords: 'דוח איתור נזילות לביטוח, דוח נזילות לבית משפט, דוח נזקי מים, דוח מקצועי לאיתור נזילות, תיעוד נזילה לביטוח',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/court-report',
    ogTitle: 'דוח איתור נזילות לביטוח ולהליך משפטי | אשף האינסטלציה',
    ogDescription: mainTitleData.description,
    ogImage: '/images/court-report-og.jpg',
  };

  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'who', label: 'למי זה מתאים', href: '#who' },
    { id: 'included', label: 'מה כוללת הבדיקה', href: '#included' },
    { id: 'report-content', label: 'מה מקבלים בדוח', href: '#report-content' },
    { id: 'comparison', label: 'דוח מול חוות דעת', href: '#comparison' },
    { id: 'process', label: 'תהליך העבודה', href: '#process' },
    { id: 'why-us', label: 'למה לבחור בנו', href: '#why-us' },
    { id: 'sample', label: 'דוגמה לדוח', href: '#sample' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
  ];

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={mainTitleData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <article className="space-y-12">
        {/* About Section */}
        <section id="about" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            דוח איתור נזילות לביטוח ולהליך משפטי
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-lg text-gray-700 leading-relaxed">
              כשיש נזק מים שצריך להציג לחברת הביטוח, לעורך דין או לבעל מקצוע אחר, חשוב שהתיעוד יהיה מסודר, ברור ומבוסס
              על בדיקה מקצועית בשטח. אנחנו מגיעים, בודקים, מתעדים בתמונות ובהסבר ברור, ומכינים דוח ממצאים שאפשר
              להעביר הלאה לגורם הרלוונטי — חברת ביטוח, עורך דין, שמאי או מהנדס.
            </p>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 text-blue-950">
              <strong>חשוב לדעת:</strong> אנחנו מספקים דוח ממצאי בדיקה מקצועי, ולא חוות דעת משפטית. איננו עורכי דין,
              שמאים או מומחים מטעם בית המשפט, ואיננו יכולים להבטיח כיצד גורם שלישי — חברת ביטוח, בית משפט או צד
              שכנגד — יתייחס לדוח.
            </div>
          </div>
        </section>

        {/* Who It's For Section */}
        <section id="who" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            למי השירות מתאים?
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'נזקי מים בדירה או בעסק',
              'נזילה בין שכנים',
              'מחלוקת עם קבלן או בעל מקצוע',
              'צורך בתיעוד עבור חברת ביטוח',
              'נזקי רטיבות בקיר, בתקרה או ברצפה',
              'צורך להעביר ממצאים לעורך דין, שמאי או מהנדס',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                <span className="bg-blue-100 text-blue-700 w-7 h-7 rounded-full flex items-center justify-center font-bold shrink-0">
                  ✓
                </span>
                <span className="text-lg text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* What's Included Section */}
        <section id="included" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                מה כוללת הבדיקה?
              </h2>
              <ul className="space-y-3">
                {[
                  'בירור מקדים של המקרה לפני ההגעה',
                  'בדיקה מקצועית בשטח',
                  'שימוש בציוד המתאים לבעיה',
                  'צילום ותיעוד הממצאים',
                  'פירוט הבדיקות שבוצעו',
                  'סיכום ממצאים ברור',
                  'המלצות להמשך טיפול',
                  'תמונות תרמיות או תיעוד צנרת, כאשר נעשה שימוש בציוד כזה',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-md">
              <Image src="/images/court-report-expert.jpg" alt="בדיקה ותיעוד לצורך דוח איתור נזילות" fill className="object-cover" />
            </div>
          </div>
          <p className="mt-6 text-sm text-gray-500 bg-gray-50 rounded-xl p-4">
            בדיקת איתור נזילות מבוססת על ציוד וניסיון מקצועי, אך אין באפשרותנו להבטיח שמקור הנזילה יאותר בוודאות בכל
            מקרה. במקרים מורכבים ייתכן שיידרשו בדיקה נוספת או שיטת בדיקה אחרת.
          </p>
        </section>

        {/* What's in the Report Section */}
        <section id="report-content" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            מה מקבלים בדוח?
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'פרטי הנכס ומזמין הבדיקה',
              'מטרת הבדיקה',
              'אזורים שנבדקו',
              'שיטות וציוד הבדיקה',
              'תמונות וממצאים',
              'מסקנות בגבולות הבדיקה שבוצעה',
              'המלצות להמשך',
              'הסתייגויות ומגבלות הבדיקה',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-blue-50 rounded-xl p-4">
                <span className="text-blue-600 font-bold">✓</span>
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Report vs Expert Opinion Comparison */}
        <section id="comparison" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            דוח בדיקה לעומת חוות דעת מומחה
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">דוח ממצאי בדיקה</h3>
              <p className="text-gray-700 leading-relaxed">
                מתעד את הבדיקה שבוצעה ואת הממצאים בשטח. מתאים לתיעוד ראשוני ולהעברה לחברת ביטוח, לשמאי או לבעל מקצוע
                שמלווה אתכם.
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">חוות דעת מומחה להליך משפטי</h3>
              <p className="text-gray-700 leading-relaxed">
                עשויה לדרוש מבנה, הצהרות או הסמכה מסוימת בהתאם לדרישות ההליך המשפטי הספציפי. לא בכל מקרה נדרש מסמך
                מסוג זה, וחשוב לברר זאת מראש.
              </p>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-amber-950">
            <strong>שימו לב:</strong> אם המסמך מיועד להליך משפטי, מומלץ להעביר אלינו מראש את דרישות עורך הדין ולוודא
            שהשירות שלנו מתאים לצורך, לפני שקובעים את הבדיקה.
          </div>
        </section>

        <MidPageCTA
          title="זקוקים לדוח מסודר בעקבות נזקי מים?"
          subtitle="שיחת ייעוץ קצרה לפני הבדיקה — נבין את המקרה ונברר מהו המסמך הנדרש ומי הגוף שאמור לקבל אותו"
        />

        {/* Process Section */}
        <section id="process" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            תהליך העבודה
          </h2>
          <div className="grid md:grid-cols-5 gap-5">
            {[
              ['1', 'שיחת בירור', 'מבינים את המקרה ומהו המסמך הנדרש'],
              ['2', 'בדיקת התאמה', 'מוודאים שהשירות מתאים לצורך שלכם'],
              ['3', 'בדיקה ותיעוד', 'ביקור בשטח, בדיקה מקצועית ותיעוד מצולם'],
              ['4', 'הכנת דוח', 'עיבוד הממצאים וכתיבת הדוח'],
              ['5', 'מסירה והסבר', 'העברת הדוח ללקוח עם הסבר על הממצאים'],
            ].map(([number, title, text]) => (
              <div key={number} className="text-center bg-white rounded-xl p-5 shadow-md">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {number}
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-us" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            למה לבחור בנו?
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'ניסיון מעשי באיתור נזילות',
              'מגוון אמצעי בדיקה',
              'תיעוד ברור ומסודר',
              'הסבר בגובה העיניים',
              'שקיפות לגבי מה ניתן ומה לא ניתן לקבוע',
              'מחיר שנמסר מראש',
              'שירות באזורי הפעילות האמיתיים שלנו',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 bg-green-50 rounded-xl p-4">
                <svg className="w-5 h-5 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-800 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Sample Report Section */}
        <section id="sample" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">
            דוגמה למבנה הדוח
          </h2>
          <p className="text-center text-gray-500 mb-6 max-w-2xl mx-auto">
            מטעמי פרטיות איננו מפרסמים דוחות אמיתיים של לקוחות. להלן הדמיה של מבנה הדוח בלבד:
          </p>
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-6 max-w-2xl mx-auto">
            <div className="text-center text-sm font-bold text-gray-400 mb-4 uppercase tracking-wide">
              דוגמה להמחשת מבנה הדוח בלבד
            </div>
            <ol className="space-y-2 text-gray-700 list-decimal list-inside">
              <li>פרטי הנכס ומזמין הבדיקה</li>
              <li>מטרת הבדיקה ותיאור התלונה</li>
              <li>אזורים ושיטות שנבדקו</li>
              <li>ממצאים ותמונות</li>
              <li>מסקנות בגבולות הבדיקה</li>
              <li>המלצות להמשך והסתייגויות</li>
            </ol>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <FAQSchema items={faqItems} />
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8 text-center">
            שאלות נפוצות
          </h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="bg-gray-50 rounded-xl p-5 group">
                <summary className="font-bold cursor-pointer text-lg list-none flex justify-between items-center">
                  <span>{item.question}</span>
                  <span className="text-blue-500 text-2xl font-light group-open:rotate-45 transition-transform duration-200">+</span>
                </summary>
                <p className="mt-3 text-gray-600 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-lg text-white text-center">
          <h2 className="text-3xl font-bold mb-4">צריכים דוח מסודר בעקבות נזקי מים?</h2>
          <p className="text-xl text-blue-100 mb-7 max-w-2xl mx-auto">
            שלחו תיאור קצר של המקרה, תמונות אם קיימות, ולמי מיועד הדוח. נבדוק מראש אם השירות מתאים לצורך שלכם.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href={phoneHref} className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              התקשרו לייעוץ — {phoneDisplay}
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-colors">
              שלחו פרטים ב-WhatsApp
            </a>
          </div>
        </section>
      </article>
    </LeakDetectionLayout>
  );
}
