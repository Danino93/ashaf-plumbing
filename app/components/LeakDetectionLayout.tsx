"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Header from '@/app/components/Header';
import Sidebar from '@/app/components/Sidebar';
import ErrorBoundary from '@/app/components/ErrorBoundary';
import { useDynamicPhone } from '@/app/lib/useDynamicPhone';
import Link from 'next/link';

// Below-fold sections — code-split into separate chunks so the initial JS bundle is small.
// ssr: true keeps the SEO content in the SSR HTML; only the client JS is deferred.
const Footer = dynamic(() => import('@/app/components/Footer'), { loading: () => null });
const PriceSection = dynamic(() => import('@/app/components/PriceSection'), { loading: () => null });
const ServiceAreasSection = dynamic(() => import('@/app/components/ServiceAreasSection'), { loading: () => null });
const ServicesSection = dynamic(() => import('@/app/components/ServicesSection'), { loading: () => null });
const LeakDetectionGallery = dynamic(() => import('@/app/components/LeakDetectionGallery'), { loading: () => null });
import { PageMetadata, SchemaOrgService } from '@/lib/metadata/types';

// מפת קרבה גיאוגרפית — כל עיר עם ערים שכנות
const NEARBY_CITIES_MAP: Record<string, { name: string; slug: string }[]> = {
  haifa: [
    { name: 'קריות', slug: 'krayot' },
    { name: 'קריית אתא', slug: 'kiryat-ata' },
    { name: 'נשר', slug: 'nesher' },
    { name: 'טירת הכרמל', slug: 'tirat-carmel' },
    { name: 'טבעון', slug: 'tivon' },
    { name: 'עכו', slug: 'akko' },
    { name: 'נהריה', slug: 'nahariya' },
    { name: 'יוקנעם', slug: 'yokneam' },
  ],
  krayot: [
    { name: 'חיפה', slug: 'haifa' },
    { name: 'קריית אתא', slug: 'kiryat-ata' },
    { name: 'עכו', slug: 'akko' },
    { name: 'נשר', slug: 'nesher' },
    { name: 'טבעון', slug: 'tivon' },
    { name: 'נהריה', slug: 'nahariya' },
  ],
  akko: [
    { name: 'חיפה', slug: 'haifa' },
    { name: 'קריות', slug: 'krayot' },
    { name: 'נהריה', slug: 'nahariya' },
    { name: 'כרמיאל', slug: 'karmiel' },
    { name: 'עכו', slug: 'akko' },
  ],
  nahariya: [
    { name: 'עכו', slug: 'akko' },
    { name: 'חיפה', slug: 'haifa' },
    { name: 'שלומי', slug: 'shlomi' },
    { name: 'מעלות', slug: 'maalot' },
    { name: 'כרמיאל', slug: 'karmiel' },
  ],
  karmiel: [
    { name: 'עכו', slug: 'akko' },
    { name: 'נהריה', slug: 'nahariya' },
    { name: 'מעלות', slug: 'maalot' },
    { name: 'נוף הגליל', slug: 'nof-hagalil' },
    { name: 'כפר ורדים', slug: 'kfar-vradim' },
  ],
  maalot: [
    { name: 'נהריה', slug: 'nahariya' },
    { name: 'כרמיאל', slug: 'karmiel' },
    { name: 'שלומי', slug: 'shlomi' },
    { name: 'כפר ורדים', slug: 'kfar-vradim' },
  ],
  shlomi: [
    { name: 'נהריה', slug: 'nahariya' },
    { name: 'מעלות', slug: 'maalot' },
    { name: 'עכו', slug: 'akko' },
  ],
  'kfar-vradim': [
    { name: 'כרמיאל', slug: 'karmiel' },
    { name: 'מעלות', slug: 'maalot' },
    { name: 'נהריה', slug: 'nahariya' },
  ],
  'nof-hagalil': [
    { name: 'כרמיאל', slug: 'karmiel' },
    { name: 'מגדל העמק', slug: 'migdal-haemek' },
    { name: 'עפולה', slug: 'afula' },
    { name: 'טבריה', slug: 'tiberias' },
  ],
  'migdal-haemek': [
    { name: 'נוף הגליל', slug: 'nof-hagalil' },
    { name: 'עפולה', slug: 'afula' },
    { name: 'יוקנעם', slug: 'yokneam' },
  ],
  afula: [
    { name: 'נוף הגליל', slug: 'nof-hagalil' },
    { name: 'מגדל העמק', slug: 'migdal-haemek' },
    { name: 'טבריה', slug: 'tiberias' },
  ],
  tiberias: [
    { name: 'נוף הגליל', slug: 'nof-hagalil' },
    { name: 'עפולה', slug: 'afula' },
    { name: 'יוקנעם', slug: 'yokneam' },
  ],
  tivon: [
    { name: 'חיפה', slug: 'haifa' },
    { name: 'קריות', slug: 'krayot' },
    { name: 'יוקנעם', slug: 'yokneam' },
    { name: 'רמת ישי', slug: 'ramat-yishai' },
  ],
  yokneam: [
    { name: 'חיפה', slug: 'haifa' },
    { name: 'טבעון', slug: 'tivon' },
    { name: 'מגדל העמק', slug: 'migdal-haemek' },
  ],
  'ramat-yishai': [
    { name: 'חיפה', slug: 'haifa' },
    { name: 'טבעון', slug: 'tivon' },
    { name: 'יוקנעם', slug: 'yokneam' },
    { name: 'נוף הגליל', slug: 'nof-hagalil' },
  ],
  netanya: [
    { name: 'חדרה', slug: 'hadera' },
    { name: 'כפר סבא', slug: 'kfar-saba' },
    { name: 'רעננה', slug: 'raanana' },
    { name: 'הרצליה', slug: 'herzliya' },
    { name: 'אור עקיבא', slug: 'or-akiva' },
  ],
  hadera: [
    { name: 'נתניה', slug: 'netanya' },
    { name: 'קיסריה', slug: 'caesarea' },
    { name: 'בנימינה', slug: 'binyamina' },
    { name: 'אור עקיבא', slug: 'or-akiva' },
  ],
  caesarea: [
    { name: 'חדרה', slug: 'hadera' },
    { name: 'בנימינה', slug: 'binyamina' },
    { name: 'אור עקיבא', slug: 'or-akiva' },
    { name: 'נתניה', slug: 'netanya' },
  ],
  binyamina: [
    { name: 'קיסריה', slug: 'caesarea' },
    { name: 'חדרה', slug: 'hadera' },
    { name: 'אור עקיבא', slug: 'or-akiva' },
  ],
  'or-akiva': [
    { name: 'קיסריה', slug: 'caesarea' },
    { name: 'חדרה', slug: 'hadera' },
    { name: 'בנימינה', slug: 'binyamina' },
    { name: 'נתניה', slug: 'netanya' },
  ],
  'kfar-saba': [
    { name: 'רעננה', slug: 'raanana' },
    { name: 'נתניה', slug: 'netanya' },
    { name: 'הרצליה', slug: 'herzliya' },
    { name: 'הוד השרון', slug: 'hod-hasharon' },
  ],
  raanana: [
    { name: 'כפר סבא', slug: 'kfar-saba' },
    { name: 'הרצליה', slug: 'herzliya' },
    { name: 'הוד השרון', slug: 'hod-hasharon' },
    { name: 'נתניה', slug: 'netanya' },
  ],
  herzliya: [
    { name: 'תל אביב', slug: 'tel-aviv' },
    { name: 'רעננה', slug: 'raanana' },
    { name: 'כפר סבא', slug: 'kfar-saba' },
    { name: 'הוד השרון', slug: 'hod-hasharon' },
  ],
  'hod-hasharon': [
    { name: 'רעננה', slug: 'raanana' },
    { name: 'כפר סבא', slug: 'kfar-saba' },
    { name: 'הרצליה', slug: 'herzliya' },
    { name: 'פתח תקווה', slug: 'petah-tikva' },
  ],
  'tel-aviv': [
    { name: 'הרצליה', slug: 'herzliya' },
    { name: 'רמת גן', slug: 'ramat-gan' },
    { name: 'גבעתיים', slug: 'givatayim' },
    { name: 'בני ברק', slug: 'bnei-brak' },
    { name: 'חולון', slug: 'holon' },
    { name: 'בת ים', slug: 'bat-yam' },
  ],
  'ramat-gan': [
    { name: 'תל אביב', slug: 'tel-aviv' },
    { name: 'גבעתיים', slug: 'givatayim' },
    { name: 'בני ברק', slug: 'bnei-brak' },
    { name: 'חולון', slug: 'holon' },
  ],
  givatayim: [
    { name: 'תל אביב', slug: 'tel-aviv' },
    { name: 'רמת גן', slug: 'ramat-gan' },
    { name: 'בני ברק', slug: 'bnei-brak' },
  ],
  'bnei-brak': [
    { name: 'תל אביב', slug: 'tel-aviv' },
    { name: 'רמת גן', slug: 'ramat-gan' },
    { name: 'גבעתיים', slug: 'givatayim' },
    { name: 'הוד השרון', slug: 'hod-hasharon' },
  ],
  holon: [
    { name: 'תל אביב', slug: 'tel-aviv' },
    { name: 'בת ים', slug: 'bat-yam' },
    { name: 'רמת גן', slug: 'ramat-gan' },
  ],
  'bat-yam': [
    { name: 'תל אביב', slug: 'tel-aviv' },
    { name: 'חולון', slug: 'holon' },
    { name: 'רמת גן', slug: 'ramat-gan' },
  ],
  nesher: [
    { name: 'חיפה', slug: 'haifa' },
    { name: 'קריות', slug: 'krayot' },
    { name: 'קריית אתא', slug: 'kiryat-ata' },
    { name: 'טבעון', slug: 'tivon' },
    { name: 'טירת הכרמל', slug: 'tirat-carmel' },
  ],
  'tirat-carmel': [
    { name: 'חיפה', slug: 'haifa' },
    { name: 'קריות', slug: 'krayot' },
    { name: 'עתלית', slug: 'atlit' },
  ],
  atlit: [
    { name: 'טירת הכרמל', slug: 'tirat-carmel' },
    { name: 'חיפה', slug: 'haifa' },
    { name: 'קיסריה', slug: 'caesarea' },
  ],
  'petah-tikva': [
    { name: 'הוד השרון', slug: 'hod-hasharon' },
    { name: 'בני ברק', slug: 'bnei-brak' },
    { name: 'רמת גן', slug: 'ramat-gan' },
    { name: 'תל אביב', slug: 'tel-aviv' },
  ],
};

// עמודי ערים שיש להם FAQ משלהם בתוך התוכן — שם לא מציגים את ה-FAQ התבניתי של ה-layout
// (הוא חזר כמעט מילה במילה ב-35 עמודים עם החלפת שם העיר בלבד).
const CITIES_WITH_OWN_FAQ = new Set([
  'atlit', 'bat-yam', 'bnei-brak', 'caesarea', 'givatayim', 'hadera', 'herzliya',
  'hod-hasharon', 'kfar-saba', 'kiryat-ata', 'krayot', 'migdal-haemek', 'nahariya',
  'nesher', 'nof-hagalil', 'petah-tikva', 'raanana', 'ramat-gan', 'ramat-yishai',
  'tirat-carmel', 'tivon', 'yokneam',
  'afula', 'akko', 'binyamina', 'haifa', 'holon', 'karmiel', 'kfar-vradim', 'maalot',
  'netanya', 'or-akiva', 'shlomi', 'tel-aviv', 'tiberias',
]);

// כל ערי האיתור נזילות — לשימוש בעמודי תתי-שירות
const ALL_LEAK_DETECTION_CITIES = [
  { name: 'חיפה', slug: 'haifa' },
  { name: 'קריות', slug: 'krayot' },
  { name: 'קריית אתא', slug: 'kiryat-ata' },
  { name: 'עכו', slug: 'akko' },
  { name: 'נהריה', slug: 'nahariya' },
  { name: 'כרמיאל', slug: 'karmiel' },
  { name: 'מעלות', slug: 'maalot' },
  { name: 'שלומי', slug: 'shlomi' },
  { name: 'כפר ורדים', slug: 'kfar-vradim' },
  { name: 'נוף הגליל', slug: 'nof-hagalil' },
  { name: 'מגדל העמק', slug: 'migdal-haemek' },
  { name: 'עפולה', slug: 'afula' },
  { name: 'טבריה', slug: 'tiberias' },
  { name: 'טבעון', slug: 'tivon' },
  { name: 'יוקנעם', slug: 'yokneam' },
  { name: 'רמת ישי', slug: 'ramat-yishai' },
  { name: 'נתניה', slug: 'netanya' },
  { name: 'חדרה', slug: 'hadera' },
  { name: 'קיסריה', slug: 'caesarea' },
  { name: 'בנימינה', slug: 'binyamina' },
  { name: 'אור עקיבא', slug: 'or-akiva' },
  { name: 'כפר סבא', slug: 'kfar-saba' },
  { name: 'רעננה', slug: 'raanana' },
  { name: 'הרצליה', slug: 'herzliya' },
  { name: 'הוד השרון', slug: 'hod-hasharon' },
  { name: 'תל אביב', slug: 'tel-aviv' },
  { name: 'רמת גן', slug: 'ramat-gan' },
  { name: 'גבעתיים', slug: 'givatayim' },
  { name: 'בני ברק', slug: 'bnei-brak' },
  { name: 'חולון', slug: 'holon' },
  { name: 'בת ים', slug: 'bat-yam' },
  { name: 'נשר', slug: 'nesher' },
  { name: 'טירת הכרמל', slug: 'tirat-carmel' },
  { name: 'עתלית', slug: 'atlit' },
  { name: 'פתח תקווה', slug: 'petah-tikva' },
];

// רכיב ערים לתתי-שירות — מקשר מעמוד שירות ספציפי לכל 30 ערי השירות
function ServiceCitiesSection({
  breadcrumbs,
  serviceName,
}: {
  breadcrumbs: Array<{ label: string; href: string }>;
  serviceName: string;
}) {
  const lastHref = breadcrumbs[breadcrumbs.length - 1]?.href || '';
  // רק בעמודי תתי-שירות (לא בעמודי ערים)
  if (lastHref.includes('/service-areas/')) return null;
  if (!lastHref.startsWith('/leak-detection/') || lastHref === '/leak-detection') return null;

  return (
    <section className="py-12 bg-gradient-to-br from-blue-50 to-white border-t border-blue-100" dir="rtl">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          {serviceName} — אזורי שירות
        </h2>
        <p className="text-center text-gray-500 text-sm mb-8">
          מספקים שירות מקצועי בכל רחבי הארץ — בחרו את העיר הקרובה אליכם
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {ALL_LEAK_DETECTION_CITIES.map((city) => (
            <Link
              key={city.slug}
              href={`/leak-detection/service-areas/${city.slug}`}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-100 rounded-lg text-blue-700 text-sm font-medium hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {city.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// שירותי איתור נזילות — לינקים פנימיים לכל תתי-השירות
const LEAK_SERVICES = [
  { name: 'נזילה ברצפה', slug: 'floor-leak', icon: '🔩' },
  { name: 'נזילה בקיר', slug: 'wall-leak', icon: '🧱' },
  { name: 'נזילה בצנרת', slug: 'water-pipe', icon: '🚿' },
  { name: 'נזילה בחצר', slug: 'yard-leak', icon: '🌿' },
  { name: 'נזילת גשם', slug: 'rain-leak', icon: '🌧️' },
  { name: 'נזילת גז', slug: 'gas-leak', icon: '⚠️' },
  { name: 'מצלמה תרמית', slug: 'thermographic', icon: '🌡️' },
  { name: 'נזילה נסתרת', slug: 'hidden-leak', icon: '🔍' },
  { name: 'איתור ללא הרס', slug: 'non-destructive', icon: '✅' },
  { name: 'בדיקת ביוב', slug: 'sewer-inspection', icon: '🔧' },
  { name: 'לפני רכישה', slug: 'pre-purchase', icon: '🏠' },
  { name: 'חוות דעת לבית משפט', slug: 'court-report', icon: '📋' },
];

function RelatedServicesSection({ cityName }: { cityName: string }) {
  return (
    <section className="py-12 bg-white border-t border-gray-100" dir="rtl">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          שירותי איתור נזילות{cityName ? ` ב${cityName}` : ''}
        </h2>
        <p className="text-center text-gray-500 text-sm mb-8">
          מומחים לכל סוגי הנזילות — עם ציוד מתקדם ותיקון ביום הקריאה
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {LEAK_SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/leak-detection/${service.slug}`}
              className="flex flex-col items-center gap-2 p-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-800 text-sm font-medium hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 text-center"
            >
              <span className="text-2xl">{service.icon}</span>
              <span>{service.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// רכיב ערים קרובות
function NearbyCitiesSection({ breadcrumbs }: { breadcrumbs: Array<{ label: string; href: string }> }) {
  const lastCrumb = breadcrumbs[breadcrumbs.length - 1];
  const citySlug = lastCrumb?.href?.split('/').pop() || '';
  const nearbyCities = NEARBY_CITIES_MAP[citySlug];

  if (!nearbyCities || nearbyCities.length === 0) return null;

  return (
    <section className="py-12 bg-gradient-to-br from-blue-50 to-white" dir="rtl">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
          איתור נזילות באזורים סמוכים
        </h2>
        <p className="text-center text-gray-600 mb-8 text-sm">
          אנו מספקים שירות איתור נזילות גם בערים הסמוכות
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {nearbyCities.map((city) => (
            <Link
              key={city.slug}
              href={`/leak-detection/service-areas/${city.slug}`}
              className="flex items-center gap-2 px-5 py-3 bg-white border border-blue-200 rounded-full text-blue-700 font-medium hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              איתור נזילות ב{city.name}
            </Link>
          ))}
        </div>
        <p className="text-center mt-6 text-gray-500 text-sm">
          שירות זמין 24/7 · הגעה תוך 30 דקות · ציוד מתקדם
        </p>
      </div>
    </section>
  );
}

/* 
  פונקציה ליצירת ערך אקראי דטרמיניסטי לפי זריעה קבועה.
  בהינתן seed קבוע, Math.sin ו־Math.floor הם דטרמיניסטיים.
*/
function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// מספר החלקיקים ואייקונים – ניתן לשנות במידת הצורך
const NUM_PARTICLES = 10;

// מחשבים את מערך החלקיקים בצורה דטרמיניסטית
const particlesArray = Array.from({ length: NUM_PARTICLES }).map((_, i) => {
  const r1 = seededRandom(i * 10 + 1);
  const r2 = seededRandom(i * 10 + 2);
  const r3 = seededRandom(i * 10 + 3);
  const r4 = seededRandom(i * 10 + 4);
  return {
    // מעגלים לשתי ספרות
    top: parseFloat((r1 * 100).toFixed(2)),
    left: parseFloat((r2 * 100).toFixed(2)),
    duration: 3 + parseFloat((r3 * 2).toFixed(2)),
    delay: parseFloat((r4 * 2).toFixed(2))
  };
});

// מחשבים מערך של אייקונים צפים – דטרמיניסטי גם כאן
const floatingIconsArray = [
  { icon: "🔧", size: "text-2xl", top: parseFloat((seededRandom(100) * 100).toFixed(2)), left: parseFloat((seededRandom(101) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(102) * 2).toFixed(2)) },
  { icon: "💧", size: "text-3xl", top: parseFloat((seededRandom(103) * 100).toFixed(2)), left: parseFloat((seededRandom(104) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(105) * 2).toFixed(2)) },
  { icon: "🚰", size: "text-2xl", top: parseFloat((seededRandom(106) * 100).toFixed(2)), left: parseFloat((seededRandom(107) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(108) * 2).toFixed(2)) },
  { icon: "🏠", size: "text-3xl", top: parseFloat((seededRandom(109) * 100).toFixed(2)), left: parseFloat((seededRandom(110) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(111) * 2).toFixed(2)) },
  { icon: "⚡", size: "text-2xl", top: parseFloat((seededRandom(112) * 100).toFixed(2)), left: parseFloat((seededRandom(113) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(114) * 2).toFixed(2)) },
  { icon: "🛠️", size: "text-2xl", top: parseFloat((seededRandom(115) * 100).toFixed(2)), left: parseFloat((seededRandom(116) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(117) * 2).toFixed(2)) },
  { icon: "🔎", size: "text-3xl", top: parseFloat((seededRandom(118) * 100).toFixed(2)), left: parseFloat((seededRandom(119) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(120) * 2).toFixed(2)) },
  { icon: "🌊", size: "text-2xl", top: parseFloat((seededRandom(121) * 100).toFixed(2)), left: parseFloat((seededRandom(122) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(123) * 2).toFixed(2)) },
  { icon: "📹", size: "text-2xl", top: parseFloat((seededRandom(124) * 100).toFixed(2)), left: parseFloat((seededRandom(125) * 100).toFixed(2)), duration: 5 + parseFloat((seededRandom(126) * 2).toFixed(2)) }
];

interface LeakDetectionLayoutProps {
  // Server layouts own head tags on migrated pages; keep legacy pages unchanged.
  useServerMetadata?: boolean;
  // SEO Props
  seoData: PageMetadata & {
    title: string;
    description: string;
    openGraph?: {
      title: string;
      description: string;
      url: string;
      type?: string;
      locale?: string;
      site_name?: string;
      images?: {
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }[];
    };
  };

  // Hero Section Props
  heroData: {
    title: string;
    subtitle: string;
    description: string;
    mainImage: {
      src: string;
      alt: string;
    };
    breadcrumbs: Array<{
      label: string;
      href: string;
    }>;
  };

  // Expert Section Props
  expertData: {
    title: string;
    subtitle: string;
    description: string;
    image: {
      src: string;
      alt: string;
    };
    features: string[];
    benefits: string[];
  };

  // Navigation Props
  navigationData: Array<{
    id: string;
    label: string;
    href: string;
  }>;

  // Main Content Props
  children?: React.ReactNode;

  // Main Title Section Props
  mainTitleData: {
    title: string;
    subtitle: string;
    description: string;
  };

  // Reviews for Schema (optional — city-specific)
  reviews?: Array<{
    name: string;
    rating: number;
    text: string;
    location: string;
  }>;
}

export default function LeakDetectionLayout({
  seoData,
  useServerMetadata = false,
  heroData,
  expertData,
  navigationData,
  children,
  mainTitleData,
  reviews,
}: LeakDetectionLayoutProps) {
  const phone = useDynamicPhone();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedTab, setSelectedTab] = useState(navigationData[0]?.id || '');
  const [isClient, setIsClient] = useState(false);

  const lastCrumbHref = heroData.breadcrumbs[heroData.breadcrumbs.length - 1]?.href || '';
  const isCityPage = lastCrumbHref.includes('/service-areas/');
  const pageSlug = lastCrumbHref.split('/').pop() || '';

  // שם העיר: קודם מרשימת הערים לפי ה-slug. רק אם אין התאמה — חילוץ מה-title
  // (titles כמו "איתור נזילות בקריות ✓ 4.87★" או "איתור נזילות ברעננה מ-1,200 ₪" שברו את החילוץ).
  const cityNameHebrew = (() => {
    const known = ALL_LEAK_DETECTION_CITIES.find((c) => c.slug === pageSlug);
    if (isCityPage && known) return known.name;
    const firstPart = seoData.title.split(' | ')[0] || '';
    const match = firstPart.match(/איתור נזילות ב([֐-׿][֐-׿\s'"]*)/);
    return match ? match[1].trim() : '';
  })();
  const showGenericFaq = !(isCityPage && CITIES_WITH_OWN_FAQ.has(pageSlug));

  useEffect(() => {
    // Set a small delay to ensure smooth animation
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
        setScrollProgress(
          (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // SEO Optimization
  useEffect(() => {
    if (!useServerMetadata) {
      document.title = seoData.title || 'אשף האינסטלציה';

      // cityNameHebrew מוגדר ברמת הקומפוננט

      const metaTags = [
        { name: 'description', content: seoData.description },
        { name: 'keywords', content: Array.isArray(seoData.keywords) ? seoData.keywords.join(', ') : seoData.keywords },
        { property: 'og:title', content: seoData.openGraph?.title || seoData.title },
        { property: 'og:description', content: seoData.openGraph?.description || seoData.description },
        { property: 'og:type', content: seoData.openGraph?.type || 'website' },
        { property: 'og:locale', content: seoData.openGraph?.locale || 'he_IL' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'author', content: 'אשף האינסטלציה' },
        { name: 'geo.region', content: 'IL' },
        { name: 'geo.placename', content: cityNameHebrew },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'theme-color', content: '#1E40AF' },
        { property: 'og:site_name', content: seoData.openGraph?.site_name || 'אשף האינסטלציה' },
        { property: 'og:image', content: 'https://ashaf-d.com/images/eliran-danino.jpg' },
        { property: 'og:image:width', content: '600' },
        { property: 'og:image:height', content: '600' },
        { property: 'og:image:alt', content: 'אלירן דנינו - מומחה איתור נזילות ואינסטלציה' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: seoData.title },
        { name: 'twitter:description', content: seoData.description }
      ];

      // ניקוי meta tags קודמים
      document.head.querySelectorAll('meta').forEach(tag => {
        if (tag.getAttribute('data-dynamic') === 'true') {
          tag.remove();
        }
      });

      // הוספת meta tags חדשים
      metaTags.forEach(tag => {
        const meta = document.createElement('meta');
        Object.entries(tag).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            meta.setAttribute(key, value.toString());
          }
        });
        meta.setAttribute('data-dynamic', 'true');
        document.head.appendChild(meta);
      });
    }

    // BreadcrumbList Schema JSON-LD
    document.head.querySelector('script[data-schema="breadcrumb"]')?.remove();
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: heroData.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.label,
        item: `https://ashaf-d.com${crumb.href}`,
      })),
    };
    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.setAttribute('data-schema', 'breadcrumb');
    breadcrumbScript.text = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(breadcrumbScript);

    // Service Schema JSON-LD
    document.head.querySelector('script[data-schema="service"]')?.remove();
    // בלי aggregateRating: גוגל לא מקבל דירוג על Service ("סוג אובייקט לא חוקי").
    // הדירוג (4.87 מ-780, המקצוענים) מוצהר על ה-LocalBusiness בסכמת הביקורות למטה.
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { aggregateRating: _rating, review: _review, ...serviceSchema } =
      ((seoData as { schema?: Record<string, unknown> }).schema || {}) as Record<string, unknown>;
    const serviceScript = document.createElement('script');
    serviceScript.type = 'application/ld+json';
    serviceScript.setAttribute('data-schema', 'service');
    serviceScript.text = JSON.stringify(serviceSchema);
    document.head.appendChild(serviceScript);

    // Review Schema JSON-LD (אם הועברו ביקורות)
    document.head.querySelector('script[data-schema="reviews"]')?.remove();
    if (reviews && reviews.length > 0) {
      const reviewSchema = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'אשף האינסטלציה',
        // אותו דירוג שמוצג בעמוד (המקצוענים) — לא ממוצע של הביקורות שבעמוד בלבד
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.87',
          reviewCount: '780',
          bestRating: '5',
          worstRating: '1',
        },
        review: reviews.map((r) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.name },
          reviewRating: { '@type': 'Rating', ratingValue: String(r.rating), bestRating: '5' },
          reviewBody: r.text,
          locationCreated: { '@type': 'Place', name: r.location },
        })),
      };
      const reviewScript = document.createElement('script');
      reviewScript.type = 'application/ld+json';
      reviewScript.setAttribute('data-schema', 'reviews');
      reviewScript.text = JSON.stringify(reviewSchema);
      document.head.appendChild(reviewScript);
    }

    // FAQ Schema — שאלות נפוצות דינמיות לפי עיר
    document.head.querySelector('script[data-schema="faq"]')?.remove();
    const cityLabel = cityNameHebrew || 'ישראל';
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `כמה עולה איתור נזילות ב${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `עלות איתור נזילות ב${cityLabel} נעה בדרך כלל בין 1,200 ל-2,400 ש"ח, תלוי בהיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). הצעת מחיר סופית ניתנת לפני תחילת העבודה ללא הפתעות.`,
          },
        },
        {
          '@type': 'Question',
          name: `כמה זמן לוקח לאתר נזילה ב${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `ברוב המקרים ב${cityLabel}, איתור נזילה לוקח 30–60 דקות עם ציוד מתקדם. נזילות מורכבות בצנרת ישנה עשויות להימשך עד שעה וחצי.`,
          },
        },
        {
          '@type': 'Question',
          name: `האם צריך לשבור קיר כדי לאתר נזילה?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'לא. עם מצלמה תרמית וגלאי אקוסטי מתקדם מאתרים את מיקום הנזילה המדויק ללא הרס. רק לאחר האיתור מחליטים על שיטת התיקון המינימלית.',
          },
        },
        {
          '@type': 'Question',
          name: `האם ביטוח הבית מכסה נזילה ב${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'רוב פוליסות ביטוח הבית מכסות נזק מים בגין נזילה פתאומית. חשוב לדווח לביטוח תוך 72 שעות ולשמור תיעוד. אנו מספקים דוח מקצועי לביטוח.',
          },
        },
        {
          '@type': 'Question',
          name: `האם אתם זמינים 24/7 ב${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `כן, אנו זמינים 24 שעות ביממה, 7 ימים בשבוע ב${cityLabel} וסביבתה, כולל שישי, שבת וחגים. הגעה תוך 30–45 דקות מהשיחה.`,
          },
        },
      ],
    };
    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.setAttribute('data-schema', 'faq');
    faqScript.text = JSON.stringify(faqSchema);
    if (showGenericFaq) document.head.appendChild(faqScript);

    // HowTo Schema
    document.head.querySelector('script[data-schema="howto"]')?.remove();
    const howToSchema = {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'כיצד לאתר נזילה בבית — מדריך שלב אחר שלב',
      description: 'מדריך מקצועי לזיהוי נזילות מים בבית, קירות ורצפה',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'בדיקת מד המים', text: 'סגרו את כל ברזי הבית ובדקו אם מד המים ממשיך לזוז. תנועה כלשהי כשכל הברזים סגורים — סימן לנזילה.' },
        { '@type': 'HowToStep', position: 2, name: 'בדיקת לחץ המים', text: 'בדקו אם לחץ המים בברזים ירד לאחרונה. לחץ נמוך עלול להעיד על נזילה בצנרת הראשית.' },
        { '@type': 'HowToStep', position: 3, name: 'חיפוש סימני רטיבות', text: 'בדקו כתמי רטיבות בקירות, תקרות ורצפה. ריח עובש מתמשך הוא סימן קלאסי לנזילה כרונית.' },
        { '@type': 'HowToStep', position: 4, name: 'בדיקת חשבון המים', text: 'השוו את חשבון המים לחודשים קודמים. עלייה של 30% ומעלה ללא שינוי בצריכה מעידה על נזילה נסתרת.' },
        { '@type': 'HowToStep', position: 5, name: 'פנייה לאיתור נזילות מקצועי', text: 'אם זיהיתם אחד או יותר מהסימנים, פנו למומחה עם ציוד תרמי ואקוסטי לאבחון מדויק ללא הרס.' },
      ],
    };
    const howToScript = document.createElement('script');
    howToScript.type = 'application/ld+json';
    howToScript.setAttribute('data-schema', 'howto');
    howToScript.text = JSON.stringify(howToSchema);
    document.head.appendChild(howToScript);

    if (!useServerMetadata) {
      // Canonical Tag
      const canonicalUrl = (seoData as { other?: { canonicalUrl?: string } }).other?.canonicalUrl;
      const existingCanonical = document.head.querySelector('link[rel="canonical"]');
      if (existingCanonical) existingCanonical.remove();
      if (canonicalUrl) {
        const canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        canonicalLink.href = canonicalUrl;
        document.head.appendChild(canonicalLink);
    }

    }

    return () => {
      document.head.querySelectorAll('meta[data-dynamic="true"]').forEach(tag => tag.remove());
      document.head.querySelector('script[data-schema="breadcrumb"]')?.remove();
      document.head.querySelector('script[data-schema="service"]')?.remove();
      document.head.querySelector('script[data-schema="reviews"]')?.remove();
      document.head.querySelector('script[data-schema="faq"]')?.remove();
      document.head.querySelector('script[data-schema="howto"]')?.remove();
      if (!useServerMetadata) document.head.querySelector('link[rel="canonical"]')?.remove();
    };
  }, [seoData, heroData.breadcrumbs, reviews, useServerMetadata]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 md:overflow-x-visible overflow-x-hidden">
        <Header isScrolled={isScrolled} />

        {/* Hero Section */}
        <section className="pt-32 pb-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
            <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
            
            {/* Animated Particles */}
            {particlesArray.map((particle, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-blue-200 rounded-full"
                style={{
                  top: `${particle.top}%`,
                  left: `${particle.left}%`,
                }}
                animate={{
                  y: [0, -50, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  delay: particle.delay,
                  ease: "linear"
                }}
              />
            ))}

            {/* Floating Icons */}
            {floatingIconsArray.map((item, i) => (
              <motion.div
                key={`icon-${i}`}
                className={`absolute ${item.size} opacity-20`}
                style={{
                  top: `${item.top}%`,
                  left: `${item.left}%`,
                }}
                animate={{
                  y: [0, -50, 0],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: item.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {item.icon}
              </motion.div>
            ))}
          </div>

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumbs */}
            <nav className="flex text-sm mb-8">
              <ol className="flex items-center gap-2 text-gray-600">
                {heroData.breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && <span className="mx-1">›</span>}
                    <li>
                      {index === heroData.breadcrumbs.length - 1 ? (
                        <span className="text-blue-600">{crumb.label}</span>
                      ) : (
                        <a href={crumb.href} className="hover:text-blue-600 transition-colors">
                          {crumb.label}
                        </a>
                      )}
                    </li>
                  </React.Fragment>
                ))}
              </ol>
            </nav>

            <div className="max-w-4xl mx-auto">
              <div className="flex flex-wrap items-center justify-between">
                <div className="w-full lg:w-1/2">
                  <motion.div
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-white mb-6 cursor-pointer"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-block w-2 h-2 bg-green-500 rounded-full"
                      />
                      {heroData.subtitle}
                    </motion.div>

                    {/* H1 is the LCP element — render plain so it's painted on first frame */}
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                      {heroData.title}
                    </h1>

                    <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                      {heroData.description}
                    </p>

                    <div className="flex flex-wrap gap-4">
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={`tel:${phone.tel}`}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-xl font-bold transition-all inline-flex items-center gap-2 shadow-lg hover:shadow-blue-500/50"
                      >
                        <motion.svg
                          animate={{ rotate: [0, 15, -15, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </motion.svg>
                        התקשרו עכשיו - {phone.display}
                      </motion.a>

                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#technology"
                        className="bg-transparent text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all"
                      >
                        למידע נוסף
                      </motion.a>
                    </div>

                    <div className="flex items-center gap-2 mt-5 text-blue-100 text-sm font-semibold">
                      <span className="text-lg">🔍</span>
                      <span>לא מאתרים — לא משלמים</span>
                    </div>
                  </motion.div>
                </div>

                {/* Hero Image */}
                <motion.div
                  initial={{ opacity: 1, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="hidden lg:block w-full lg:w-1/2 pl-8"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="aspect-[4/3] relative"
                    >
                      <Image
                        src={heroData.mainImage.src}
                        alt={heroData.mainImage.alt}
                        fill
                        className="object-cover"
                        priority
                      />
                      <motion.div
                        initial={{ opacity: 1 }}
                        animate={{ opacity: [0.4, 0.6, 0.4] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-transparent"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Expert Section */}
        <section className="relative -mt-16 z-20 pb-16">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
              {/* Floating Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-24 mb-12">
                <motion.div
                  initial={false}
                  animate={isClient ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.5 }
                  } : { 
                    opacity: 1, 
                    y: 20 
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white relative overflow-hidden group"
                >
                  <motion.div
                    initial={false}
                    animate={isClient ? { 
                      scale: 1, 
                      opacity: 1,
                      transition: { delay: 0.2, duration: 0.5 }
                    } : { 
                      scale: 0.8, 
                      opacity: 1 
                    }}
                    className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                  />
                  <div className="relative z-10">
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                      >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </motion.div>
                      <div>
                        <div className="text-3xl font-bold mb-1">0.05°C</div>
                        <div className="text-blue-100">דיוק מקסימלי</div>
                      </div>
                    </div>
                    <motion.div
                      className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={false}
                  animate={isClient ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.5, delay: 0.2 }
                  } : { 
                    opacity: 1, 
                    y: 20 
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white relative overflow-hidden group"
                >
                  <motion.div
                    initial={false}
                    animate={isClient ? { 
                      scale: 1, 
                      opacity: 1,
                      transition: { delay: 0.4, duration: 0.5 }
                    } : { 
                      scale: 0.8, 
                      opacity: 1 
                    }}
                    className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                  />
                  <div className="relative z-10">
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                      >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </motion.div>
                      <div>
                        <div className="text-3xl font-bold mb-1">30</div>
                        <div className="text-green-100">דקות זמן הגעה</div>
                      </div>
                    </div>
                    <motion.div
                      className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 3,
                        delay: 1,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={false}
                  animate={isClient ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.5, delay: 0.4 }
                  } : { 
                    opacity: 1, 
                    y: 20 
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden group"
                >
                  <motion.div
                    initial={false}
                    animate={isClient ? { 
                      scale: 1, 
                      opacity: 1,
                      transition: { delay: 0.6, duration: 0.5 }
                    } : { 
                      scale: 0.8, 
                      opacity: 1 
                    }}
                    className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                  />
                  <div className="relative z-10">
                    <div className="flex items-start gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                      >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                      <div>
                        <div className="text-3xl font-bold mb-1">98%</div>
                        <div className="text-purple-100">דיוק באיתור</div>
                      </div>
                    </div>
                    <motion.div
                      className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5]
                      }}
                      transition={{
                        duration: 3,
                        delay: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </div>
                </motion.div>
              </div>

              {/* Main Content */}
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 1, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-3xl mx-auto mb-8"
                  >
                    <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-bold mb-6 relative">
                      {/* Tool Animation */}
                      <motion.div
                        initial={{ opacity: 1 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false }}
                        className="absolute top-0 left-0 right-0 bottom-0"
                      >
                        <div className="relative h-full">
                          <div className="flex items-center justify-center">
                            <motion.div
                              initial={{ x: 0, y: 40, rotate: 0 }}
                              whileInView={{ x: -120, y: 0, rotate: 360 }}
                              viewport={{ once: false }}
                              transition={{ duration: 1.2, ease: "easeOut" }}
                            >
                              <span className="text-4xl">🔧</span>
                            </motion.div>
                            <motion.div
                              initial={{ x: 0, y: 40, rotate: 0 }}
                              whileInView={{ x: 120, y: 0, rotate: -360 }}
                              viewport={{ once: false }}
                              transition={{ duration: 1.2, ease: "easeOut" }}
                            >
                              <span className="text-4xl">🛠️</span>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                      {expertData.subtitle}
                    </div>
                    <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                      {expertData.title}
                    </h2>
                    <p className="text-xl text-gray-600 mt-8">
                      {expertData.description}
                    </p>
                  </motion.div>

                  {/* Interactive Feature List */}
                  <div className="grid md:grid-cols-2 gap-4 mt-8">
                    {[
                      {
                        title: "איתור נזילות מים",
                        description: "איתור מדויק של נזילות בצנרת המים",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                          </svg>
                        )
                      },
                      {
                        title: "איתור נזילות בקירות",
                        description: "זיהוי נזילות סמויות ללא הרס",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        )
                      },
                      {
                        title: "איתור נזילות גז",
                        description: "בדיקות בטיחות ואיתור דליפות",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        )
                      },
                      {
                        title: "איתור נזילות תת רצפתי",
                        description: "איתור וטיפול בנזילות מתחת לריצוף",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                          </svg>
                        )
                      }
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 1, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-blue-50 rounded-xl p-4 hover:bg-blue-100 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-blue-500 rounded-lg text-white group-hover:bg-blue-600 transition-colors">
                            {feature.icon}
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                            <p className="text-sm text-gray-600">{feature.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Trust Indicators */}
                  <div className="flex flex-wrap gap-4 items-center mt-8">
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span>מוסמך משרד העבודה</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                      <span>דירוג 5 כוכבים</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <span>אחריות מלאה</span>
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 1, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={expertData.image.src}
                        alt={expertData.image.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="sticky top-28 bg-white/80 backdrop-blur-md z-30 border-b border-gray-100 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex overflow-x-auto gap-1 p-2">
              {navigationData.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setSelectedTab(tab.id);
                    if (typeof window !== 'undefined') {
                      const element = document.getElementById(tab.id);
                      if (element) {
                        const offset = 160;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }
                  }}
                  className={`px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                    selectedTab === tab.id
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          {/* Progress Bar */}
          {isScrolled && (
            <div className="h-1 bg-gray-100 w-full">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                style={{ width: `${scrollProgress}%` }}
                initial={{ width: "0%" }}
                animate={{ width: `${scrollProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          )}
        </div>

        {/* Main Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content Column */}
              <div className="lg:col-span-2 w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-0 md:px-4">
                {children}

                {/* Price Section */}
                <article id="pricing" className="w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-4 md:px-0">
                  <PriceSection compact={isCityPage} />
                </article>

                {/* Service Areas Section */}
                <article id="service-areas" className="w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-4 md:px-0">
                  <ServiceAreasSection compact={isCityPage} />
                </article>

                {/* Services Section */}
                <article id="services" className="w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-4 md:px-0">
                  <ServicesSection compact={isCityPage} />
                </article>
              </div>

              {/* Sidebar */}
              <Sidebar />
            </div>
          </div>
        </section>

        {/* Guarantee Banner */}
        <section className="py-10 bg-gradient-to-r from-blue-900 to-blue-700" dir="rtl">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
              <div className="flex items-center gap-4">
                <span className="text-5xl">🔍</span>
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">לא מאתרים — לא משלמים</h3>
                  <p className="text-blue-200 text-lg">ערבות מלאה: אם לא איתרנו את הנזילה, לא תשלמו דבר</p>
                </div>
              </div>
              <a
                href={`tel:${phone.tel}`}
                className="flex-shrink-0 bg-white text-blue-900 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg hover:bg-blue-50 transition-colors"
              >
                📞 {phone.display}
              </a>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        {showGenericFaq && (
        <section id="faq" className="py-16 bg-white" dir="rtl">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-10">
              <span className="inline-block bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold mb-3">שאלות נפוצות</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                שאלות נפוצות על איתור נזילות{cityNameHebrew ? ` ב${cityNameHebrew}` : ''}
              </h2>
              <p className="text-gray-500 text-lg">כל מה שרצית לדעת לפני שמזמינים שירות</p>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: `כמה עולה איתור נזילות${cityNameHebrew ? ` ב${cityNameHebrew}` : ''}?`,
                  a: `עלות איתור נזילות${cityNameHebrew ? ` ב${cityNameHebrew}` : ''} נעה בדרך כלל בין 1,200 ל-2,400 ש"ח, תלוי בהיקף הבדיקה והטכנולוגיה הנדרשת (ראו מחירון מפורט בעמוד). הצעת מחיר סופית ניתנת לפני תחילת העבודה ללא הפתעות.`,
                },
                {
                  q: 'האם צריך לשבור קיר כדי לאתר נזילה?',
                  a: 'לא. עם מצלמה תרמית וגלאי אקוסטי מתקדם מאתרים את מיקום הנזילה המדויק ללא הרס. רק לאחר האיתור מחליטים על שיטת התיקון המינימלית.',
                },
                {
                  q: `כמה זמן לוקח לאתר נזילה${cityNameHebrew ? ` ב${cityNameHebrew}` : ''}?`,
                  a: `ברוב המקרים, איתור נזילה לוקח 30–60 דקות עם ציוד מתקדם. נזילות מורכבות בצנרת ישנה עשויות להימשך עד שעה וחצי.`,
                },
                {
                  q: 'האם ביטוח הבית מכסה נזילה?',
                  a: 'רוב פוליסות ביטוח הבית מכסות נזק מים בגין נזילה פתאומית. חשוב לדווח לביטוח תוך 72 שעות ולשמור תיעוד. אנו מספקים דוח מקצועי לביטוח.',
                },
                {
                  q: `האם אתם זמינים 24/7${cityNameHebrew ? ` ב${cityNameHebrew}` : ''}?`,
                  a: `כן, אנו זמינים 24 שעות ביממה, 7 ימים בשבוע${cityNameHebrew ? ` ב${cityNameHebrew}` : ''} וסביבתה, כולל שישי, שבת וחגים. הגעה תוך 30–45 דקות מהשיחה.`,
                },
                {
                  q: 'מה ההבדל בין מאתר נזילות לאינסטלטור?',
                  a: 'מאתר נזילות הוא מומחה עם ציוד תרמי ואקוסטי לאיתור נזילות סמויות ללא הרס. אינסטלטור מטפל בתיקון הצנרת לאחר האיתור. לעיתים אחד מבצע את שניהם.',
                },
              ].map((item, i) => (
                <details key={i} className="group bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
                  <summary className="flex justify-between items-center p-5 cursor-pointer font-semibold text-gray-800 text-lg list-none hover:bg-blue-50 transition-colors">
                    <span>{item.q}</span>
                    <span className="text-blue-500 text-2xl font-light group-open:rotate-45 transition-transform duration-200">+</span>
                  </summary>
                  <div className="px-5 pb-5 pt-1 text-gray-600 leading-relaxed border-t border-gray-200">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* Customer Reviews Section */}
        {reviews && reviews.length > 0 && (
          <section className="py-14 bg-gradient-to-br from-blue-50 to-white" dir="rtl">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-3 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900">
                לקוחות מרוצים מספרים
              </h2>
              <p className="text-center text-gray-500 mb-10">ביקורות אמיתיות מלקוחות שקיבלו שירות</p>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {reviews.map((review, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-3 border border-blue-50">
                    {/* Stars */}
                    <div className="flex gap-0.5 text-yellow-400 text-xl">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                    {/* Quote */}
                    <p className="text-gray-700 leading-relaxed flex-1">"{review.text}"</p>
                    {/* Author */}
                    <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                      <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm shrink-0">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 text-sm">{review.name}</div>
                        <div className="text-gray-400 text-xs">{review.location}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Success Stories Section */}
        <LeakDetectionGallery />

        {/* Service Cities Section (sub-service pages only) */}
        <ServiceCitiesSection
          breadcrumbs={heroData.breadcrumbs}
          serviceName={heroData.title}
        />

        {/* Related Services Section */}
        <RelatedServicesSection cityName={cityNameHebrew} />

        {/* Nearby Cities Section */}
        <NearbyCitiesSection breadcrumbs={heroData.breadcrumbs} />

        <Footer />
      </div>
    </ErrorBoundary>
  );
}
