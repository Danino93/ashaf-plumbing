"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface City {
  name: string;
  href: string;
  population?: string;
  description?: string;
  isPopular?: boolean;
}

interface ServiceArea {
  name: string;
  description: string;
  cities: City[];
  icon: React.JSX.Element;
}

const serviceAreas: ServiceArea[] = [
  {
    name: 'איתור נזילה בצפון',
    description: 'שירותי איתור נזילות מקצועיים בכל רחבי הצפון',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    cities: [
      {
        name: 'איתור נזילה בחיפה',
        href: '/leak-detection/service-areas/haifa',
        population: '285,300',
        description: 'שירות מהיר ומקצועי באזור חיפה והקריות',
        isPopular: true
      },
      {
        name: 'איתור נזילה בקריות',
        href: '/leak-detection/service-areas/krayot',
        population: '220,000',
        description: 'כיסוי מלא לכל אזור הקריות',
        isPopular: true
      },
      {
        name: 'איתור נזילה בקריית אתא',
        href: '/leak-detection/service-areas/kiryat-ata',
        description: 'העסק שלנו ממוקם בקריית אתא'
      },
      {
        name: 'איתור נזילה בנהריה',
        href: '/leak-detection/service-areas/nahariya',
        population: '60,000',
        description: 'שירות מקצועי לאזור נהריה'
      },
      {
        name: 'איתור נזילה בעכו',
        href: '/leak-detection/service-areas/akko',
        population: '55,000',
        description: 'שירות מקיף לעכו והסביבה'
      },
      {
        name: 'איתור נזילה ביוקנעם',
        href: '/leak-detection/service-areas/yokneam',
        population: '24,200',
        description: 'שירות מקצועי ליוקנעם והסביבה'
      },
      {
        name: 'איתור נזילה בטבריה',
        href: '/leak-detection/service-areas/tiberias',
        population: '45,000',
        description: 'כיסוי מלא לאזור טבריה והסביבה',
        isPopular: true
      },
      {
        name: 'איתור נזילה בטבעון',
        href: '/leak-detection/service-areas/tivon',
        population: '18,500',
        description: 'שירות איכותי לטבעון והסביבה'
      },
      {
        name: 'איתור נזילה ברמת ישי',
        href: '/leak-detection/service-areas/ramat-yishai',
        population: '8,500',
        description: 'פתרונות איתור נזילות ברמת ישי'
      },
      {
        name: 'איתור נזילה בכרמיאל',
        href: '/leak-detection/service-areas/karmiel',
        population: '45,300',
        description: 'פתרונות איתור נזילות בכרמיאל',
        isPopular: true
      },
      {
        name: 'איתור נזילה בנוף הגליל',
        href: '/leak-detection/service-areas/nof-hagalil',
        population: '41,200',
        description: 'שירות מקצועי לנוף הגליל והסביבה'
      },
      {
        name: 'איתור נזילה בכפר ורדים',
        href: '/leak-detection/service-areas/kfar-vradim',
        population: '5,800',
        description: 'שירות איכותי לכפר ורדים'
      },
      {
        name: 'איתור נזילה במגדל העמק',
        href: '/leak-detection/service-areas/migdal-haemek',
        population: '25,800',
        description: 'פתרונות איתור נזילות במגדל העמק'
      },
      {
        name: 'איתור נזילה בשלומי',
        href: '/leak-detection/service-areas/shlomi',
        population: '6,500',
        description: 'שירות מקצועי לשלומי והסביבה'
      },
      {
        name: 'איתור נזילה במעלות',
        href: '/leak-detection/service-areas/maalot',
        population: '21,400',
        description: 'כיסוי מלא לאזור מעלות'
      },
      {
        name: 'איתור נזילה בעפולה',
        href: '/leak-detection/service-areas/afula',
        population: '55,900',
        description: 'שירות מקיף לעפולה והסביבה',
        isPopular: true
      },
      {
        name: 'איתור נזילה בנשר',
        href: '/leak-detection/service-areas/nesher',
        population: '24,000',
        description: 'שירות מקצועי לנשר, רמות יצחק ותל חנן'
      },
      {
        name: 'איתור נזילה בטירת הכרמל',
        href: '/leak-detection/service-areas/tirat-carmel',
        population: '24,000',
        description: 'בדיקות רטיבות ונזילות בטירת הכרמל וחוף הכרמל'
      },
      {
        name: 'איתור נזילה בעתלית',
        href: '/leak-detection/service-areas/atlit',
        population: '10,000',
        description: 'איתור נזילות לבתים פרטיים והרחבות בעתלית'
      }
    ]
  },
  {
    name: 'איתור נזילה במרכז',
    description: 'פריסה רחבה של שירותי איתור נזילות במרכז הארץ',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    cities: [
      {
        name: 'איתור נזילה בתל אביב',
        href: '/leak-detection/service-areas/tel-aviv',
        population: '460,600',
        description: 'כיסוי מלא למטרופולין תל אביב',
        isPopular: true
      },
      {
        name: 'איתור נזילה בנתניה',
        href: '/leak-detection/service-areas/netanya',
        population: '220,200',
        description: 'פתרונות איתור נזילות בנתניה',
        isPopular: true
      },
      {
        name: 'איתור נזילה בחדרה',
        href: '/leak-detection/service-areas/hadera',
        population: '95,700',
        description: 'שירות מקצועי לחדרה והסביבה'
      },
      {
        name: 'איתור נזילה בהרצליה',
        href: '/leak-detection/service-areas/herzliya',
        population: '95,100',
        description: 'שירות איכותי להרצליה והסביבה',
        isPopular: true
      },
      {
        name: 'איתור נזילה ברמת גן',
        href: '/leak-detection/service-areas/ramat-gan',
        population: '163,800',
        description: 'שירות מקצועי לאזור רמת גן',
        isPopular: true
      },
      {
        name: 'איתור נזילה בחולון',
        href: '/leak-detection/service-areas/holon',
        population: '194,300',
        description: 'פתרונות איתור נזילות בחולון',
        isPopular: true
      },
      {
        name: 'איתור נזילה בבת ים',
        href: '/leak-detection/service-areas/bat-yam',
        population: '128,900',
        description: 'שירות מקיף לבת ים והסביבה'
      },
      {
        name: 'איתור נזילה בגבעתיים',
        href: '/leak-detection/service-areas/givatayim',
        population: '60,200',
        description: 'שירות מקצועי לאזור גבעתיים'
      },
      {
        name: 'איתור נזילה בבני ברק',
        href: '/leak-detection/service-areas/bnei-brak',
        population: '208,800',
        description: 'פתרונות איתור נזילות בבני ברק',
        isPopular: true
      },
      {
        name: 'איתור נזילה בהוד השרון',
        href: '/leak-detection/service-areas/hod-hasharon',
        population: '63,900',
        description: 'שירות איכותי להוד השרון'
      },
      {
        name: 'איתור נזילה בכפר סבא',
        href: '/leak-detection/service-areas/kfar-saba',
        population: '110,500',
        description: 'פתרונות מקצועיים לכפר סבא'
      },
      {
        name: 'איתור נזילה ברעננה',
        href: '/leak-detection/service-areas/raanana',
        population: '75,800',
        description: 'שירות מקיף לרעננה והסביבה'
      },
      {
        name: 'איתור נזילה בקיסריה',
        href: '/leak-detection/service-areas/caesarea',
        population: '5,500',
        description: 'שירות מקצועי לקיסריה והסביבה'
      },
      {
        name: 'איתור נזילה בבנימינה',
        href: '/leak-detection/service-areas/binyamina',
        population: '15,800',
        description: 'פתרונות איתור נזילות בבנימינה'
      },
      {
        name: 'איתור נזילה באור עקיבא',
        href: '/leak-detection/service-areas/or-akiva',
        population: '19,900',
        description: 'שירות מקיף לאור עקיבא והסביבה'
      },
      {
        name: 'איתור נזילה בפתח תקווה',
        href: '/leak-detection/service-areas/petah-tikva',
        population: '255,000',
        description: 'שירות מקצועי לשכונות פתח תקווה והמרכז',
        isPopular: true
      }
    ]
  }
];

export default function ServiceAreasSection({ compact = false }: { compact?: boolean }) {
  // בעמודי ערים: רשימת קישורים קצרה בלבד. הגריד המלא (אוכלוסייה + תיאור לכל עיר)
  // חזר זהה ב-35 עמודי הערים והיה כ-470 מילים של תוכן משוכפל בכל אחד מהם.
  if (compact) {
    return (
      <section className="py-12" dir="rtl">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">אזורי שירות נוספים</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {serviceAreas.map((area) => (
              <div key={area.name} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-3">{area.name}</h3>
                <ul className="flex flex-wrap gap-2">
                  {area.cities.map((city) => (
                    <li key={city.href}>
                      <Link
                        href={city.href}
                        className="inline-block px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm hover:bg-blue-600 hover:text-white transition-colors"
                      >
                        {city.name.replace(/^איתור נזילה ב/, '')}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-blue-50/30"></div>
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>
      <div className="container mx-auto px-4 max-w-7xl relative">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 1, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6"
          >
            פריסה ארצית
          </motion.div>
          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
              אזורי שירות
            </h2>
            <motion.div
              initial={{ opacity: 1 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              className="absolute top-0 left-0 right-0 bottom-0"
            >
              <div className="relative h-full">
                <div className="flex items-center justify-center">
                  <motion.div
                    initial={{ x: 0, y: 40, scale: 1 }}
                    whileInView={{ x: -120, y: -50, scale: 1.2 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <span className="text-4xl">🗺️</span>
                  </motion.div>
                  <motion.div
                    initial={{ x: 0, y: 40, scale: 1 }}
                    whileInView={{ x: 120, y: -50, scale: 1.2 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <span className="text-4xl">📍</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            אנחנו מספקים שירותי איתור נזילות מקצועיים בפריסה ארצית רחבה
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {serviceAreas.map((area, areaIndex) => (
            <motion.div
              key={area.name}
              initial={{ opacity: 1, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: areaIndex * 0.2 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[20px] blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white rounded-[16px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100/80">
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[16px]"></div>
                  <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-500 rounded-[16px]"></div>
                </div>
                
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur-md opacity-0 group-hover:opacity-30 transition duration-500"></div>
                      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-2 rounded-lg group-hover:scale-110 transition-transform duration-500">
                        <div className="text-blue-600 transform group-hover:rotate-6 transition-transform duration-300">
                          {area.icon}
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 group-hover:from-blue-600 group-hover:via-blue-500 group-hover:to-indigo-600 transition-all duration-300">
                        {area.name}
                      </h3>
                      <p className="text-gray-600">{area.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {area.cities.map((city, cityIndex) => (
                      <motion.div
                        key={city.name}
                        initial={{ opacity: 1, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (areaIndex * 0.2) + (cityIndex * 0.1) }}
                      >
                        <Link href={city.href}>
                          <div className="group/city relative p-4 rounded-xl border border-gray-100 hover:border-blue-200 transition-all duration-300 bg-gradient-to-br from-gray-50 to-blue-50/30 hover:from-blue-50 hover:to-indigo-50/30">
                            {city.isPopular && (
                              <motion.div
                                initial={{ opacity: 1, scale: 0.5, y: -20 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                  type: "spring",
                                  bounce: 0.6,
                                  duration: 0.8,
                                  delay: (areaIndex * 0.2) + (cityIndex * 0.1)
                                }}
                                className="absolute -top-2 left-0 z-10 transform -rotate-12 translate-x-2"
                              >
                                <motion.div
                                  whileHover={{ scale: 1.1, rotate: -5 }}
                                  transition={{ type: "spring", bounce: 0.5 }}
                                  className="relative"
                                >
                                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-30"></div>
                                  <div className="relative px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-medium rounded-full shadow-lg shadow-blue-500/20 border border-white/20">
                                    <motion.span
                                      initial={{ opacity: 1, x: -10 }}
                                      whileInView={{ opacity: 1, x: 0 }}
                                      viewport={{ once: true }}
                                      transition={{ delay: (areaIndex * 0.2) + (cityIndex * 0.1) + 0.2 }}
                                    >
                                      פופולרי 🔥
                                    </motion.span>
                                  </div>
                                </motion.div>
                              </motion.div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 to-blue-400/0 group-hover/city:from-blue-400/5 group-hover/city:to-indigo-400/5 rounded-xl transition-all duration-500"></div>
                            <div className="relative">
                              <h4 className="text-lg font-semibold text-gray-900 group-hover/city:text-blue-600 transition-colors duration-300">
                                {city.name}
                              </h4>
                              {city.population && (
                                <div className="text-sm text-gray-500 mb-1">
                                  {city.population} תושבים
                                </div>
                              )}
                              {city.description && (
                                <p className="text-sm text-gray-600 line-clamp-2">
                                  {city.description}
                                </p>
                              )}
                              <div className="mt-2 flex items-center gap-1 text-blue-600 opacity-0 group-hover/city:opacity-100 transition-opacity duration-300">
                                <span className="text-sm">פרטים נוספים</span>
                                <svg className="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 
