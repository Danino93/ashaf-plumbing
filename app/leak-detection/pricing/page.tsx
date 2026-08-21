import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import FAQSchema from '@/app/components/FAQSchema';
import MidPageCTA from '@/app/components/MidPageCTA';
import PhoneCallLink from '@/app/components/PhoneCallLink';
import PhoneNumberText from '@/app/components/PhoneNumberText';

export const metadata: Metadata = {
  title: 'מחיר איתור נזילות מ-1,200 ₪ ✔️ ללא הפתעות | אשף האינסטלציה',
  description:
    'כמה עולה איתור נזילה? מ-1,200 ₪ בהתאם לסוג הבדיקה — מצלמה תרמית, איתור משולב או דוח מקצועי. מחיר סופי וברור לפני תחילת העבודה. חייגו לבדיקה.',
  keywords:
    'מחיר איתור נזילות, איתור נזילות מחיר, כמה עולה איתור נזילה, בדיקת נזילות מים מחיר, מצלמה תרמית איתור נזילות מחיר',
  alternates: {
    canonical: 'https://ashaf-d.com/leak-detection/pricing',
  },
  openGraph: {
    title: 'מחיר איתור נזילות מ-1,200 ₪ ✔️ ללא הפתעות | אשף האינסטלציה',
    description:
      'כמה עולה איתור נזילה? מ-1,200 ₪ בהתאם לסוג הבדיקה. מחיר ברור לפני תחילת העבודה, ללא הפתעות.',
    url: 'https://ashaf-d.com/leak-detection/pricing',
    type: 'website',
    locale: 'he_IL',
    siteName: 'אשף האינסטלציה',
    images: [
      {
        url: '/images/leak-detection-hero.jpg',
        width: 1920,
        height: 1080,
        alt: 'מחיר איתור נזילות מים',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'מחיר איתור נזילות מ-1,200 ₪ | אשף האינסטלציה',
    description: 'כמה עולה איתור נזילה? מ-1,200 ₪, מחיר ברור לפני תחילת העבודה.',
  },
};

const whatsappHref = 'https://wa.me/972524516082';

const faqItems = [
  {
    question: 'כמה עולה איתור נזילה?',
    answer:
      'המחיר משתנה לפי סוג הנכס, מיקום הנזילה, מורכבות הגישה והטכנולוגיה הנדרשת. לאחר שיחת אבחון קצרה נסביר מה צפוי להידרש ונמסור מחיר ברור לפני תחילת העבודה.',
  },
  {
    question: 'מה כלול במחיר הבדיקה?',
    answer:
      'הבדיקה כוללת אבחון ראשוני, שימוש בציוד המתאים למקרה, איתור מקור הנזילה והסבר מקצועי על הממצאים והמשך הטיפול. כאשר נדרש דוח מקצועי, היקפו והמחיר שלו יסוכמו מראש.',
  },
  {
    question: 'האם בדיקה במצלמה תרמית תמיד מספיקה?',
    answer:
      'לא תמיד. מצלמה תרמית היא כלי מרכזי, אך במקרים מסוימים נדרשים גם מד לחות, בדיקת לחץ, ציוד אקוסטי או סיב אופטי. השיטה נבחרת לפי סוג התקלה ולא באופן אוטומטי.',
  },
  {
    question: 'האם המחיר כולל גם את תיקון הנזילה?',
    answer:
      'איתור ותיקון הן פעולות שונות. לאחר האיתור נסביר מה נדרש לתיקון ונציג הצעה נפרדת וברורה, כדי שלא יהיו הפתעות.',
  },
  {
    question: 'האם אפשר לקבל מחיר בטלפון?',
    answer:
      'במקרים רבים אפשר לתת הערכת מחיר לאחר מספר שאלות ותמונות ב-WhatsApp. במקרים מורכבים המחיר הסופי נקבע לאחר הבנת היקף הבדיקה והציוד הנדרש.',
  },
  {
    question: 'האם מקבלים דוח לצורך ביטוח?',
    answer:
      'ניתן להזמין דוח מקצועי הכולל את הממצאים והתיעוד הנדרש בהתאם למקרה. מומלץ לציין כבר בשיחה אם הדוח מיועד לחברת ביטוח, שמאי או הליך משפטי.',
  },
];

export default function LeakDetectionPricingPage() {
  const seoData = {
    title: 'מחיר איתור נזילות מ-1,200 ₪ ✔️ ללא הפתעות | אשף האינסטלציה',
    description: 'כמה עולה איתור נזילה? מ-1,200 ₪ בהתאם לסוג הבדיקה, מחיר סופי לפני תחילת העבודה.',
    keywords: 'מחיר איתור נזילות, כמה עולה איתור נזילה, בדיקת נזילות מים מחיר',
    canonicalUrl: 'https://ashaf-d.com/leak-detection/pricing',
    ogTitle: 'מחיר איתור נזילות מ-1,200 ₪ | אשף האינסטלציה',
    ogDescription: 'מחיר שקוף, בדיקה מקצועית והסבר ברור לפני תחילת העבודה. החל מ-1,200 ₪.',
    ogImage: '/images/leak-detection-hero.jpg',
  };

  const mainTitleData = {
    title: 'מחיר איתור נזילות מים',
    subtitle: 'מחיר ברור לפני תחילת העבודה',
    description:
      'עלות הבדיקה נקבעת לפי סוג הנזילה והציוד הנדרש. בשיחה קצרה נבין את המקרה, נסביר מה צפוי להידרש ונמנע הפתעות במחיר.',
    mainImage: {
      src: '/images/leak-detection-hero.jpg',
      alt: 'מחיר בדיקת איתור נזילות מים',
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'מחיר איתור נזילות', href: '/leak-detection/pricing' },
    ],
  };

  const expertData = {
    title: 'מה באמת קובע את מחיר האיתור?',
    subtitle: 'מתאימים את הבדיקה לתקלה — לא להפך',
    description:
      'נזילה גלויה בקיר אינה דומה לנזילה תת־רצפתית או לצנרת חוץ. המחיר מושפע מהגישה, היקף הבדיקה והשילוב בין מצלמה תרמית, מד לחות, ציוד אקוסטי, בדיקת לחץ או סיב אופטי.',
    image: {
      src: '/images/leak-detection-expert.jpg',
      alt: 'מומחה בודק עלות איתור נזילה',
    },
    features: [
      'אבחון ראשוני לפני הגעה',
      'בחירת ציוד לפי סוג הנזילה',
      'מחיר מוסכם לפני תחילת העבודה',
      'הסבר ברור על הממצאים',
    ],
    benefits: [
      'נמנעים מבדיקות מיותרות',
      'מצמצמים הרס וניחושים',
      'מבינים מראש מה כלול',
      'מקבלים המלצות להמשך טיפול',
    ],
  };

  const navigationData = [
    { id: 'pricing-options', label: 'סוגי בדיקות', href: '#pricing-options' },
    { id: 'price-factors', label: 'מה משפיע על המחיר', href: '#price-factors' },
    { id: 'included', label: 'מה כלול', href: '#included' },
    { id: 'process', label: 'איך מקבלים מחיר', href: '#process' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
  ];

  const pricingOptions = [
    {
      title: 'בדיקה ממוקדת',
      subtitle: 'למוקד רטיבות או אזור חשוד',
      icon: '🎯',
      items: ['אבחון האזור החשוד', 'סריקה תרמית ומדידת לחות לפי הצורך', 'איתור מקור התקלה', 'הסבר והמלצה להמשך'],
      priceLabel: 'טווח שוק: 1,200–1,800 ₪',
    },
    {
      title: 'איתור משולב',
      subtitle: 'לנזילה נסתרת או מקרה מורכב',
      icon: '🔎',
      items: ['שילוב מספר אמצעי איתור', 'בדיקת לחץ או ציוד אקוסטי לפי הצורך', 'מיפוי מוקדי הרטיבות', 'סיכום מקצועי של הממצאים'],
      priceLabel: 'טווח שוק: 1,600–2,300 ₪',
      featured: true,
    },
    {
      title: 'בדיקה ודוח מקצועי',
      subtitle: 'לביטוח, שמאי או מחלוקת בין שכנים',
      icon: '📄',
      items: ['בדיקה מקצועית בשטח', 'תיעוד ממצאים ותמונות', 'פירוט מקור הנזילה ככל שניתן', 'דוח בהתאם לצורך שסוכם מראש'],
      priceLabel: 'טווח שוק: 1,550–2,200 ₪',
    },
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
        <section id="pricing-options" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-bold mb-4">
              בלי מחיר אוטומטי שלא מתאים לתקלה
            </span>
            <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
              סוגי בדיקות איתור נזילות
            </h2>
            <p className="text-lg text-gray-600">
              במקום למכור חבילה קבועה, מתאימים את הבדיקה לסימנים בשטח. כך משלמים על מה שהמקרה באמת דורש.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {pricingOptions.map((option) => (
              <div
                key={option.title}
                className={`relative rounded-2xl p-6 border-2 shadow-md flex flex-col ${
                  option.featured ? 'border-blue-600 bg-gradient-to-b from-blue-50 to-white' : 'border-gray-100 bg-white'
                }`}
              >
                {option.featured && (
                  <span className="absolute -top-3 right-6 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    מתאים לרוב המקרים המורכבים
                  </span>
                )}
                <div className="text-4xl mb-3">{option.icon}</div>
                <h3 className="text-2xl font-bold mb-1">{option.title}</h3>
                <p className="text-gray-600 mb-5">{option.subtitle}</p>
                <ul className="space-y-3 mb-6 flex-1">
                  {option.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-gray-50 rounded-xl p-4 text-center mb-4">
                  <span className="font-bold text-blue-800">{option.priceLabel}</span>
                </div>
                <PhoneCallLink className="bg-blue-600 text-white text-center px-5 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                  קבלת הערכת מחיר
                </PhoneCallLink>
              </div>
            ))}
          </div>
          <div className="mt-7 bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm md:text-base text-amber-950">
            <strong>חשוב לדעת:</strong> הטווחים מבוססים על השוואת מחירונים ציבוריים בישראל ונועדו להמחשה בלבד.
            המחיר הסופי נקבע לפי מורכבות המקרה, השטח, הנגישות והציוד הנדרש. המחיר נמסר ומאושר לפני תחילת העבודה.
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            ממוצע מחירי איתור נזילות בשוק
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-right">
              <thead>
                <tr className="bg-blue-50 text-blue-950">
                  <th className="p-4 border border-blue-100">סוג הבדיקה</th>
                  <th className="p-4 border border-blue-100">טווח נפוץ</th>
                  <th className="p-4 border border-blue-100">ממוצע משוער</th>
                  <th className="p-4 border border-blue-100">מתאים בעיקר ל־</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['איתור במצלמה תרמית', '1,200–1,800 ₪', 'כ־1,500 ₪', 'מוקד נזילה בדירה, קיר או רצפה'],
                  ['איתור משולב תרמי ואקוסטי', '1,600–2,300 ₪', 'כ־1,950 ₪', 'נזילה נסתרת או מקרה מורכב'],
                  ['איתור באמצעות גז', '1,700–2,500 ₪', 'כ־2,050 ₪', 'קווי מים חיצוניים ותת־קרקעיים'],
                  ['צילום בסיב אופטי', '1,800–2,500 ₪', 'כ־2,100 ₪', 'צנרת, ביוב ומערכות עם גישה מתאימה'],
                  ['איתור ודוח מקצועי', '1,550–2,200 ₪', 'כ־1,850 ₪', 'ביטוח, שמאי או מחלוקת בין שכנים'],
                ].map(([method, range, average, suitableFor]) => (
                  <tr key={method} className="odd:bg-white even:bg-gray-50">
                    <td className="p-4 border border-gray-200 font-bold">{method}</td>
                    <td className="p-4 border border-gray-200">{range}</td>
                    <td className="p-4 border border-gray-200 text-blue-700 font-bold">{average}</td>
                    <td className="p-4 border border-gray-200 text-gray-600">{suitableFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            הטווחים עשויים להיות לפני או אחרי מע״מ בהתאם לספק, ואינם כוללים בהכרח תיקון, פתיחת קיר או עבודות שיקום.
          </p>
        </section>

        <section id="price-factors" className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            מה משפיע על מחיר איתור נזילה?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              ['🏠', 'סוג הנכס', 'דירה, בית פרטי, עסק או שטח חוץ דורשים גישה וציוד שונים.'],
              ['📍', 'מיקום הנזילה', 'קיר, תקרה, רצפה, צנרת סמויה או קו תת־קרקעי משפיעים על מורכבות הבדיקה.'],
              ['🧰', 'הציוד הנדרש', 'מצלמה תרמית, מד לחות, ציוד אקוסטי, בדיקת לחץ או סיב אופטי.'],
              ['🔢', 'מספר המוקדים', 'בדיקת מוקד יחיד שונה ממיפוי מספר אזורים או מערכת שלמה.'],
              ['🚧', 'נגישות לצנרת', 'גישה מוגבלת, ריצוף, קירות עבים או תשתית ישנה עשויים להאריך את הבדיקה.'],
              ['📄', 'צורך בדוח', 'דוח לביטוח או לחוות דעת דורש תיעוד והיקף פירוט שמסוכמים מראש.'],
            ].map(([icon, title, text]) => (
              <div key={title} className="bg-white rounded-xl p-5 shadow-md">
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <MidPageCTA
          title="רוצים לדעת כמה הבדיקה צפויה לעלות?"
          subtitle="שלחו תמונה או סרטון ב-WhatsApp וקבלו הכוונה ראשונית לפני ההגעה"
        />

        <section id="included" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
                מה כלול בבדיקת איתור נזילות?
              </h2>
              <ul className="space-y-4">
                {[
                  'שיחת אבחון והבנת הסימנים לפני ההגעה',
                  'בדיקה ויזואלית של האזור והמערכות הרלוונטיות',
                  'שימוש בציוד המתאים למקרה ולא באופן אוטומטי',
                  'איתור מקור הנזילה ככל שתנאי השטח מאפשרים',
                  'הסבר ברור על הממצאים והמלצה להמשך',
                  'הצעת תיקון נפרדת ושקופה, אם נדרש תיקון',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="bg-blue-100 text-blue-700 w-7 h-7 rounded-full flex items-center justify-center font-bold shrink-0">✓</span>
                    <span className="text-lg text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-md">
              <Image src="/images/leak-detection-about.jpg" alt="ציוד לבדיקת איתור נזילות" fill className="object-cover" />
            </div>
          </div>
        </section>

        <section id="process" className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg">
          <h2 className="text-3xl font-bold mb-8 text-center">איך מקבלים מחיר מדויק?</h2>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              ['1', 'מתארים את הבעיה', 'איפה הופיעה הרטיבות, מתי התחילה ומה כבר נבדק.'],
              ['2', 'שולחים תמונות', 'תמונות או סרטון מסייעים להבין את סוג המקרה מראש.'],
              ['3', 'מקבלים הכוונה', 'נסביר איזו בדיקה צפויה להתאים ומה כלול בה.'],
              ['4', 'מאשרים מחיר', 'המחיר מסוכם לפני תחילת העבודה — בלי הפתעות.'],
            ].map(([number, title, text]) => (
              <div key={number} className="text-center bg-white rounded-xl p-5 shadow-md">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {number}
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <PhoneCallLink className="bg-blue-600 text-white px-8 py-4 rounded-xl text-center font-bold hover:bg-blue-700 transition-colors">
              התקשרו <PhoneNumberText />
            </PhoneCallLink>
            <a href={whatsappHref} className="bg-green-600 text-white px-8 py-4 rounded-xl text-center font-bold hover:bg-green-700 transition-colors">
              שליחת תמונות ב-WhatsApp
            </a>
          </div>
        </section>

        <section id="faq" className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
          <FAQSchema items={faqItems} />
          <h2 className="text-3xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
            שאלות נפוצות על מחיר איתור נזילות
          </h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="bg-gray-50 p-5 rounded-xl group">
                <summary className="font-bold cursor-pointer text-lg">{item.question}</summary>
                <p className="mt-3 text-gray-600 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-lg text-white text-center">
          <h2 className="text-3xl font-bold mb-4">מחיר ברור מתחיל באבחון נכון</h2>
          <p className="text-xl text-blue-100 mb-7">ספרו לנו מה אתם רואים ונכוון אתכם לבדיקה המתאימה למקרה.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <PhoneCallLink className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
              חייגו עכשיו
            </PhoneCallLink>
            <a href={whatsappHref} className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-colors">
              פנייה ב-WhatsApp
            </a>
          </div>
        </section>
      </article>
    </LeakDetectionLayout>
  );
}