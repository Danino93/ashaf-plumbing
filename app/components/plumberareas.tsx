"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Script from 'next/script';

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
    name: 'שירותי אינסטלציה בצפון',
    description: 'שירותי אינסטלציה מקצועיים בכל רחבי הצפון',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    cities: [
      {
        name: 'אינסטלטור בחיפה',
        href: '/plumbing/areas/haifa',
        population: '285,300',
        description: 'שירותי אינסטלציה מקצועיים באזור חיפה',
        isPopular: true
      },
      {
        name: 'אינסטלטור בקריות',
        href: '/plumbing/areas/krayot',
        population: '220,000',
        description: 'שירותי אינסטלציה מקיפים לכל אזור הקריות',
        isPopular: true
      },
      {
        name: 'אינסטלטור בנהריה',
        href: '/plumbing/areas/nahariya',
        population: '60,000',
        description: 'שירות אינסטלציה מקצועי לאזור נהריה'
      },
      {
        name: 'אינסטלטור בעכו',
        href: '/plumbing/areas/akko',
        population: '55,000',
        description: 'פתרונות אינסטלציה מקצועיים בעכו והסביבה'
      },
      {
        name: 'אינסטלטור ביוקנעם',
        href: '/plumbing/areas/yokneam',
        population: '24,000',
        description: 'שירותי אינסטלציה מקיפים ליוקנעם והסביבה'
      },
      {
        name: 'אינסטלטור בנשר',
        href: '/plumbing/areas/nesher',
        population: '24,000',
        description: 'שירותי אינסטלציה מקצועיים בנשר'
      },
      {
        name: 'אינסטלטור בטבעון',
        href: '/plumbing/areas/tivon',
        population: '18,000',
        description: 'שירות אינסטלציה איכותי לטבעון והסביבה'
      },
      {
        name: 'אינסטלטור ברמת ישי',
        href: '/plumbing/areas/ramat-yishai',
        population: '8,000',
        description: 'פתרונות אינסטלציה לרמת ישי והסביבה'
      },
      {
        name: 'אינסטלטור בכרמיאל',
        href: '/plumbing/areas/karmiel',
        population: '45,300',
        description: 'שירותי אינסטלציה מהירים בכרמיאל'
      },
      {
        name: 'אינסטלטור בטירת הכרמל',
        href: '/plumbing/areas/tirat-carmel',
        population: '19,000',
        description: 'שירותי אינסטלציה בטירת הכרמל והסביבה'
      },
      {
        name: 'אינסטלטור במעלות',
        href: '/plumbing/areas/maalot',
        population: '21,000',
        description: 'שירות אינסטלציה מקצועי למעלות והסביבה'
      },
      {
        name: 'אינסטלטור בשלומי',
        href: '/plumbing/areas/shlomi',
        population: '6,500',
        description: 'פתרונות אינסטלציה לשלומי והסביבה'
      },
      {
        name: 'אינסטלטור בנוף הגליל',
        href: '/plumbing/areas/nof-hagalil',
        population: '41,000',
        description: 'שירותי אינסטלציה בנוף הגליל והסביבה'
      },
      {
        name: 'אינסטלטור בעתלית',
        href: '/plumbing/areas/atlit',
        population: '9,000',
        description: 'שירותי אינסטלציה מקצועיים בעתלית'
      }
    ]
  }
];

export default function PlumberAreas() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "אשף האינסטלציה - שירותי אינסטלציה בצפון",
    "description": "שירותי אינסטלציה מקצועיים בכל רחבי הצפון, כולל חיפה, קריות, עכו, כרמיאל ועוד",
    "areaServed": {
      "@type": "State",
      "name": "צפון ישראל"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי אינסטלציה",
      "itemListElement": serviceAreas[0].cities.map((city, index) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": city.name,
          "areaServed": {
            "@type": "City",
            "name": city.name.replace('אינסטלטור ב', '')
          }
        }
      }))
    }
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.4
      }
    }
  };

  return (
    <>
      <Script id="schema-plumber-areas" type="application/ld+json">
        {JSON.stringify(schemaData)}
      </Script>
      <section className="py-24 relative overflow-hidden" aria-label="אזורי שירות אינסטלציה בצפון">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-blue-50/30">
          <motion.div
            initial={{ opacity: 1, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"
          />
          <motion.div
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%"],
              opacity: [0.1, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-transparent to-purple-100/20"
          />
        </div>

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
              className="inline-block relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-400 blur-lg opacity-30 rounded-full"></div>
              <div className="relative bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6">
                <span role="text" aria-label="אזור שירות">פריסה בצפון הארץ</span>
              </div>
            </motion.div>

            <div className="relative">
              <motion.h2
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4"
              >
                שירותי אינסטלציה בצפון הארץ
              </motion.h2>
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
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, scale: 1 }}
                      whileInView={{ x: 120, y: -50, scale: 1.2 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🚰</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              אנחנו מספקים שירותי אינסטלציה מקצועיים ומהירים בכל אזור הצפון, כולל תיקוני אינסטלציה דחופים ושירות 24/7
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-1 gap-8"
          >
            {serviceAreas.map((area, areaIndex) => (
              <motion.div
                key={area.name}
                variants={itemVariants}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-blue-800/20 rounded-[20px] blur-xl opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:duration-200"></div>
                
                <div className="relative bg-white/90 backdrop-blur-xl rounded-[16px] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-blue-100/20 transition-all duration-300 group-hover:shadow-[0_15px_40px_rgba(59,130,246,0.15)]">
                  <div className="absolute inset-0 overflow-hidden rounded-[16px]">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white/80 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <motion.div
                      animate={{
                        backgroundPosition: ["0% 0%", "100% 100%"],
                      }}
                      transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                      className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-500"
                    />
                    <div className="absolute inset-0">
                      <motion.div
                        animate={{
                          rotate: [0, 360],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(59,130,246,0.1)_360deg)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                    </div>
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

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {area.cities.map((city, cityIndex) => (
                        <motion.div
                          key={city.name}
                          variants={itemVariants}
                          whileHover={{ scale: 1.02, y: -5 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Link href={city.href}>
                            <div className="group/city relative p-4 rounded-xl border border-blue-100/20 hover:border-blue-300/50 transition-all duration-300 bg-gradient-to-br from-white/80 to-blue-50/30 hover:from-blue-50/80 hover:to-white/80 backdrop-blur-xl hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)]">
                              {city.isPopular && (
                                <motion.div
                                  initial={{ opacity: 1, scale: 0.5, y: -20 }}
                                  animate={{ opacity: 1, scale: 1, y: 0 }}
                                  className="absolute -top-2 -right-2 z-10"
                                >
                                  <div className="relative">
                                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-full blur opacity-30 animate-pulse"></div>
                                    <div className="relative px-3 py-1 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white text-xs font-medium rounded-full shadow-lg">
                                      פופולרי 🔥
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                              
                              <motion.div
                                initial={{ opacity: 1, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: cityIndex * 0.1 }}
                                className="relative"
                              >
                                <h2 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-blue-800 group-hover/city:from-blue-700 group-hover/city:to-blue-900 transition-all duration-300">
                                  {city.name}
                                </h2>
                                {city.population && (
                                  <div className="text-sm text-blue-600/70 mb-1 font-medium">
                                    {city.population} תושבים
                                  </div>
                                )}
                                {city.description && (
                                  <p className="text-sm text-gray-600 line-clamp-2 group-hover/city:text-gray-700">
                                    {city.description}
                                  </p>
                                )}
                                <motion.div
                                  initial={{ opacity: 1 }}
                                  whileHover={{ opacity: 1 }}
                                  className="mt-2 flex items-center gap-1 text-blue-600"
                                >
                                  <span className="text-sm font-medium">פרטים נוספים</span>
                                  <motion.svg
                                    whileHover={{ x: -3 }}
                                    className="w-4 h-4 transform rotate-180"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                  </motion.svg>
                                </motion.div>

                                <div className="absolute inset-0 rounded-xl transition-opacity duration-300 opacity-0 group-hover/city:opacity-100">
                                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-blue-800/5"></div>
                                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]"></div>
                                </div>
                              </motion.div>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 prose prose-lg max-w-none"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">אינסטלטור מקצועי בכל הצפון</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">כיסוי מלא לכל אזור הצפון</h3>
                <p className="text-gray-600 mb-4">
                  אנחנו מספקים שירותי אינסטלציה מקצועיים בפריסה רחבה בכל אזור הצפון. הצוות שלנו מכיר היטב את המאפיינים הייחודיים של כל אזור:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>🏢 <strong>חיפה והקריות:</strong> מומחיות בטיפול במבנים רבי קומות ותשתיות עירוניות מורכבות</li>
                  <li>🏘️ <strong>הקריות והסביבה:</strong> שירות מהיר ומקצועי לשכונות המגורים ואזורי התעשייה</li>
                  <li>🌊 <strong>ערי החוף:</strong> התמחות בתיקון בעיות אינסטלציה הנובעות מקרבה לים ולחות גבוהה</li>
                  <li>🏡 <strong>יישובי הגליל:</strong> פתרונות מותאמים לבתים פרטיים וצנרת ישנה</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">יתרונות העבודה עם אינסטלטור מקומי</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-1">⏱️</span>
                    <span><strong>זמן הגעה מהיר במיוחד</strong> - נמצאים באזור שלך ומכירים את כל הדרכים</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-1">🏘️</span>
                    <span><strong>היכרות עם המבנים באזור</strong> - מכירים את סוגי הצנרת והבעיות האופייניות לאזור</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-1">👥</span>
                    <span><strong>קשרי קהילה חזקים</strong> - המלצות רבות מלקוחות מרוצים באזור מגוריך</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 font-bold mt-1">💰</span>
                    <span><strong>מחירים הוגנים</strong> - ללא חיוב על זמן נסיעה ארוך או תוספות מיותרות</span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <h4 className="text-lg font-semibold text-blue-800 mb-2">שירות חירום 24/7 בכל אזור הצפון</h4>
                  <p className="text-blue-600">
                    אנחנו זמינים 24 שעות ביממה, 7 ימים בשבוע לכל קריאת חירום. הצוות המקומי שלנו יגיע אליכם במהירות לכל מקום בצפון.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">מחפשים אינסטלטור מקצועי באזור שלכם?</h3>
              <p className="text-lg text-gray-600">
                בחרו את העיר שלכם מהרשימה למעלה וקבלו שירות מקצועי, אמין ומהיר מהאינסטלטור המוביל באזורכם. אנחנו כאן בשבילכם בכל שעה ולכל בעיית אינסטלציה.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl opacity-10"
        />
      </section>
    </>
  );
}
