"use client";

import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { createServiceSchema } from '@/lib/metadata/schemas';
import type { CityInfo, ServiceInfo } from '@/lib/metadata/types';

type LocalLeakDetectionAreaPageProps = {
  city: {
    id: string;
    name: string;
    nameInEnglish: string;
    region: string;
    description: string;
    latitude: number;
    longitude: number;
    heroImage: string;
    expertImage: string;
    neighborhoods: string[];
    localIssues: string[];
    nearby: string;
  };
};

export default function LocalLeakDetectionAreaPage({ city }: LocalLeakDetectionAreaPageProps) {
  const serviceInfo: ServiceInfo = {
    id: 'leak-detection',
    name: 'איתור נזילות',
    description: `שירות מקצועי לאיתור נזילות ב${city.name} והסביבה באמצעות מצלמה תרמית, ציוד אקוסטי וסיב אופטי.`,
    shortDescription: `איתור נזילות ב${city.name} ללא הרס`,
    features: [
      'איתור נזילות ללא הרס',
      'מצלמה תרמית וציוד אקוסטי',
      'בדיקת רטיבות בקירות וברצפה',
      'דוח ממצאים ברור',
      'זמינות לקריאות דחופות',
    ],
    benefits: [
      'איתור מקור הנזילה לפני שבירת קירות',
      'צמצום נזקי רטיבות ועובש',
      'חיסכון בזמן ובעלויות תיקון',
      'התאמת פתרון לסוג המבנה והצנרת',
    ],
    images: [
      {
        url: city.heroImage,
        width: 1200,
        height: 630,
        alt: `איתור נזילות ב${city.name}`,
      },
    ],
    priceRange: '₪₪₪',
  };

  const cityInfo: CityInfo = {
    id: city.id,
    name: city.name,
    nameInEnglish: city.nameInEnglish,
    region: city.region,
    description: city.description,
    coordinates: {
      latitude: city.latitude,
      longitude: city.longitude,
    },
    nearbyAreas: city.neighborhoods,
  };

  const canonical = `https://ashaf-d.com/leak-detection/service-areas/${city.id}`;
  const seoData = {
    title: `איתור נזילות ב${city.name} | מאתר נזילות מקצועי 24/7 | אשף האינסטלציה`,
    description: `איתור נזילות ב${city.name} והסביבה עם מצלמה תרמית וציוד מתקדם. בדיקת נזילות בקירות, מתחת לריצוף ובצנרת. שירות מקצועי, הגעה מהירה ומחירים הוגנים.`,
    keywords: [
      `איתור נזילות ב${city.name}`,
      `מאתר נזילות ${city.name}`,
      `בדיקת נזילות ${city.name}`,
      `מצלמה תרמית ${city.name}`,
      `איתור רטיבות ${city.name}`,
      `נזילה בקיר ${city.name}`,
    ],
    openGraph: {
      title: `איתור נזילות ב${city.name} | שירות מקצועי`,
      description: `מומחים לאיתור נזילות ב${city.name} ללא הרס מיותר, עם ציוד מתקדם ודוח ברור.`,
      url: canonical,
      images: [{ url: city.heroImage, alt: `איתור נזילות ב${city.name}` }],
    },
    other: { canonicalUrl: canonical },
    schema: createServiceSchema(serviceInfo, cityInfo),
  };

  const heroData = {
    title: `איתור נזילות ב${city.name}`,
    subtitle: 'בדיקה מקצועית ללא הרס מיותר',
    description: `שירות איתור נזילות ב${city.name} והסביבה עם ציוד מתקדם, ניסיון בשטח ודגש על אבחון מדויק לפני תיקון.`,
    mainImage: {
      src: city.heroImage,
      alt: `איתור נזילות מקצועי ב${city.name}`,
    },
    breadcrumbs: [
      { label: 'דף הבית', href: '/' },
      { label: 'איתור נזילות', href: '/leak-detection' },
      { label: 'אזורי שירות', href: '/leak-detection/service-areas' },
      { label: city.name, href: `/leak-detection/service-areas/${city.id}` },
    ],
  };

  const expertData = {
    title: `מאתר נזילות מומחה ב${city.name}`,
    subtitle: 'אבחון מדויק, ציוד מתקדם ושירות אמין',
    description: `ב${city.name} יש שילוב של בנייה חדשה, בתים ותיקים ותשתיות שונות. לכן הבדיקה מתבצעת לפי סוג המבנה, סימני הרטיבות ומיקום הצנרת בפועל.`,
    image: {
      src: city.expertImage,
      alt: `מומחה לאיתור נזילות ב${city.name}`,
    },
    features: serviceInfo.features,
    benefits: serviceInfo.benefits,
  };

  const navigationData = [
    { id: 'about', label: 'אודות השירות', href: '#about' },
    { id: 'local-issues', label: 'בעיות נפוצות', href: '#local-issues' },
    { id: 'neighborhoods', label: 'שכונות ואזורים', href: '#neighborhoods' },
    { id: 'pricing', label: 'מחירון', href: '#pricing' },
    { id: 'service-areas', label: 'אזורי שירות', href: '#service-areas' },
    { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
  ];

  const mainTitleData = {
    title: `איתור נזילות מים ב${city.name}`,
    subtitle: 'מומחים לאיתור נזילות סמויות',
    description: `בדיקה מקצועית לנזילות בקירות, ברצפה, בצנרת מים ובאזורים רטובים ב${city.name}. המטרה היא למצוא את מקור הבעיה לפני שמתחילים לשבור או להחליף חלקים.`,
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={[
        { name: 'לקוח מקומי', rating: 5, text: `הגיעו מהר ל${city.name}, בדקו בצורה מסודרת והסבירו בדיוק מאיפה מגיעה הרטיבות.`, location: city.name },
        { name: 'משפחה מהאזור', rating: 5, text: 'איתרו נזילה בלי לשבור את כל הקיר. עבודה מקצועית ונקייה.', location: city.neighborhoods[0] || city.name },
        { name: 'בעל דירה', rating: 5, text: 'קיבלנו דוח ברור והמלצה לתיקון. שירות אמין מאוד.', location: city.nearby },
      ]}
    >
      <div className="prose max-w-none">
        <section id="about" className="rounded-xl bg-white p-6 shadow-sm border border-blue-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">מתי מזמינים איתור נזילות ב{city.name}?</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            אם מופיעים כתמי רטיבות, קילופי צבע, ריח עובש, חשבון מים גבוה או ירידה בלחץ המים, כדאי לבצע איתור מקצועי לפני תיקון נקודתי.
            ב{city.name} אנו בודקים את מקור הנזילה באמצעות מצלמה תרמית, בדיקות לחות וציוד האזנה, כדי להבדיל בין נזילה פעילה, עיבוי, חדירת מי גשם או בעיית איטום.
          </p>
        </section>

        <section id="local-issues" className="my-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-5">בעיות נפוצות שאנחנו פוגשים ב{city.name}</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {city.localIssues.map((issue) => (
              <div key={issue} className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                <h3 className="font-bold text-blue-900 mb-2">{issue}</h3>
                <p className="text-gray-700">
                  הבדיקה מתחילה בסימנים הגלויים וממשיכה למיפוי מקור הרטיבות, כדי שלא לטפל רק בסימפטום אלא במקור הבעיה.
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="neighborhoods" className="my-10 rounded-xl bg-gray-50 p-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">שירות בשכונות ובאזורים סביב {city.name}</h2>
          <p className="text-gray-700 mb-4">
            השירות ניתן בכל אזורי {city.name} וביישובים הסמוכים. אנחנו מתאימים את שיטת הבדיקה לבנייה המקומית, לגיל הצנרת ולסוג הבעיה.
          </p>
          <div className="flex flex-wrap gap-2">
            {city.neighborhoods.map((area) => (
              <span key={area} className="rounded-full bg-white border border-blue-100 px-4 py-2 text-blue-800 font-medium">
                {area}
              </span>
            ))}
          </div>
        </section>
      </div>
    </LeakDetectionLayout>
  );
}
