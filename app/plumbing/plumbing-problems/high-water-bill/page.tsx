import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HighWaterBillPage() {
  // נתוני SEO
  const seoData = {
    title: "חשבון מים גבוה? פתרונות מקצועיים לחיסכון במים | אשף האינסטלציה",
    description: "מתמודדים עם חשבון מים גבוה? צוות המומחים שלנו מספק פתרונות מקצועיים לאיתור נזילות, תיקון צנרת ומניעת בזבוז מים. שירות 24/7 בכל הארץ",
    keywords: ["חשבון מים גבוה", "איתור נזילות", "תיקון נזילות", "חיסכון במים", "אינסטלטור מומחה", "בדיקת נזילות", "תיקון צנרת", "צריכת מים גבוהה"],
    ogTitle: "פתרונות מקצועיים לחשבון מים גבוה | שירות 24/7",
    ogDescription: "סובלים מחשבון מים גבוה? צוות המומחים שלנו יאתר את מקור הבעיה ויספק פתרון מקצועי. שירות מהיר, אחריות מלאה ומחירים הוגנים.",
    ogImage: "/images/high-water-bill-solution.jpg",
    openGraph: {
      title: "פתרונות לחשבון מים גבוה | אשף האינסטלציה",
      description: "שירות מקצועי לאיתור וטיפול בבעיות צריכת מים גבוהה. מומחים באיתור נזילות ותיקון צנרת.",
      url: "https://ashaf-inst.co.il/plumbing/plumbing-problems/high-water-bill",
      type: "website",
      locale: "he_IL",
      site_name: "אשף האינסטלציה"
    }
  };

  // נתוני Schema.org
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "טיפול בחשבון מים גבוה",
    description: "שירות מקצועי לאיתור וטיפול בבעיות צריכת מים גבוהה, כולל איתור נזילות נסתרות ותיקון צנרת",
    provider: {
      "@type": "LocalBusiness",
      name: "אשף האינסטלציה",
      image: "/images/logo.png",
      telephone: "052-4516082",
      priceRange: "₪₪",
      address: {
        "@type": "PostalAddress",
        addressLocality: "חיפה והקריות",
        addressRegion: "חיפה",
        addressCountry: "IL"
      }
    },
    areaServed: [
      {
        "@type": "City",
        name: "חיפה",
        sameAs: "https://www.wikipedia.org/wiki/Haifa"
      },
      {
        "@type": "City",
        name: "קריות",
        sameAs: "https://www.wikipedia.org/wiki/Krayot"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "שירותי איתור וטיפול בבעיות צריכת מים",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "איתור נזילות מקצועי",
            description: "שימוש בציוד מתקדם לאיתור נזילות נסתרות"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "תיקון צנרת",
            description: "תיקון והחלפת צנרת פגומה"
          }
        }
      ]
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "180",
      bestRating: "5",
      worstRating: "1"
    }
  };

  // נתוני Hero Section
  const heroData = {
    title: "חשבון המים שלך גבוה מדי?",
    subtitle: "פתרון מקצועי תוך 30 דקות",
    description: "צוות המומחים שלנו מתמחה באיתור וטיפול בבעיות צריכת מים גבוהה. עם ציוד מתקדם וניסיון רב, נאתר את מקור הבעיה ונטפל בה באופן מיידי.",
    mainImage: {
      src: "/images/high-water-bill-hero.jpg",
      alt: "איתור נזילות מים מקצועי"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "בעיות אינסטלציה", href: "/plumbing/plumbing-problems" },
      { label: "חשבון מים גבוה", href: "/plumbing/plumbing-problems/high-water-bill" }
    ]
  };

  // נתוני Expert Section
  const expertData = {
    title: "המומחים לאיתור נזילות וחיסכון במים",
    subtitle: "הצוות המקצועי ביותר בחיפה והקריות",
    description: "עם ניסיון של מעל 20 שנות ניסיון בתחום, אנחנו מתמחים באיתור וטיפול בכל סוגי הנזילות והבעיות שגורמות לחשבון מים גבוה",
    image: {
      src: "/images/expert-leak-detection.jpg",
      alt: "צוות מומחה לאיתור נזילות"
    },
    stats: [
      {
        value: "20+",
        label: "שנות ניסיון",
        icon: "🏆"
      },
      {
        value: "1000+",
        label: "לקוחות מרוצים",
        icon: "👥"
      },
      {
        value: "100%",
        label: "שביעות רצון",
        icon: "⭐"
      }
    ],
    features: [
      {
        title: "איתור נזילות מתקדם",
        description: "שימוש בטכנולוגיה חדישה לאיתור מדויק של נזילות נסתרות"
      },
      {
        title: "צוות מקצועי ומיומן",
        description: "טכנאים מוסמכים עם ניסיון רב בטיפול בבעיות צריכת מים גבוהה"
      },
      {
        title: "שירות מהיר ואמין",
        description: "הגעה מהירה לכל מקום בחיפה והקריות תוך 30 דקות"
      },
      {
        title: "אחריות מלאה",
        description: "אחריות על כל עבודה שאנחנו מבצעים, לשביעות רצונכם המלאה"
      }
    ]
  };

  // נתוני Navigation
  const navigationData = [
    { id: "symptoms", label: "סימנים לנזילה", href: "#symptoms" },
    { id: "bill-guide", label: "מדריך חשבון מים", href: "#bill-guide" },
    { id: "emergency", label: "מדריך חירום", href: "#emergency" },
    { id: "rights", label: "זכויות וחובות", href: "#rights" },
    { id: "myths", label: "מיתוסים ועובדות", href: "#myths" },
    { id: "solutions", label: "פתרונות", href: "#solutions" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "advantages", label: "יתרונות", href: "#advantages" },
    { id: "tips", label: "טיפים לחיסכון", href: "#tips" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "testimonials", label: "המלצות", href: "#testimonials" },
    { id: "diy-guide", label: "מדריך DIY", href: "#diy-guide" },
    { id: "insurance", label: "מידע ביטוחי", href: "#insurance" }
  ];

  // נתוני Main Title
  const mainTitleData = {
    title: "פתרונות מקצועיים לחשבון מים גבוה",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים פתרונות מקיפים לכל בעיה שגורמת לחשבון מים גבוה, כולל איתור נזילות נסתרות, תיקון צנרת פגומה ומתן המלצות לחיסכון במים"
  };

  return (
    <PlumberLayout
      seoData={seoData}
      schemaData={schemaData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      {/* סקשן 1: סימנים לחשבון מים גבוה */}
      <section id="symptoms" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <motion.h2 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center"
            >
              סימנים לחשבון מים גבוה
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "עלייה פתאומית בחשבון",
                  description: "זינוק משמעותי בחשבון המים ללא שינוי בהרגלי הצריכה",
                  icon: "📈"
                },
                {
                  title: "רעשי מים בקירות",
                  description: "שמיעת זרימת מים בקירות גם כשכל הברזים סגורים",
                  icon: "👂"
                },
                {
                  title: "כתמי רטיבות",
                  description: "הופעת כתמי רטיבות על קירות, תקרות או רצפות",
                  icon: "💧"
                },
                {
                  title: "שעון מים מסתובב",
                  description: "תנועה בשעון המים גם כשאין שימוש במים בבית",
                  icon: "⏱️"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 50 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 * index }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  className="flex items-start gap-4 bg-blue-50 rounded-xl p-4 hover:shadow-lg transition-shadow"
                >
                  <motion.span 
                    initial={{ rotate: -180, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="text-2xl"
                  >
                    {item.icon}
                  </motion.span>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: מדריך השוואת חשבונות מים */}
      <section id="bill-guide" className="py-12 md:py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6"
            >
              מדריך מקיף
            </motion.div>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4"
            >
              איך לקרוא את חשבון המים שלכם?
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">מרכיבי חשבון המים</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "צריכה ביתית",
                    description: "תעריף מדורג: עד 3.5 קוב לנפש - תעריף נמוך, מעל - תעריף גבוה",
                    icon: "🏠"
                  },
                  {
                    title: "צריכה משותפת",
                    description: "הפרשי מדידה בין המונה הראשי למונים הדירתיים",
                    icon: "🏢"
                  },
                  {
                    title: "אגרת ביוב",
                    description: "חיוב קבוע לפי צריכת המים בפועל",
                    icon: "💧"
                  },
                  {
                    title: "חיובים קבועים",
                    description: "אחזקת מערכת המים והביוב העירונית",
                    icon: "📊"
                  }
                ].map((item, index) => (
                  <motion.li 
                    key={index}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-start gap-3 bg-blue-50/50 rounded-lg p-3"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">טבלת צריכה ממוצעת</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="py-3 px-4 text-right font-bold">גודל משק בית</th>
                      <th className="py-3 px-4 text-center font-bold">צריכה חודשית ממוצעת</th>
                      <th className="py-3 px-4 text-center font-bold">טווח מחירים</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { size: "יחיד", usage: "3-5 קוב", price: "₪80-120" },
                      { size: "זוג", usage: "6-8 קוב", price: "₪130-180" },
                      { size: "משפחה (4 נפשות)", usage: "12-15 קוב", price: "₪220-300" },
                      { size: "משפחה גדולה (6+)", usage: "18-22 קוב", price: "₪350-450" }
                    ].map((row, index) => (
                      <motion.tr 
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * index }}
                        className="hover:bg-blue-50/30 transition-colors"
                      >
                        <td className="py-3 px-4 text-right font-medium text-gray-900">{row.size}</td>
                        <td className="py-3 px-4 text-center text-gray-600">{row.usage}</td>
                        <td className="py-3 px-4 text-center text-gray-600">{row.price}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-gray-500 mt-4 text-center">* המחירים מבוססים על תעריפי 2024 וכוללים אגרת ביוב</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 bg-blue-50 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">איך לזהות חריגות בחשבון?</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "השוואה היסטורית",
                  description: "בדקו את הצריכה מול אותה תקופה בשנה שעברה",
                  icon: "📅"
                },
                {
                  title: "בדיקת הפרשים",
                  description: "זיהוי קפיצות משמעותיות בין חודשים עוקבים",
                  icon: "📊"
                },
                {
                  title: "השוואה לממוצע",
                  description: "בדקו אם הצריכה חורגת מהממוצע למשק בית בגודל שלכם",
                  icon: "📈"
                },
                {
                  title: "תיעוד שינויים",
                  description: "רשמו שינויים משמעותיים במספר הדיירים או בשימוש",
                  icon: "✍️"
                }
              ].map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-start gap-3"
                >
                  <span className="text-2xl">{tip.icon}</span>
                  <div>
                    <h4 className="font-bold text-gray-900">{tip.title}</h4>
                    <p className="text-gray-600">{tip.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: מדריך חירום */}
      <section id="emergency" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-full text-sm font-bold mb-4">מדריך חירום</div>
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">התגלה חשבון מים חריג?</h2>
            <p className="text-xl text-gray-600">צעדים מיידיים שיש לנקוט כשמתגלה חשבון מים גבוה במיוחד</p>
          </motion.div>

          <div className="grid gap-6">
            {[
              {
                title: "1. בדיקה מיידית של שעון המים",
                description: "סגרו את כל ברזי המים בבית וצפו בשעון המים. אם הוא ממשיך להסתובב, יש נזילה.",
                icon: "⚡",
                urgent: true
              },
              {
                title: "2. סגירת ברז המים הראשי",
                description: "אם גיליתם נזילה משמעותית, סגרו את ברז המים הראשי עד להגעת איש מקצוע.",
                icon: "🚰",
                urgent: true
              },
              {
                title: "3. תיעוד ובדיקה",
                description: "צלמו את שעון המים ותעדו את המצב. בדקו האם יש סימני רטיבות או נזילות גלויות.",
                icon: "📸",
                urgent: false
              },
              {
                title: "4. פנייה לתאגיד המים",
                description: "דווחו לתאגיד המים על החריגה ובקשו בדיקה של החשבון.",
                icon: "📞",
                urgent: false
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-start gap-4 p-6 rounded-2xl ${
                  step.urgent ? 'bg-red-50 border border-red-200' : 'bg-white shadow-lg'
                }`}
              >
                <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                  step.urgent ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className={`text-lg font-bold mb-2 ${
                    step.urgent ? 'text-red-700' : 'text-gray-900'
                  }`}>{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {step.urgent && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-red-100 text-red-600 text-sm font-medium">
                    דחוף
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {/* קריאה לפעולה בחירום */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
          >
            <h3 className="text-2xl font-bold mb-4">זקוקים לעזרה דחופה?</h3>
            <p className="text-lg mb-6">צוות החירום שלנו זמין 24/7 לטיפול בבעיות דחופות</p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:052-4516082"
              className="inline-flex items-center justify-center gap-2 bg-white text-red-600 px-8 py-4 rounded-xl font-bold transition-all hover:bg-red-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              חייגו עכשיו - 052-4516082
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: זכויות וחובות */}
      <section id="rights" className="py-12 md:py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">זכויות וחובות בנושא חשבון מים</h2>
            <p className="text-xl text-gray-600">מידע חשוב על זכויותיכם מול תאגיד המים במקרה של חשבון גבוה</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* זכויות הצרכן */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-green-100 rounded-lg">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">זכויות הצרכן</h3>
              </div>
              <ul className="space-y-4">
                {[
                  {
                    title: "בדיקת מד מים",
                    description: "זכאות לבדיקת תקינות מד המים על ידי מעבדה מוסמכת"
                  },
                  {
                    title: "הקלות בתשלום",
                    description: "אפשרות לפריסת תשלומים במקרה של חשבון חריג"
                  },
                  {
                    title: "זיכוי בגין נזילה",
                    description: "זכאות להקלה בתעריף במקרה של נזילה סמויה שתוקנה"
                  },
                  {
                    title: "שקיפות מידע",
                    description: "זכות לקבל פירוט מלא של חישוב החשבון"
                  }
                ].map((right, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <h4 className="font-bold text-gray-900">{right.title}</h4>
                      <p className="text-gray-600">{right.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* חובות הצרכן */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">חובות הצרכן</h3>
              </div>
              <ul className="space-y-4">
                {[
                  {
                    title: "דיווח על נזילה",
                    description: "חובה לדווח לתאגיד המים על נזילה שהתגלתה"
                  },
                  {
                    title: "תיקון נזילות",
                    description: "אחריות לתיקון נזילות בתחום הנכס"
                  },
                  {
                    title: "תשלום במועד",
                    description: "חובת תשלום חשבון המים במועד שנקבע"
                  },
                  {
                    title: "גישה למד המים",
                    description: "מתן גישה לקריאת מד המים"
                  }
                ].map((duty, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <h4 className="font-bold text-gray-900">{duty.title}</h4>
                      <p className="text-gray-600">{duty.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* מידע נוסף */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-blue-50 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">מידע חשוב</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "זמן טיפול בפניות",
                  description: "תאגיד המים מחויב לטפל בפנייתכם תוך 14 ימי עבודה"
                },
                {
                  title: "ערעור על חשבון",
                  description: "ניתן להגיש ערעור על חשבון חריג תוך 30 יום מקבלתו"
                },
                {
                  title: "בדיקת מד מים",
                  description: "עלות הבדיקה משתנה בהתאם לגודל הנכס והיקף הבדיקה. צרו קשר לקבלת הצעת מחיר."
                },
                {
                  title: "סיוע משפטי",
                  description: "זכאות לסיוע משפטי במקרים של מחלוקת מול התאגיד"
                }
              ].map((info, index) => (
                <div key={index} className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-900">{info.title}</h4>
                    <p className="text-gray-600">{info.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: מיתוסים ועובדות */}
      <section id="myths" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מיתוסים ועובדות על חשבון מים גבוה</h2>
            <p className="text-xl text-gray-600">הפרכת מיתוסים נפוצים והצגת העובדות האמיתיות</p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                myth: "חשבון מים גבוה תמיד מעיד על נזילה",
                fact: "לא בהכרח. חשבון גבוה יכול לנבוע גם משינוי בהרגלי צריכה, תקלה במד המים, או שימוש מוגבר בעונות מסוימות.",
                icon: "💧"
              },
              {
                myth: "אי אפשר לערער על חשבון מים",
                fact: "ניתן וצריך לערער על חשבון חריג. לצרכנים יש זכות מלאה לבדוק ולערער על חשבון מים תוך 30 יום.",
                icon: "📝"
              },
              {
                myth: "נזילה קטנה לא משפיעה על החשבון",
                fact: "גם נזילה קטנה יכולה לבזבז מאות ליטרים של מים בחודש. טפטוף מברז יכול לבזבז עד 20 ליטר ביום!",
                icon: "💰"
              },
              {
                myth: "בדיקת נזילות היא תהליך הרסני",
                fact: "כיום יש שיטות מתקדמות לאיתור נזילות ללא הרס, כמו צילום תרמי וגלאי רעשים מתקדמים.",
                icon: "🔍"
              },
              {
                myth: "אין דרך למנוע חשבון מים גבוה",
                fact: "ניתן למנוע חשבונות גבוהים על ידי בדיקות תקופתיות, תחזוקה שוטפת והתקנת אביזרים חסכוניים.",
                icon: "✅"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* מיתוס */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">המיתוס</h4>
                      <p className="text-gray-600">{item.myth}</p>
                    </div>
                  </div>

                  {/* עובדה */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">העובדה</h4>
                      <p className="text-gray-600">{item.fact}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* טיפ מקצועי */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">טיפ מקצועי</h3>
                <p className="text-blue-100">בצעו בדיקת נזילות פשוטה אחת לחודש: סגרו את כל הברזים ובדקו את מד המים. אם הוא מסתובב, יש נזילה שדורשת טיפול.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 2: פתרונות */}
      <section id="solutions" className="py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6"
            >
              הפתרונות שלנו
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">הפתרונות המתקדמים שלנו לחשבון מים גבוה</h2>
            <p className="text-xl text-gray-600">שילוב של טכנולוגיה מתקדמת וניסיון מקצועי לפתרון מהיר ויעיל</p>
          </motion.div>

          <div className="grid gap-8">
            {[
              {
                title: "איתור נזילות מתקדם",
                description: "שימוש במערכות טכנולוגיות מתקדמות לאיתור מדויק של נזילות נסתרות",
                image: "/images/leak-detection.jpg",
                features: [
                  {
                    title: "מצלמה תרמית",
                    description: "זיהוי נזילות נסתרות בקירות וברצפה",
                    icon: "🔍"
                  },
                  {
                    title: "גלאי רעשים אולטרסוני",
                    description: "איתור נזילות בצנרת תת-קרקעית",
                    icon: "👂"
                  },
                  {
                    title: "בדיקת לחץ ממוחשבת",
                    description: "מדידת לחצים מדויקת לאיתור נקודות כשל",
                    icon: "📊"
                  }
                ],
                benefits: ["איתור מדויק", "ללא הרס", "חיסכון בזמן"]
              },
              {
                title: "תיקון צנרת מתקדם",
                description: "פתרונות מתקדמים לתיקון צנרת ללא הרס מיותר",
                image: "/images/pipe-repair.jpg",
                features: [
                  {
                    title: "שרוול צנרת",
                    description: "תיקון צנרת ללא חציבה או החלפה",
                    icon: "🔧"
                  },
                  {
                    title: "החלפת צנרת בשיטת ההשחלה",
                    description: "החלפת צנרת ישנה בחדשה ללא הרס",
                    icon: "🔄"
                  },
                  {
                    title: "תיקון נקודתי",
                    description: "תיקון ממוקד של נזילות ללא החלפת צנרת מלאה",
                    icon: "🎯"
                  }
                ],
                benefits: ["חיסכון בעלויות", "עבודה נקייה", "אחריות מורחבת"]
              },
              {
                title: "מערכות חיסכון והתראה",
                description: "התקנת מערכות חכמות למניעת בזבוז מים וזיהוי נזילות בזמן אמת",
                image: "/images/smart-water.jpg",
                features: [
                  {
                    title: "מערכת ניטור חכמה",
                    description: "התראות בזמן אמת על צריכה חריגה",
                    icon: "📱"
                  },
                  {
                    title: "ברזים אלקטרוניים",
                    description: "חיסכון של עד 70% בצריכת המים",
                    icon: "🚰"
                  },
                  {
                    title: "מערכת סגירה אוטומטית",
                    description: "מניעת נזקי הצפה בזמן אמת",
                    icon: "🔐"
                  }
                ],
                benefits: ["חיסכון מיידי", "שליטה מלאה", "מניעת נזקים"]
              }
            ].map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                    <p className="text-gray-600 mb-6">{solution.description}</p>
                    
                    <div className="space-y-4">
                      {solution.features.map((feature, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * i }}
                          className="flex items-start gap-3"
                        >
                          <span className="text-2xl">{feature.icon}</span>
                          <div>
                            <h4 className="font-bold text-gray-900">{feature.title}</h4>
                            <p className="text-gray-600 text-sm">{feature.description}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {solution.benefits.map((benefit, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-medium"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative h-full min-h-[300px] bg-gray-100">
                    <Image
                      src={solution.image}
                      alt={solution.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent">
                      <div className="absolute bottom-6 left-6 right-6">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-full bg-white/90 backdrop-blur-sm text-gray-900 px-6 py-3 rounded-xl font-bold transition-all hover:bg-white"
                        >
                          קבל הצעת מחיר
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* קריאה לפעולה */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-xl text-gray-600 mb-6">
              לא בטוחים איזה פתרון מתאים לכם? צרו קשר לייעוץ מקצועי חינם
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:052-4516082"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-400 text-white px-8 py-4 rounded-xl font-bold transition-all hover:from-blue-700 hover:to-blue-500"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              התקשרו עכשיו - 052-4516082
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* סקשן 3: תהליך העבודה */}
      <section id="process" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">תהליך העבודה שלנו</h2>
            <p className="text-xl text-gray-600">איך אנחנו מטפלים בבעיית חשבון המים הגבוה שלכם</p>
          </motion.div>

          <div className="relative">
            {/* קו תהליך אנכי */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 transform -translate-x-1/2 hidden md:block" />

            {[
              {
                title: "1. פנייה ראשונית",
                description: "צרו קשר ותאמו ביקור טכנאי מומחה",
                icon: "📞"
              },
              {
                title: "2. אבחון מקצועי",
                description: "ביצוע בדיקה מקיפה לאיתור מקור הבעיה",
                icon: "🔍"
              },
              {
                title: "3. הצעת פתרון",
                description: "קבלת הצעת מחיר מפורטת לטיפול בבעיה",
                icon: "📝"
              },
              {
                title: "4. ביצוע העבודה",
                description: "תיקון מקצועי עם אחריות מלאה",
                icon: "🛠️"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex items-center gap-4 mb-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <span className="text-3xl mb-4 inline-block">{step.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </div>
                <div className="hidden md:block w-4 h-4 bg-blue-500 rounded-full relative z-10" />
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 4: יתרונות */}
      <section id="advantages" className="py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">למה לבחור בנו?</h2>
            <p className="text-xl text-gray-600">היתרונות שהופכים אותנו למובילים בתחום</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "זמינות 24/7",
                description: "זמינים עבורכם בכל שעה, כולל שבתות וחגים",
                icon: "⏰"
              },
              {
                title: "ציוד מתקדם",
                description: "שימוש בטכנולוגיה החדישה ביותר לאיתור נזילות",
                icon: "🔧"
              },
              {
                title: "צוות מקצועי",
                description: "טכנאים מוסמכים עם ניסיון רב בתחום",
                icon: "👨‍🔧"
              },
              {
                title: "אחריות מלאה",
                description: "אחריות על כל עבודה שאנחנו מבצעים",
                icon: "✅"
              },
              {
                title: "מחירים הוגנים",
                description: "תמחור שקוף והוגן ללא הפתעות",
                icon: "💰"
              },
              {
                title: "שירות מהיר",
                description: "הגעה מהירה תוך 30 דקות בממוצע",
                icon: "🚗"
              }
            ].map((advantage, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <span className="text-4xl mb-4 inline-block">{advantage.icon}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 5: טיפים לחיסכון */}
      <section id="tips" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">טיפים לחיסכון במים</h2>
            <p className="text-xl text-gray-600">עצות מקצועיות שיעזרו לכם להוריד את חשבון המים</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "בדיקת נזילות תקופתית",
                description: "בצעו בדיקה פשוטה של שעון המים בשעות הלילה",
                icon: "🔍"
              },
              {
                title: "התקנת חסכמים",
                description: "התקינו חסכמים בכל הברזים בבית",
                icon: "💧"
              },
              {
                title: "תחזוקה שוטפת",
                description: "בדקו ותחזקו את מערכת האינסטלציה באופן קבוע",
                icon: "🔧"
              },
              {
                title: "שימוש מושכל",
                description: "הקפידו על שימוש חסכוני במים בפעולות יומיומיות",
                icon: "💡"
              }
            ].map((tip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-blue-50 rounded-xl p-6 flex items-start gap-4"
              >
                <span className="text-3xl">{tip.icon}</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-600">{tip.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 6: שאלות נפוצות */}
      <section id="faq" className="py-12 md:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">שאלות נפוצות</h2>
            <p className="text-xl text-gray-600">תשובות לשאלות הנפוצות ביותר בנושא חשבון מים גבוה</p>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                question: "מה עושים כשמקבלים חשבון מים גבוה?",
                answer: "ראשית, בדקו אם יש שינוי בהרגלי הצריכה. אם לא, מומלץ לבצע בדיקת נזילות מקצועית."
              },
              {
                question: "כמה עולה בדיקת נזילות?",
                answer: "עלות הבדיקה משתנה בהתאם לגודל הנכס והיקף הבדיקה. צרו קשר לקבלת הצעת מחיר."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנחנו מעניקים אחריות מלאה על כל עבודה שאנחנו מבצעים."
              },
              {
                question: "תוך כמה זמן מגיעים?",
                answer: "אנחנו מגיעים תוך 30 דקות בממוצע לכל קריאה דחופה."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 7: המלצות לקוחות */}
      <section id="testimonials" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מה הלקוחות אומרים</h2>
            <p className="text-xl text-gray-600">חוות דעת מלקוחות מרוצים</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: "דני כהן",
                location: "חיפה",
                rating: 5,
                text: "הגיעו במהירות, איתרו את הנזילה ופתרו את הבעיה. ממליץ בחום!"
              },
              {
                name: "מירי לוי",
                location: "קרית ביאליק",
                rating: 5,
                text: "שירות מקצועי ואדיב. חסכו לי המון כסף בחשבון המים."
              },
              {
                name: "יוסי אברהם",
                location: "קרית מוצקין",
                rating: 5,
                text: "עבודה מקצועית ונקייה. מחיר הוגן ושירות מעולה."
              },
              {
                name: "רחל שמעוני",
                location: "קרית ים",
                rating: 5,
                text: "הגיעו בזמן, פתרו את הבעיה במהירות. מומלצים ביותר!"
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">{review.text}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{review.name}</span>
                  <span>{review.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן חדש: מדריך DIY לאיתור נזילות */}
      <section id="diy-guide" className="py-12 md:py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">מדריך DIY לאיתור נזילות</h2>
            <p className="text-xl text-gray-600">צעדים פשוטים שתוכלו לבצע בעצמכם לאיתור נזילות</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* בדיקות בסיסיות */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">בדיקות בסיסיות</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "בדיקת שעון המים",
                    description: "סגרו את כל הברזים וצפו בשעון המים למשך 30 דקות",
                    icon: "⏱️"
                  },
                  {
                    title: "בדיקת אסלות",
                    description: "הוסיפו צבע מאכל למיכל והמתינו 30 דקות לראות אם הצבע מופיע באסלה",
                    icon: "🚽"
                  },
                  {
                    title: "בדיקת ברזים",
                    description: "בדקו טפטופים וסימני רטיבות מתחת לכיורים",
                    icon: "🚰"
                  },
                  {
                    title: "בדיקת מכשירי חשמל",
                    description: "בדקו נזילות ממדיח, מכונת כביסה ומקרר",
                    icon: "🔌"
                  }
                ].map((check, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-2xl">{check.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900">{check.title}</h4>
                      <p className="text-gray-600">{check.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* סימנים לנזילה */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">סימנים לנזילה</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "כתמי רטיבות",
                    description: "בדקו קירות, תקרות ורצפות לסימני רטיבות או עובש",
                    icon: "💧"
                  },
                  {
                    title: "רעשי מים",
                    description: "האזינו לרעשי זרימת מים כשכל הברזים סגורים",
                    icon: "👂"
                  },
                  {
                    title: "ריח עובש",
                    description: "שימו לב לריחות חריגים שעלולים להעיד על נזילה נסתרת",
                    icon: "👃"
                  },
                  {
                    title: "סדקים",
                    description: "חפשו סדקים בקירות או ברצפה שעלולים להעיד על נזילה",
                    icon: "🔍"
                  }
                ].map((sign, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-2xl">{sign.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900">{sign.title}</h4>
                      <p className="text-gray-600">{sign.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* אזהרה חשובה */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-yellow-50 border border-yellow-200 rounded-2xl p-6"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">חשוב לדעת!</h4>
                <p className="text-gray-600">בדיקות אלו הן ראשוניות בלבד. במקרה של חשד לנזילה משמעותית, מומלץ להזמין איש מקצוע מוסמך לבדיקה מקיפה.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן חדש: מידע על כיסוי ביטוחי */}
      <section id="insurance" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">מידע על כיסוי ביטוחי</h2>
            <p className="text-xl text-gray-600">כל מה שצריך לדעת על כיסוי ביטוחי לנזקי מים</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* סוגי כיסוי */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">סוגי כיסוי ביטוחי</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "ביטוח דירה בסיסי",
                    description: "כיסוי לנזקי צנרת ונזילות בדירה המבוטחת",
                    icon: "🏠"
                  },
                  {
                    title: "הרחבת נזקי מים",
                    description: "כיסוי מורחב הכולל איתור ותיקון נזילות",
                    icon: "📋"
                  },
                  {
                    title: "ביטוח צד ג'",
                    description: "כיסוי לנזקים שנגרמו לשכנים כתוצאה מנזילה",
                    icon: "👥"
                  },
                  {
                    title: "ביטוח תכולה",
                    description: "כיסוי לנזק שנגרם לרכוש כתוצאה מנזילות",
                    icon: "📦"
                  }
                ].map((coverage, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-2xl">{coverage.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900">{coverage.title}</h4>
                      <p className="text-gray-600">{coverage.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* תהליך התביעה */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">תהליך הגשת תביעה</h3>
              <ul className="space-y-4">
                {[
                  {
                    title: "דיווח מיידי",
                    description: "יש לדווח לחברת הביטוח מיד עם גילוי הנזק",
                    icon: "📞"
                  },
                  {
                    title: "תיעוד הנזק",
                    description: "צלמו את הנזק ושמרו קבלות על הוצאות",
                    icon: "📸"
                  },
                  {
                    title: "הערכת שמאי",
                    description: "שמאי מטעם חברת הביטוח יעריך את הנזק",
                    icon: "📊"
                  },
                  {
                    title: "תיקון הנזק",
                    description: "תיקון על ידי שרברב מטעם חברת הביטוח",
                    icon: "🔧"
                  }
                ].map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-2xl">{step.icon}</span>
                    <div>
                      <h4 className="font-bold text-gray-900">{step.title}</h4>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* טיפים חשובים */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-blue-50 rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים חשובים</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  tip: "קראו את הפוליסה",
                  description: "ודאו שאתם מבינים בדיוק מה מכוסה ומה לא"
                },
                {
                  tip: "שמרו תיעוד",
                  description: "תעדו כל שיחה עם חברת הביטוח ושמרו מסמכים"
                },
                {
                  tip: "בחרו השתתפות עצמית",
                  description: "בחרו סכום השתתפות עצמית המתאים לצרכיכם"
                },
                {
                  tip: "עדכנו את הפוליסה",
                  description: "עדכנו את הפוליסה בהתאם לשינויים בנכס"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="font-bold text-gray-900">{item.tip}</h4>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </PlumberLayout>
  );
}
