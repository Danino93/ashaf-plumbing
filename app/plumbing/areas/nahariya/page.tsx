"use client";
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function NahariyaPlumberPage() {
  const serviceInfo: ServiceInfo = {
    id: "plumber-nahariya",
    name: "שירותי אינסטלציה בנהריה",
    description: "שירותי אינסטלציה מקצועיים בנהריה והסביבה. זמינות 24/7, מענה מהיר ומחירים הוגנים.",
    priceRange: "₪₪",
    images: [{ url: "/images/plumber-nahariya.jpg", width: 1000, height: 600, alt: "אינסטלטור בנהריה" }],
    features: [
      "מומחיות מקצועית",
      "שירות מהיר ואמין",
      "ציוד מתקדם",
      "אחריות מלאה"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "שירות מקצועי"
    ]
  };

  const cityInfo: CityInfo = {
    id: "nahariya",
    name: "נהריה",
    nameInEnglish: "Nahariya",
    region: "צפון",
    description: "נהריה היא עיר בצפון ישראל, השוכנת לחוף הים התיכון. העיר מציעה איכות חיים גבוהה ושירותים מקצועיים לתושביה.",
    coordinates: {
      latitude: 33.0089,
      longitude: 35.0981
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בנהריה | 15+ שנות ניסיון | שירות 24/7",
    description: "מים לא מגיעים? נזילה בנהריה? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      "אינסטלטור בנהריה",
      "שירותי אינסטלציה בנהריה",
      "פתיחת סתימות בנהריה",
      "תיקון נזילות בנהריה",
      "החלפת צנרת בנהריה"
    ],
    openGraph: {
      title: "אינסטלטור בנהריה | 15+ שנות ניסיון | שירות 24/7",
      description: "מים לא מגיעים? נזילה בנהריה? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      image: "/images/plumber-nahariya.jpg",
      url: "https://ashaf-d.com/plumbing/areas/nahariya"
    },
    canonicalUrl: "https://ashaf-d.com/plumbing/areas/nahariya",
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בנהריה",
    subtitle: "שירות 24/7 | הגעה תוך 30 דקות",
    description: "שירות אינסטלציה מקצועי בכל שכונות נהריה: מרכז העיר, גבעת זיו, נאות רבין ושכונת הבנים. הלחות הגבוהה מהים גורמת לנזילות ולשחיקת צנרת מהירה — אינסטלטור מנוסה עם ציוד מתאים, הגעה תוך 30 דקות.",
    mainImage: {
      src: "/images/plumber-nahariya-hero.jpg",
      alt: "אינסטלטור מקצועי בנהריה בעבודה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור בנהריה", href: "/plumbing/areas/nahariya" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "המומחים שלנו בנהריה",
    subtitle: "צוות מקצועי ומיומן",
    description: "הצוות שלנו בנהריה מורכב מאינסטלטורים מוסמכים עם ניסיון של שנים בענף. אנחנו מתמחים בכל סוגי עבודות האינסטלציה, מפתיחת סתימות ועד החלפת צנרת מלאה.",
    image: {
      src: "/images/plumber-nahariya-team.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בנהריה"
    },
    features: [
      "מקצועיות",
      "זמינות",
      "שירות מהיר",
      "אחריות מלאה"
    ],
    benefits: [
      "זמינות 24/7",
      "הגעה תוך 30 דקות",
      "מחירים הוגנים",
      "שירות מקצועי"
    ]
  };

  // Navigation Data
  const navigationData = [
    
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "pricing",
      label: "מחירון",
      href: "#pricing"
    },
    {
      id: "service-areas-nahariya",
      label: "אזורי שירות בנהריה",
      href: "#service-areas-nahariya"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    },
    {
      id: "seasonal-guide",
      label: "מדריך עונתי",
      href: "#seasonal-guide"
    },
    {
      id: "tech-innovation",
      label: "חדשנות טכנולוגית",
      href: "#tech-innovation"
    },
    {
      id: "safety-guide",
      label: "מדריך בטיחות",
      href: "#safety-guide"
    },
    {
      id: "green-solutions",
      label: "פתרונות ירוקים",
      href: "#green-solutions"
    },
    {
      id: "business-services",
      label: "שירותים לעסקים",
      href: "#business-services"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "שירותי אינסטלציה מקצועיים בנהריה",
    subtitle: "מענה מהיר ומקצועי 24/7",
    description: "אנחנו מספקים שירותי אינסטלציה מקיפים בנהריה והסביבה. הצוות שלנו מוסמך ומנוסה, עם דגש על שירות מקצועי, אמין ומהיר. אנחנו מתחייבים להגיע תוך 30 דקות בלבד!"
  };

  const reviews = [
      {
        "name": "דנה ר.",
        "location": "מרכז נהריה",
        "rating": 5,
        "text": "קראתי להם לנזילה נסתרת בקיר – מצאו אותה עם מצלמה ותיקנו בלי לשבור יותר מידי. פנטסטי!"
      },
      {
        "name": "עמית ש.",
        "location": "שכונת גאולה, נהריה",
        "rating": 5,
        "text": "החלפת ברז ראשי בשעת חירום. הגיעו מהר, עבדו מסודר ומחיר הוגן. ממליץ לכולם."
      },
      {
        "name": "מירב כ.",
        "location": "הצוק, נהריה",
        "rating": 5,
        "text": "שירות נהדר! פתרו סתימה כרונית בשירותים שהטרידה אותנו חודשים. מקצועיים ואדיבים."
      }
    ];

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
      reviews={reviews}
    >
      {/* תקשן 1: אודות השירות בנהריה */}
      <section id="about" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אינסטלטור מקצועי בנהריה - למה לבחור בנו?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 leading-relaxed mb-4">
                אנחנו מספקים שירותי אינסטלציה מקצועיים בנהריה והסביבה כבר למעלה מ-15 שנה. הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, המתמחים בכל סוגי עבודות האינסטלציה.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="text-green-500">✓</span>
                  <span>זמינות 24/7 כולל שבתות וחגים</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-500">✓</span>
                  <span>הגעה תוך 30 דקות לכל מקום בנהריה</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-500">✓</span>
                  <span>ציוד מתקדם ומקצועי</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-500">✓</span>
                  <span>אחריות מלאה על כל עבודה</span>
                </li>
              </ul>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="/images/plumber-work-nahariya.jpg"
                alt="אינסטלטור בעבודה בנהריה"
                width={500}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 2: שירותים מיוחדים לתושבי נהריה */}
      <section id="special-services" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">שירותי אינסטלציה מיוחדים לתושבי נהריה</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "טיפול בנזקי מים",
                description: "איתור ותיקון נזילות נסתרות בקירות ובצנרת",
                icon: "💧"
              },
              {
                title: "שירותי ביוב",
                description: "פתיחת סתימות ביוב וטיפול במערכות ניקוז",
                icon: "🔧"
              },
              {
                title: "התקנת מערכות",
                description: "התקנת דודי שמש, משאבות מים ומערכות סינון",
                icon: "🛠️"
              },
              {
                title: "שיפוץ אסלות",
                description: "החלפת אסלות, כיורים וברזים",
                icon: "🚿"
              },
              {
                title: "טיפול בצנרת",
                description: "החלפה ותיקון של צנרת ישנה",
                icon: "🔨"
              },
              {
                title: "שירות חירום",
                description: "טיפול מיידי בבעיות אינסטלציה דחופות",
                icon: "🚨"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 3: אזורי שירות בנהריה */}
      <section id="service-areas-nahariya" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">אזורי שירות בנהריה והסביבה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 mb-6">
                אנחנו מספקים שירותי אינסטלציה בכל רחבי נהריה והסביבה, כולל:
              </p>
              <div className="grid grid-cols-2 gap-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>נהריה עילית</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>גבעת אוסישקין</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>קריית צאנז</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>עין שרה</span>
                  </li>
                </ul>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>רסקו</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>שכונת עמידר</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>מרכז העיר</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-500">•</span>
                    <span>אזור התעשייה</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="/images/nahariya-map.jpg"
                alt="מפת אזורי שירות בנהריה"
                width={500}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 4: יתרונות השירות */}
      <section id="benefits" className="py-12">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-8">למה לבחור באשף האינסטלציה בנהריה?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "מחירים הוגנים",
                description: "תעריפים שקופים וללא הפתעות",
                icon: "💰"
              },
              {
                title: "שירות מהיר",
                description: "הגעה תוך 30 דקות לכל מקום בנהריה",
                icon: "⚡"
              },
              {
                title: "מקצועיות",
                description: "צוות מוסמך עם ניסיון רב",
                icon: "🏆"
              },
              {
                title: "אחריות",
                description: "אחריות מלאה על כל עבודה",
                icon: "✅"
              },
              {
                title: "זמינות",
                description: "שירות 24/7 כולל שבתות וחגים",
                icon: "🕒"
              },
              {
                title: "ציוד מתקדם",
                description: "שימוש בטכנולוגיה חדישה",
                icon: "🔧"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-blue-100">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 5: שאלות נפוצות */}
      <MidPageCTA
        title='צריכים אינסטלטור בנהריה?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">שאלות נפוצות - אינסטלטור בנהריה</h2>
          <div className="space-y-6">
            {[
              {
                question: "כמה זמן לוקח לאינסטלטור להגיע לנהריה?",
                answer: "אנחנו מתחייבים להגעה תוך 30 דקות לכל מקום בנהריה והסביבה."
              },
              {
                question: "האם אתם עובדים בשבת?",
                answer: "כן, אנחנו מספקים שירות 24/7 כולל שבתות וחגים למקרי חירום."
              },
              {
                question: "האם אתם נותנים אחריות על העבודה?",
                answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה שאנחנו מבצעים."
              },
              {
                question: "מה המחיר לקריאת שירות?",
                answer: "מחיר קריאת השירות משתנה בהתאם לסוג העבודה. אנחנו מציעים הצעת מחיר מדויקת לפני תחילת העבודה."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="border-b border-gray-200 pb-6 last:border-0"
              >
                <h3 className="text-xl font-bold mb-3">{item.question}</h3>
                <p className="text-gray-600">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 6: המלצות לקוחות */}
      <section id="testimonials" className="py-12">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מה הלקוחות שלנו אומרים?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "יוסי כהן",
                location: "נהריה עילית",
                rating: 5,
                text: "הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. מומלץ בחום!"
              },
              {
                name: "מירי לוי",
                location: "קריית צאנז",
                rating: 5,
                text: "שירות אדיב ומקצועי, מחירים הוגנים ועבודה נקייה. אשמח להמליץ לחברים."
              },
              {
                name: "דוד שמעוני",
                location: "מרכז העיר",
                rating: 5,
                text: "טיפלו בנזילה מורכבת בצורה מקצועית. צוות אמין ומקצועי מאוד."
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">{review.text}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold">{review.name}</span>
                  <span className="text-sm text-gray-500">{review.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 7: טיפים מקצועיים */}
      <section id="tips" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">טיפים מקצועיים לתחזוקת מערכת האינסטלציה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                {
                  title: "מניעת סתימות",
                  text: "הימנעו מהשלכת שאריות מזון, שמן ונייר לאסלה ולכיור."
                },
                {
                  title: "חיסכון במים",
                  text: "בדקו באופן קבוע נזילות בברזים ובאסלות."
                },
                {
                  title: "תחזוקה שוטפת",
                  text: "מומלץ לבצע בדיקה שנתית למערכת האינסטלציה."
                },
                {
                  title: "טיפול בדוד השמש",
                  text: "נקו את דוד השמש לפחות פעם בשנה."
                }
              ].map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h3 className="text-xl font-bold mb-2">{tip.title}</h3>
                  <p className="text-gray-600">{tip.text}</p>
                </motion.div>
              ))}
            </div>
            <div className="relative rounded-xl overflow-hidden">
              <Image
                src="/images/plumbing-tips.jpg"
                alt="טיפים לתחזוקת מערכת האינסטלציה"
                width={500}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 8: צור קשר */}
      <section id="contact" className="py-12">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-8">צור קשר - אינסטלטור בנהריה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-xl mb-6">
                צריכים אינסטלטור מקצועי בנהריה? אנחנו כאן בשבילכם 24/7!
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+972524516082" className="text-xl hover:underline">052-4516082</a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>שירות בכל רחבי נהריה והסביבה</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>זמינות 24/7 כולל שבתות וחגים</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4">השאירו פרטים ונחזור אליכם</h3>
              <form onSubmit={handleInlineLeadSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="שם מלא"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <input
                  type="tel"
                  placeholder="טלפון"
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <textarea
                  placeholder="תיאור הבעיה"
                  rows={4}
                  className="w-full px-4 py-2 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  שליחה
                </button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 9: מדריך עונתי */}
      <section id="seasonal-guide" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך עונתי - תחזוקת אינסטלציה בנהריה</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                season: "קיץ",
                icon: "☀️",
                color: "from-yellow-500 to-orange-500",
                tips: [
                  "בדיקת דוד שמש ומערכת חימום",
                  "ניקוי מסנני מים",
                  "טיפול במזגנים ומערכות ניקוז",
                  "בדיקת לחץ מים"
                ]
              },
              {
                season: "סתיו",
                icon: "🍂",
                color: "from-orange-500 to-red-500",
                tips: [
                  "הכנת מרזבים לחורף",
                  "בדיקת איטום גגות",
                  "ניקוי תעלות ניקוז",
                  "טיפול במשאבות ניקוז"
                ]
              },
              {
                season: "חורף",
                icon: "🌧️",
                color: "from-blue-500 to-indigo-500",
                tips: [
                  "בידוד צנרת מפני קור",
                  "טיפול במערכת החימום",
                  "בדיקת דליפות גשם",
                  "תחזוקת מערכת הביוב"
                ]
              },
              {
                season: "אביב",
                icon: "🌸",
                color: "from-pink-500 to-purple-500",
                tips: [
                  "ניקוי יסודי של מערכות",
                  "בדיקת נזקי חורף",
                  "טיפול במערכת ההשקיה",
                  "תחזוקת ברזים וצנרת"
                ]
              }
            ].map((season, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{season.icon}</span>
                  <h3 className="text-2xl font-bold">{season.season}</h3>
                </div>
                <div className={`h-1 w-20 bg-gradient-to-r ${season.color} rounded-full mb-4`} />
                <ul className="space-y-3">
                  {season.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <span className="text-gray-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 10: חדשנות טכנולוגית */}
      <section id="tech-innovation" className="py-12">
        <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-8">טכנולוגיה מתקדמת בשירות הלקוח</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">הציוד המתקדם שלנו</h3>
              <div className="space-y-6">
                {[
                  {
                    title: "מצלמת אינספקציה HD",
                    description: "איתור מדויק של סתימות ונזילות בצנרת ללא הרס",
                    icon: "📹"
                  },
                  {
                    title: "מכשור תרמי מתקדם",
                    description: "זיהוי נזילות נסתרות בקירות ובתקרות",
                    icon: "🔍"
                  },
                  {
                    title: "מערכת ניקוי בלחץ גבוה",
                    description: "פתיחת סתימות קשות ללא שימוש בכימיקלים",
                    icon: "💨"
                  },
                  {
                    title: "מערכת איתור דיגיטלית",
                    description: "מיפוי מדויק של מערכת האינסטלציה",
                    icon: "📱"
                  }
                ].map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 1, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-4 bg-white/10 rounded-xl p-4"
                  >
                    <div className="text-4xl">{tech.icon}</div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{tech.title}</h4>
                      <p className="text-blue-100">{tech.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4">יתרונות הטכנולוגיה המתקדמת</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="text-green-400">✓</span>
                    <span>איתור מדויק של בעיות ללא הרס מיותר</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-400">✓</span>
                    <span>חיסכון בזמן ובעלויות</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-400">✓</span>
                    <span>פתרונות ידידותיים לסביבה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-400">✓</span>
                    <span>תיעוד מלא של הטיפול</span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden h-64">
                <Image
                  src="/images/plumbing-tech.jpg"
                  alt="ציוד טכנולוגי מתקדם לאינסטלציה"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white text-lg font-bold">הציוד המתקדם ביותר בענף האינסטלציה</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 11: מדריך בטיחות */}
      <section id="safety-guide" className="py-12">
        <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">מדריך בטיחות - שמירה על מערכת האינסטלציה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-red-600">סימני אזהרה למערכת האינסטלציה</h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "רעשים חריגים",
                      description: "צלילי נקישות או שריקות מהצנרת",
                      icon: "🔊"
                    },
                    {
                      title: "שינויי לחץ",
                      description: "ירידה או עלייה פתאומית בלחץ המים",
                      icon: "📊"
                    },
                    {
                      title: "ריחות רעים",
                      description: "ריחות ביוב או עובש מהכיורים",
                      icon: "👃"
                    },
                    {
                      title: "כתמי רטיבות",
                      description: "סימני רטיבות על קירות או תקרות",
                      icon: "💧"
                    }
                  ].map((warning, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 1, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-3 bg-red-50 p-4 rounded-lg"
                    >
                      <span className="text-2xl">{warning.icon}</span>
                      <div>
                        <h4 className="font-bold text-red-700">{warning.title}</h4>
                        <p className="text-gray-600">{warning.description}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="text-2xl font-bold mb-4 text-green-600">המלצות בטיחות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "בדיקות תקופתיות",
                      tips: [
                        "בדיקת לחץ מים חודשית",
                        "בדיקת נזילות כל רבעון",
                        "ניקוי מסננים בברזים"
                      ]
                    },
                    {
                      title: "תחזוקה מונעת",
                      tips: [
                        "ניקוי קבוע של סיפונים",
                        "בדיקת אטימות חיבורים",
                        "טיפול בדוד המים"
                      ]
                    },
                    {
                      title: "מצבי חירום",
                      tips: [
                        "מיקום ברז המים הראשי",
                        "מספרי חירום זמינים",
                        "ערכת כלים בסיסית"
                      ]
                    }
                  ].map((category, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-green-50 p-4 rounded-lg"
                    >
                      <h4 className="font-bold text-green-700 mb-2">{category.title}</h4>
                      <ul className="space-y-2">
                        {category.tips.map((tip, tipIndex) => (
                          <li key={tipIndex} className="flex items-center gap-2">
                            <span className="text-green-500">✓</span>
                            <span className="text-gray-600">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 12: אזור ירוק */}
      <section id="green-solutions" className="py-12">
        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-8">פתרונות ירוקים לאינסטלציה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  {
                    title: "חיסכון במים",
                    icon: "💧",
                    solutions: [
                      "ברזים חסכוניים",
                      "מערכות השקיה חכמות",
                      "מיכלי הדחה דו-כמותיים",
                      "מערכות סינון מים"
                    ]
                  },
                  {
                    title: "אנרגיה מתחדשת",
                    icon: "☀️",
                    solutions: [
                      "דודי שמש מתקדמים",
                      "משאבות חום",
                      "מערכות חימום יעילות",
                      "בידוד צנרת מתקדם"
                    ]
                  },
                  {
                    title: "מיחזור מים",
                    icon: "♻️",
                    solutions: [
                      "מערכות מים אפורים",
                      "איסוף מי גשמים",
                      "טיהור מים ביתי",
                      "שימוש חוזר במים"
                    ]
                  },
                  {
                    title: "חומרים ידידותיים",
                    icon: "🌱",
                    solutions: [
                      "צנרת אקולוגית",
                      "חומרי איטום טבעיים",
                      "מסנני מים טבעיים",
                      "חומרי ניקוי אורגניים"
                    ]
                  }
                ].map((category, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 1, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{category.icon}</span>
                      <h3 className="text-xl font-bold">{category.title}</h3>
                    </div>
                    <ul className="space-y-2">
                      {category.solutions.map((solution, sIndex) => (
                        <li key={sIndex} className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span className="text-gray-600">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-green-600 rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">היתרונות הירוקים</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="text-green-300">✓</span>
                    <span>חיסכון משמעותי בהוצאות המים</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-300">✓</span>
                    <span>הפחתת טביעת הרגל האקולוגית</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-300">✓</span>
                    <span>שמירה על איכות הסביבה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-300">✓</span>
                    <span>עמידה בתקנים ירוקים</span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden h-64">
                <Image
                  src="/images/eco-plumbing.jpg"
                  alt="פתרונות אינסטלציה ירוקים"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white text-lg font-bold">פתרונות אקולוגיים מתקדמים</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 13: שירותים לעסקים */}
      <section id="business-services" className="py-12">
        <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-3xl md:text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white mb-8">שירותי אינסטלציה לעסקים בנהריה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">פתרונות מותאמים לעסקים</h3>
              <div className="space-y-6">
                {[
                  {
                    title: "מסעדות ובתי קפה",
                    services: [
                      "מערכות ניקוז תעשייתיות",
                      "מלכודות שומן מתקדמות",
                      "מערכות מים חמים",
                      "תחזוקה שוטפת"
                    ],
                    icon: "🍽️"
                  },
                  {
                    title: "מבני משרדים",
                    services: [
                      "מערכות אינסטלציה מרכזיות",
                      "פתרונות חיסכון במים",
                      "מערכות כיבוי אש",
                      "תחזוקה מונעת"
                    ],
                    icon: "🏢"
                  },
                  {
                    title: "מפעלים ותעשייה",
                    services: [
                      "מערכות צנרת תעשייתית",
                      "טיפול בשפכים",
                      "מערכות לחץ גבוה",
                      "פתרונות מותאמים אישית"
                    ],
                    icon: "🏭"
                  }
                ].map((business, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 1, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white/10 rounded-xl p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{business.icon}</span>
                      <h4 className="text-xl font-bold">{business.title}</h4>
                    </div>
                    <ul className="space-y-2">
                      {business.services.map((service, sIndex) => (
                        <li key={sIndex} className="flex items-center gap-2">
                          <span className="text-green-400">✓</span>
                          <span className="text-blue-100">{service}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4">היתרונות שלנו לעסקים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <div>
                      <h4 className="font-bold mb-1">זמינות 24/7</h4>
                      <p className="text-blue-100">מענה מיידי לכל תקלה, בכל שעה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <div>
                      <h4 className="font-bold mb-1">צוות מקצועי</h4>
                      <p className="text-blue-100">אנשי מקצוע מנוסים בעבודה עם עסקים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <div>
                      <h4 className="font-bold mb-1">פתרונות מותאמים</h4>
                      <p className="text-blue-100">התאמה מדויקת לצרכי העסק שלך</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400 mt-1">✓</span>
                    <div>
                      <h4 className="font-bold mb-1">תחזוקה מונעת</h4>
                      <p className="text-blue-100">מניעת תקלות לפני שהן מתרחשות</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4">חבילות שירות לעסקים</h3>
                <div className="space-y-4">
                  {[
                    {
                      name: "בסיסית",
                      features: ["בדיקה חודשית", "תיקונים דחופים", "שירות לקוחות"]
                    },
                    {
                      name: "מתקדמת",
                      features: ["בדיקה שבועית", "תחזוקה מונעת", "מוקד 24/7", "דוחות חודשיים"]
                    },
                    {
                      name: "פרימיום",
                      features: ["בדיקה יומית", "תחזוקה מלאה", "זמינות מיידית", "ייעוץ מקצועי", "אחריות מורחבת"]
                    }
                  ].map((pkg, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 1, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-white/5 p-4 rounded-lg"
                    >
                      <h4 className="font-bold mb-2">{pkg.name}</h4>
                      <ul className="space-y-1">
                        {pkg.features.map((feature, fIndex) => (
                          <li key={fIndex} className="text-sm text-blue-100">• {feature}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לנהריה</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/akko" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בעכו</span>
            </Link>
            <Link href="/plumbing/areas/shlomi" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בשלומי</span>
            </Link>
            <Link href="/plumbing/areas/maalot" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור במעלות תרשיחא</span>
            </Link>
          </div>
        </div>
      </section>

      {/* מדריכים שיעניינו אתכם */}
      <section className="py-16 bg-white" id="related-articles">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">מדריכים שיעניינו אתכם</h2>
            <p className="text-xl text-gray-600">טיפים ומידע מקצועי בנושאי אינסטלציה ושיפוצים</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link href="/blog/plumbing/hidden-toilet-leaks" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">הנזילה השקטה: פתרונות לאיתור נזילות בניאגרה סמויה ומרחפת</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
            <Link href="/blog/plumbing/low-water-pressure" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">זרם חלש בברז או במקלחת? למה יש בעיות בלחץ המים בבית ואיך לפתור</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
