"use client";

import React from 'react';
import Link from 'next/link';
import PlumberLayout from '@/app/components/plumberlayout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaExclamationTriangle, FaPhoneVolume, FaWater, FaTools, FaShieldAlt, FaFileContract } from 'react-icons/fa';
import { WiDaySunny, WiNightClear, WiRain, WiStrongWind } from 'react-icons/wi';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function AkkoPlumberPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: 'plumbing',
    name: 'שירותי אינסטלציה',
    description: 'שירותי אינסטלציה מקצועיים בעכו והסביבה. מתמחים בפתיחת סתימות, תיקון נזילות, החלפת צנרת ושירותי ביוב 24/7.',
    shortDescription: 'שירותי אינסטלציה מקצועיים בעכו והסביבה',
    features: [
      'פתיחת סתימות מקצועית',
      'תיקון נזילות מים',
      'החלפת צנרת',
      'שירותי ביוב וניקוז'
    ],
    benefits: [
      'זמינות 24/7',
      'הגעה תוך 30 דקות',
      'מחירים הוגנים',
      'אחריות על כל עבודה'
    ],
    images: [
      {
        url: '/images/plumber-akko-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'אינסטלטור מקצועי בעכו'
      }
    ],
    priceRange: '₪₪'
  };

  // City Info
  const cityInfo: CityInfo = {
    id: 'akko',
    name: 'עכו',
    nameInEnglish: 'Akko',
    region: 'צפון',
    description: 'עכו היא עיר נמל עתיקה בצפון ישראל, המשלבת היסטוריה עשירה עם התפתחות מודרנית.',
    coordinates: {
      latitude: 32.9281,
      longitude: 35.0820
    }
  };

  // SEO Data
  const seoData = {
    title: "אינסטלטור בעכו | פתיחת סתימות ותיקון נזילות | 24/7",
    description: "סתימה דחופה? נזילה בעכו? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
    keywords: [
      'אינסטלטור בעכו',
      'שירותי אינסטלציה בעכו',
      'פתיחת סתימות בעכו',
      'תיקון נזילות בעכו',
      'החלפת צנרת בעכו',
      'ביובית בעכו',
      'שירותי ביוב בעכו',
      'אינסטלטור מקצועי בעכו',
      'תיקון אינסטלציה בעכו',
      'שירות אינסטלציה 24/7 בעכו'
    ],
    openGraph: {
      title: "אינסטלטור בעכו | פתיחת סתימות ותיקון נזילות | 24/7",
      description: "סתימה דחופה? נזילה בעכו? אינסטלטור מקצועי עם 15+ שנות ניסיון. ✓ הגעה תוך 30 דקות ✓ מחיר מוסכם לפני העבודה ✓ שירות 24/7 כולל שבת. 052-4516082",
      images: [
        {
          url: 'https://ashaf-d.com/images/plumber-akko-hero.jpg',
          width: 1200,
          height: 630,
          alt: 'אינסטלטור מקצועי בעכו'
        }
      ],
      url: 'https://ashaf-d.com/plumbing/areas/akko',
      type: 'website',
      locale: 'he_IL',
      site_name: 'אשף האינסטלציה'
    },
    canonicalUrl: 'https://ashaf-d.com/plumbing/areas/akko',
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  // Hero Section Data
  const heroData = {
    title: "אינסטלטור מקצועי בעכו",
    subtitle: "שירות 24/7 עם הגעה תוך 30 דקות",
    description: "אינסטלטור מקצועי בעכו — מהעיר העתיקה ועד שכונת וולפסון, אפק ושכונת הגנים. מומחים בצנרת ישנה, מבנים היסטוריים ובנייה עם לחות גבוהה מהים. הגעה מהירה, מחיר שקוף.",
    mainImage: {
      src: "/images/plumber-akko-hero.jpg",
      alt: "אינסטלטור מקצועי בעכו בפעולה"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "אזורי שירות", href: "/plumbing/areas" },
      { label: "אינסטלטור בעכו", href: "/plumbing/areas/akko" }
    ]
  };

  // Expert Section Data
  const expertData = {
    title: "השירותים שלנו בעכו",
    subtitle: "פתרונות אינסטלציה מקצועיים",
    description: "אנו מציעים מגוון רחב של שירותי אינסטלציה בעכו והסביבה, עם דגש על מקצועיות, אמינות ושירות מהיר.",
    image: {
      src: "/images/plumber-akko-expert.jpg",
      alt: "צוות האינסטלטורים המקצועי שלנו בעכו"
    },
    features: [
      'פתיחת סתימות מקצועית',
      'תיקון נזילות מים',
      'החלפת צנרת',
      'שירותי ביוב וניקוז'
    ],
    benefits: [
      'זמינות 24/7',
      'הגעה תוך 30 דקות',
      'מחירים הוגנים',
      'אחריות על כל עבודה'
    ]
  };

  // Navigation Data
  const navigationData = [
    {
      id: "about",
      label: "אודות",
      href: "#about"
    },
    {
      id: "advantages",
      label: "יתרונות",
      href: "#advantages"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "reviews",
      label: "המלצות",
      href: "#reviews"
    },
    {
      id: "tips",
      label: "טיפים מקצועיים",
      href: "#tips"
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency"
    },
    {
      id: "seasonal",
      label: "מדריך עונתי",
      href: "#seasonal"
    },
    {
      id: "standards",
      label: "תקנים ותקנות",
      href: "#standards"
    },
    {
      id: "pricing",
      label: "מחירים",
      href: "#pricing"
    },
    {
      id: "contact",
      label: "צור קשר",
      href: "#contact"
    }
  ];

  // Main Title Data
  const mainTitleData = {
    title: "אינסטלטור מקצועי בעכו והסביבה",
    subtitle: "שירות מהיר ואמין 24/7",
    description: "אנחנו באשף האינסטלציה מספקים שירותי אינסטלציה מקצועיים בעכו והסביבה. עם ניסיון של שנים בענף, אנו מתמחים במגוון רחב של שירותים, כולל פתיחת סתימות, תיקון נזילות, החלפת צנרת ועוד."
  };

  const reviews = [
      {
        "name": "אחמד ח.",
        "location": "אכו העתיקה, עכו",
        "rating": 5,
        "text": "הגיעו מהר לתיקון קו מים שפרץ. מקצוענים אמיתיים, עבדו עם ציוד מודרני ונתנו אחריות."
      },
      {
        "name": "שרה ל.",
        "location": "וולפסון, עכו",
        "rating": 5,
        "text": "פתיחת סתימת ביוב בלילה – הגיעו תוך חצי שעה ופתרו הכל. תודה על השירות המהיר!"
      },
      {
        "name": "יוסף מ.",
        "location": "שכונת רמות, עכו",
        "rating": 5,
        "text": "תיקון צנרת ישנה בבית. עבדו בצורה מסודרת, הסבירו הכל ולא הפריזו במחיר. אלופים!"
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
      {/* תקשן 1: אודות השירות בעכו */}
      <section id="about" className="py-12 md:py-16">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center">אינסטלטור מקצועי בעכו - למה לבחור בנו?</h2>
            <div className="prose prose-lg max-w-none text-gray-600 space-y-6 text-right">
              <p>
                אנו באשף האינסטלציה מספקים שירותי אינסטלציה מקצועיים בעכו והסביבה כבר למעלה מעשור. הצוות שלנו מורכב מאינסטלטורים מוסמכים ומנוסים, המכירים את כל רזי המקצוע ומצוידים בכלים המתקדמים ביותר בשוק.
              </p>
              <p>
                אנו מתמחים במגוון רחב של שירותי אינסטלציה, כולל פתיחת סתימות, תיקון נזילות, החלפת צנרת, התקנת מערכות אינסטלציה חדשות ועוד. השירות שלנו זמין 24/7, כולל בשבתות וחגים, כי אנחנו מבינים שבעיות אינסטלציה לא מחכות לשעות הנוחות.
              </p>
              <p>
                הניסיון הרב שלנו בעכו העתיקה והחדשה מאפשר לנו להכיר את המאפיינים הייחודיים של מערכות האינסטלציה באזור, ולספק פתרונות מותאמים במיוחד לאתגרים המקומיים.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* סקשן 2: יתרונות השירות */}
      <section id="advantages" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">למה לקוחות בוחרים בנו?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "הגעה מהירה",
                description: "מגיעים תוך 30 דקות לכל נקודה בעכו"
              },
              {
                icon: "💰",
                title: "מחירים הוגנים",
                description: "תעריפים שקופים ללא הפתעות"
              },
              {
                icon: "🛠️",
                title: "מקצועיות",
                description: "צוות מוסמך עם ניסיון רב"
              },
              {
                icon: "⏰",
                title: "זמינות 24/7",
                description: "שירות מלא בכל שעות היממה"
              },
              {
                icon: "✅",
                title: "אחריות מלאה",
                description: "על כל העבודות שלנו"
              },
              {
                icon: "🏆",
                title: "שביעות רצון",
                description: "מאות לקוחות מרוצים בעכו"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 3: שירותים מובילים */}
      <section id="services" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">השירותים המובילים שלנו בעכו</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "פתיחת סתימות",
                description: "שירות מקצועי לפתיחת סתימות בכיורים, אסלות וביוב. אנו משתמשים בציוד מתקדם כולל מצלמת ביוב.",
                image: "/images/services/drain-cleaning.jpg"
              },
              {
                title: "איתור ותיקון נזילות",
                description: "איתור מדויק של נזילות בצנרת ותיקון מקצועי. שימוש במכשור מתקדם לאיתור נזילות סמויות.",
                image: "/images/services/leak-detection.jpg"
              },
              {
                title: "החלפת צנרת",
                description: "החלפת צנרת ישנה בחדשה, כולל צנרת מים, ביוב וניקוז. שימוש בחומרים איכותיים בלבד.",
                image: "/images/services/pipe-replacement.jpg"
              },
              {
                title: "שירותי ביוב",
                description: "טיפול מקיף בבעיות ביוב, כולל פתיחת סתימות, שטיפת קווים ותיקון שברים.",
                image: "/images/services/sewage-services.jpg"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 4: אזורי שירות */}
      <section id="areas" className="py-12">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 md:p-8 text-white">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-8">אזורי שירות בעכו והסביבה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">שכונות בעכו</h3>
              <ul className="space-y-2">
                <li>• עכו העתיקה</li>
                <li>• רובע הפרחים</li>
                <li>• שכונת וולפסון</li>
                <li>• רובע האמנים</li>
                <li>• שכונת בן גוריון</li>
                <li>• עכו החדשה</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">יישובים בסביבה</h3>
              <ul className="space-y-2">
                <li>• כפר מסריק</li>
                <li>• טמרה</li>
                <li>• ג'דיידה-מכר</li>
                <li>• כפר יאסיף</li>
                <li>• מזרעה</li>
                <li>• שבי ציון</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 5: שאלות נפוצות */}
      <MidPageCTA
        title='צריכים אינסטלטור בעכו?'
        subtitle='מגיעים תוך 30 דקות · שירות 24/7 · מחיר סופי לפני תחילת עבודה'
        variant='dark'
      />
      <section id="faq" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">שאלות נפוצות</h2>
          <div className="space-y-6">
            {[
              {
                question: "כמה זמן לוקח להגיע לעכו?",
                answer: "אנחנו מתחייבים להגיע תוך 30 דקות לכל נקודה בעכו והסביבה. במקרים דחופים, נעשה כל מאמץ להגיע אף מהר יותר."
              },
              {
                question: "האם אתם נותנים שירות גם בעכו העתיקה?",
                answer: "כן, אנחנו מכירים היטב את המבנה הייחודי של עכו העתיקה ומספקים שירות מלא בכל רחובותיה, תוך התחשבות במאפיינים המיוחדים של המבנים העתיקים."
              },
              {
                question: "מה המחיר לפתיחת סתימה?",
                answer: "המחיר משתנה בהתאם לסוג הסתימה ומורכבות העבודה. אנחנו תמיד נותנים הצעת מחיר מראש ועובדים בשקיפות מלאה."
              },
              {
                question: "האם אתם עובדים בשבת?",
                answer: "כן, אנחנו מספקים שירות 24/7, כולל שבתות וחגים, למקרי חירום."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6"
              >
                <h3 className="text-xl font-bold mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 6: המלצות לקוחות */}
      <section id="reviews" className="py-12">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">מה הלקוחות שלנו אומרים</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "יוסי כהן",
                location: "עכו העתיקה",
                rating: 5,
                text: "הגיעו תוך 20 דקות, פתרו את הבעיה במהירות ובמקצועיות. מחיר הוגן ושירות מעולה!"
              },
              {
                name: "מירי לוי",
                location: "רובע הפרחים",
                rating: 5,
                text: "אינסטלטור מקצועי ואמין. טיפל בנזילה מורכבת בצורה יסודית. ממליצה בחום!"
              },
              {
                name: "אחמד עבאס",
                location: "עכו החדשה",
                rating: 5,
                text: "שירות מצוין, הגיעו מהר מאוד ופתרו את הבעיה. מחיר הוגן ויחס אישי."
              }
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 text-xl">
                    {"★".repeat(review.rating)}
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{review.text}</p>
                <div className="text-sm">
                  <p className="font-bold">{review.name}</p>
                  <p className="text-gray-500">{review.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 7: מידע מקצועי */}
      <section id="tips" className="py-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">טיפים מקצועיים לתחזוקת מערכת האינסטלציה</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "מניעת סתימות",
                tips: [
                  "הימנעו מהשלכת שאריות מזון לכיור",
                  "השתמשו במסנן בכיור המטבח",
                  "הימנעו מהשלכת מגבונים לאסלה",
                  "בצעו ניקוי תקופתי של סיפונים"
                ]
              },
              {
                title: "חיסכון במים",
                tips: [
                  "תקנו נזילות מיד כשהן מתגלות",
                  "התקינו חסכמים בברזים",
                  "בחרו במכשירי חשמל חסכוניים במים",
                  "השקו את הגינה בשעות הערב"
                ]
              }
            ].map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-xl p-6"
              >
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* סקשן 8: קריאה לפעולה */}
      <section id="contact" className="py-12">
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl shadow-lg p-8 md:p-12 text-white text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">צריכים אינסטלטור בעכו?</h2>
          <p className="text-xl mb-8">אנחנו כאן בשבילכם 24/7. התקשרו עכשיו ונגיע תוך 30 דקות!</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+972524516082"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              התקשרו עכשיו
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/972524516082?text=%D7%94%D7%99%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%A9%D7%90%D7%99%D7%A8%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%95%D7%9C%D7%A7%D7%91%D7%9C%20%D7%94%D7%A6%D7%A2%D7%AA%20%D7%9E%D7%97%D7%99%D7%A8"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors"
             target="_blank" rel="noopener noreferrer">
              השאירו פרטים
            </motion.a>
          </div>
        </motion.div>
      </section>

      {/* סקשן 9: מדריך חירום */}
      <section id="emergency" className="py-12">
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">מדריך חירום - מה עושים במקרה של תקלת אינסטלציה?</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* מצבי חירום נפוצים */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">מצבי חירום נפוצים</h3>
              {[
                {
                  title: "פיצוץ צינור",
                  icon: <FaExclamationTriangle className="text-red-500" />,
                  steps: [
                    "סגרו מיד את ברז המים הראשי",
                    "נתקו חשמל מהאזור הרטוב",
                    "התקשרו אלינו לתיקון מיידי"
                  ]
                },
                {
                  title: "הצפה חמורה",
                  icon: <FaWater className="text-blue-500" />,
                  steps: [
                    "פנו חפצים יקרי ערך מהאזור",
                    "נסו לאתר את מקור ההצפה",
                    "צרו קשר עם אינסטלטור בדחיפות"
                  ]
                },
                {
                  title: "סתימה קשה",
                  icon: <FaTools className="text-gray-500" />,
                  steps: [
                    "הפסיקו שימוש בנקודות המים",
                    "אל תנסו חומרים כימיים חריפים",
                    "הזמינו שירות מקצועי"
                  ]
                }
              ].map((emergency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-md"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-2xl">{emergency.icon}</div>
                    <h4 className="text-xl font-bold">{emergency.title}</h4>
                  </div>
                  <ul className="space-y-2">
                    {emergency.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex items-start gap-2">
                        <span className="text-red-500 font-bold">{stepIndex + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* מפת חירום */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">מידע חירום חיוני בעכו</h3>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl font-bold mb-4">מספרי חירום חיוניים</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-4">
                    <FaPhoneVolume className="text-green-500 text-xl" />
                    <div>
                      <p className="font-bold">מוקד עירוני עכו</p>
                      <p className="text-gray-600">106 / 04-9956000</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-4">
                    <FaWater className="text-blue-500 text-xl" />
                    <div>
                      <p className="font-bold">תאגיד המים מי עכו</p>
                      <p className="text-gray-600">1-800-400-440</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-md">
                <h4 className="text-xl font-bold mb-4">מיקום ברזי כיבוי אש מרכזיים</h4>
                <ul className="space-y-2">
                  <li>• העיר העתיקה - רחוב ויצמן פינת בן עמי</li>
                  <li>• רובע הפרחים - רחוב הוורדים 12</li>
                  <li>• מרכז העיר - ככר העצמאות</li>
                  <li>• אזור התעשייה - רחוב החרושת 5</li>
                </ul>
              </div>
            </div>
          </div>

          {/* כפתור חירום */}
          <div className="mt-12 text-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+972524516082"
              className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-colors"
            >
              <FaPhoneVolume />
              חייגו עכשיו למספר החירום
            </motion.a>
          </div>
        </div>
      </section>

      {/* סקשן 10: מדריך עונתי */}
      <section id="seasonal" className="py-12">
        <div className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">המדריך העונתי לתחזוקת אינסטלציה בעכו</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                season: "קיץ",
                icon: <WiDaySunny className="text-yellow-500 text-5xl" />,
                tips: [
                  "בדקו את מערכת ההשקיה לגינה",
                  "נקו מסננים במזגנים",
                  "בדקו לחץ מים בצנרת",
                  "טפלו בנזילות מדודי שמש"
                ],
                warning: "בעכו, הלחות הגבוהה בקיץ עלולה להאיץ קורוזיה בצנרת"
              },
              {
                season: "סתיו",
                icon: <WiStrongWind className="text-orange-500 text-5xl" />,
                tips: [
                  "נקו מרזבים ומזחלות",
                  "בדקו איטום גגות",
                  "הכינו את מערכת החימום",
                  "בדקו תקינות ניקוזים"
                ],
                warning: "הגשמים הראשונים חושפים בעיות איטום"
              },
              {
                season: "חורף",
                icon: <WiRain className="text-blue-500 text-5xl" />,
                tips: [
                  "בודדו צנרת חיצונית",
                  "בדקו תקינות דוד חימום",
                  "וודאו ניקוז תקין בחצר",
                  "טפלו בנזילות מחלונות"
                ],
                warning: "סערות חורף בעכו מעמיסות על מערכת הניקוז"
              },
              {
                season: "אביב",
                icon: <WiDaySunny className="text-green-500 text-5xl" />,
                tips: [
                  "בצעו בדיקת מערכת כללית",
                  "נקו מסנני ברזים",
                  "בדקו צנרת השקיה",
                  "טפלו במשקעי אבנית"
                ],
                warning: "האביב מושלם לתחזוקה מונעת"
              }
            ].map((season, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="flex items-center gap-4 mb-6">
                  {season.icon}
                  <h3 className="text-2xl font-bold">{season.season}</h3>
                </div>
                <ul className="space-y-3 mb-6">
                  {season.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>טיפ מקומי:</strong> {season.warning}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* מידע נוסף */}
          <div className="mt-12 bg-white rounded-xl p-6 shadow-md">
            <h3 className="text-xl font-bold mb-4">המלצות מיוחדות לאקלים החוף של עכו</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-2">השפעת הסביבה הימית</h4>
                <p className="text-gray-600">
                  הקרבה לים בעכו מחייבת תשומת לב מיוחדת לתחזוקת מערכות האינסטלציה. המליחות באוויר מאיצה תהליכי קורוזיה, ולכן חשוב להקפיד על תחזוקה שוטפת ושימוש בחומרים עמידים.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">טיפול בלחות</h4>
                <p className="text-gray-600">
                  הלחות הגבוהה בעכו מצריכה טיפול מיוחד במערכות האוורור והניקוז. חשוב למנוע היווצרות עובש ולוודא אוורור תקין של חללים רטובים.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* סקשן 11: תקנים ותקנות */}
      <section id="standards" className="py-12">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-center mb-12">תקנים ותקנות אינסטלציה בעכו</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* תקנים ודרישות */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 1, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="flex items-center gap-4 mb-6">
                  <FaShieldAlt className="text-purple-500 text-3xl" />
                  <h3 className="text-2xl font-bold">תקנים מחייבים</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "ת\"י 1205 - מערכות שרברבות ובדיקתן",
                    "ת\"י 5452 - בדיקת מוצרים הבאים במגע עם מי שתייה",
                    "ת\"י 349 - צינורות פלדה מגולוונים",
                    "ת\"י 4476 - מערכות נקזים לבניינים"
                  ].map((standard, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-purple-500 font-bold">•</span>
                      <span>{standard}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 1, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <div className="flex items-center gap-4 mb-6">
                  <FaFileContract className="text-purple-500 text-3xl" />
                  <h3 className="text-2xl font-bold">דרישות מיוחדות לעכו העתיקה</h3>
                </div>
                <ul className="space-y-4">
                  {[
                    "אישור רשות העתיקות לעבודות תשתית",
                    "שימוש בחומרים תואמי מבנים היסטוריים",
                    "הגבלות על שינויים במערכות קיימות",
                    "תיאום עם ועדת השימור העירונית"
                  ].map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-purple-500 font-bold">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* הנחיות ואישורים */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 1, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-2xl font-bold mb-6">אישורים נדרשים</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-bold mb-2">אישור עירייה</h4>
                    <p className="text-gray-600">נדרש לכל עבודת אינסטלציה משמעותית במבנה</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-bold mb-2">אישור תאגיד המים</h4>
                    <p className="text-gray-600">חובה לעבודות המשפיעות על מערכת המים העירונית</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-bold mb-2">אישור כיבוי אש</h4>
                    <p className="text-gray-600">נדרש למערכות כיבוי אש ומתזים</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 1, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-md"
              >
                <h3 className="text-2xl font-bold mb-6">הנחיות סביבתיות</h3>
                <div className="space-y-4">
                  {[
                    {
                      title: "חיסכון במים",
                      content: "התקנת אביזרים חסכוניים בהתאם לתקן הישראלי"
                    },
                    {
                      title: "טיפול בשפכים",
                      content: "עמידה בתקנות איכות הסביבה לטיפול בשפכים"
                    },
                    {
                      title: "מניעת זיהום",
                      content: "שימוש בחומרים ידידותיים לסביבה ומניעת זיהום מי תהום"
                    }
                  ].map((item, index) => (
                    <div key={index} className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-600">{item.content}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* קישור למידע נוסף */}
          <div className="mt-12 text-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-colors"
            >
              <FaFileContract />
              לייעוץ בנושא תקנים ואישורים
            </motion.a>
          </div>
        </div>
      </section>
      {/* אזורים קרובים */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white" id="nearby-areas">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">אינסטלטור באזורים קרובים לעכו</h2>
            <p className="text-xl text-gray-600">אנחנו נותנים שירותי אינסטלציה מקצועיים גם בערים ובישובים הסמוכים</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/plumbing/areas/nahariya" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בנהריה</span>
            </Link>
            <Link href="/plumbing/areas/krayot" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בהקריות</span>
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
            <Link href="/plumbing/areas/karmiel" className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
              </div>
              <span className="font-semibold text-gray-800">אינסטלטור בכרמיאל</span>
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
            <Link href="/blog/plumbing/old-pipes-replacement" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">החלפת צנרת ישנה: מדריך מקיף לשדרוג מערכת האינסטלציה</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
            <Link href="/blog/plumbing/fix-leaking-faucet" className="block bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-3">תיקון ברז דולף: מדריך מקיף לאיתור וטיפול בנזילות</h3>
              <span className="text-blue-600 font-medium">קרא עוד ←</span>
            </Link>
          </div>
        </div>
      </section>
    </PlumberLayout>
  );
}
