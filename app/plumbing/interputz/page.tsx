"use client";
import { handleInlineLeadSubmit } from '@/app/lib/inlineLeadForm';

import React from 'react';
import PlumberLayout from '@/app/components/plumberlayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, PageMetadata, HeroData, ExpertData, NavigationItem, MainTitleData } from '@/lib/metadata/types';
import MidPageCTA from '@/app/components/MidPageCTA';

export default function InterputzPage() {
  // Service Info
  const serviceInfo: ServiceInfo = {
    id: "interputz",
    name: "התקנת אינטרפוץ",
    description: "שירות מקצועי להתקנת והחלפת אינטרפוץ בכל הדגמים. כולל אחריות מלאה ושירות 24/7. צוות מומחים מוסמך עם ניסיון רב בהתקנת אינטרפוץ.",
    shortDescription: "התקנה והחלפת אינטרפוץ מקצועית",
    features: [
      "התקנת אינטרפוץ חדש",
      "החלפת אינטרפוץ ישן",
      "התקנת אינטרפוץ 3 דרך",
      "התקנת אינטרפוץ 4 דרך",
      "התקנת אינטרפוץ חכם",
      "תיקון אינטרפוץ"
    ],
    benefits: [
      "חיסכון במים וחשמל",
      "שליטה מדויקת בטמפרטורה",
      "מניעת נזילות וטחב",
      "אחריות מלאה על העבודה",
      "שירות מקצועי ואמין"
    ],
    images: [
      {
        url: "/images/interputz-installation.jpg",
        width: 800,
        height: 600,
        alt: "התקנת אינטרפוץ מקצועית"
      }
    ],
    priceRange: "₪₪"
  };

  // SEO Data
  const seoData: PageMetadata & {
    title: string;
    description: string;
    openGraph?: {
      title: string;
      description: string;
      url: string;
      type?: string;
      locale?: string;
      siteName?: string;
      images?: {
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }[];
    };
  } = {
    title: "התקנת אינטרפוץ מקצועית | החלפת אינטרפוץ | אשף האינסטלציה",
    description: "התקנת אינטרפוץ מקצועית ע״י אינסטלטור מוסמך ✓ החלפת אינטרפוץ בכל הדגמים ✓ שירות 24/7 ✓ אחריות מלאה ✓ מחירים הוגנים ✓ התקנה מהירה",
    keywords: ["התקנת אינטרפוץ", "החלפת אינטרפוץ", "תיקון אינטרפוץ", "אינטרפוץ למקלחת", "מחיר התקנת אינטרפוץ", "אינסטלטור מומחה לאינטרפוץ"],
    openGraph: {
      title: "התקנת אינטרפוץ מקצועית | מומחים להחלפת אינטרפוץ",
      description: "שירות מקצועי להתקנת והחלפת אינטרפוץ. עבודה מהירה, אחריות מלאה ומחירים הוגנים. צוות מוסמך עם ניסיון רב.",
      url: "https://ashaf-d.com/plumbing/interputz",
      type: "website",
      locale: "he_IL",
      siteName: "אשף האינסטלציה",
      images: [
        {
          url: "/images/interputz-installation.jpg",
          width: 800,
          height: 600,
          alt: "התקנת אינטרפוץ מקצועית"
        }
      ]
    },
    schema: createServiceSchema(serviceInfo)
  };

  // Expert Data
  const expertData: ExpertData = {
    title: "מומחים להתקנת אינטרפוץ",
    subtitle: "שירות מקצועי ואמין",
    description: "צוות המומחים שלנו מתמחה בהתקנת והחלפת אינטרפוץ בכל הדגמים והסוגים",
    image: {
      src: "/images/expert-plumber.jpg",
      alt: "אינסטלטור מומחה להתקנת אינטרפוץ"
    },
    features: [
      "התקנה מקצועית ובטוחה",
      "שירות 24/7",
      "צוות מוסמך ומנוסה",
      "ציוד מתקדם"
    ],
    benefits: [
      "חיסכון בזמן וכסף",
      "עבודה נקייה ומסודרת",
      "אחריות מלאה",
      "תוצאות מובטחות"
    ]
  };

  // Hero Section Data
  const heroData: HeroData = {
    title: "התקנת אינטרפוץ מקצועית",
    subtitle: "שירות מהיר ואמין",
    description: "מומחים בהתקנת והחלפת אינטרפוץ בכל הדגמים. שירות 24/7, אחריות מלאה ומחירים הוגנים.",
    mainImage: {
      src: "/images/interputz-installation.jpg",
      alt: "התקנת אינטרפוץ מקצועית"
    },
    breadcrumbs: [
      { label: "דף הבית", href: "/" },
      { label: "שירותי אינסטלציה", href: "/plumbing" },
      { label: "התקנת אינטרפוץ", href: "/plumbing/interputz" }
    ]
  };

  // Navigation Data
  const navigationData: NavigationItem[] = [
    { id: "history", label: "היסטוריה", href: "#history" },
    { id: "brands", label: "השוואת מותגים", href: "#brands" },
    { id: "services", label: "סוגי אינטרפוץ", href: "#services" },
    { id: "process", label: "תהליך העבודה", href: "#process" },
    { id: "troubleshooting", label: "פתרון תקלות", href: "#troubleshooting" },
    { id: "safety", label: "הנחיות בטיחות", href: "#safety" },
    { id: "standards", label: "תקנים ורגולציה", href: "#standards" },
    { id: "faq", label: "שאלות נפוצות", href: "#faq" },
    { id: "gallery", label: "גלריה", href: "#gallery" },
    { id: "areas", label: "אזורי שירות", href: "#areas" },
    { id: "diy", label: "מדריך DIY", href: "#diy" }
  ];

  // Main Title Data
  const mainTitleData: MainTitleData = {
    title: "התקנה והחלפת אינטרפוץ",
    subtitle: "שירות מהיר ואמין",
    description: "אנחנו מספקים שירות מקצועי להתקנת והחלפת אינטרפוץ בכל הדגמים, כולל אחריות מלאה ומחירים הוגנים"
  };

  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 1, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const scaleIn = {
    initial: { opacity: 1, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5 }
  };

  const slideFromRight = {
    initial: { opacity: 1, x: 50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5 }
  };

  const slideFromLeft = {
    initial: { opacity: 1, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.5 }
  };

  return (
    <PlumberLayout
      seoData={seoData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
      mainTitleData={mainTitleData}
    >
      <div className="space-y-12 md:space-y-16">
        {/* סקשן 1: מידע כללי על אינטרפוץ */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="about"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מהו אינטרפוץ ולמה חשוב להתקין אותו נכון?
          </motion.h2>
          <motion.div variants={fadeInUp} className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed">
              אינטרפוץ הוא ברז מסוג מיוחד המותקן בקיר המקלחת ומאפשר שליטה על זרימת המים החמים והקרים. התקנה נכונה של אינטרפוץ היא קריטית למניעת נזילות ולתפקוד תקין של המקלחת לאורך שנים.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <motion.div variants={slideFromLeft} className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-blue-900 mb-4">יתרונות התקנת אינטרפוץ חדש</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="text-blue-500">✓</span>
                  <span>חיסכון במים וחשמל</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-500">✓</span>
                  <span>שליטה מדויקת בטמפרטורה</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-500">✓</span>
                  <span>מניעת נזילות וטחב</span>
                </li>
              </ul>
            </motion.div>
            <motion.div variants={slideFromRight} className="bg-green-50 p-6 rounded-xl">
              <h3 className="text-xl font-semibold text-green-900 mb-4">למה לבחור בנו?</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="text-green-500">✓</span>
                  <span>ניסיון של מעל 15 שנה</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-500">✓</span>
                  <span>אחריות מלאה על העבודה</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-500">✓</span>
                  <span>זמינות 24/7</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן חדש: היסטוריית האינטרפוץ */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="history"
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            התפתחות האינטרפוץ לאורך השנים
          </motion.h2>
          <div className="space-y-8">
            <div className="relative">
              <div className="grid md:grid-cols-2 gap-8">
                <motion.div variants={slideFromLeft}>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      האינטרפוץ המודרני הוא תוצר של שנים רבות של התפתחות טכנולוגית בתחום האינסטלציה. מה שהתחיל כברז פשוט במאה ה-19, התפתח למערכת מתוחכמת השולטת בטמפרטורה ובזרימת המים.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <span className="text-2xl">🔧</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">1960-1980</h3>
                        <p className="text-gray-600">הופעת האינטרפוץ הראשון עם בקרת טמפרטורה</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <span className="text-2xl">💧</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">1980-2000</h3>
                        <p className="text-gray-600">פיתוח מערכות חסכוניות במים ואנרגיה</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <span className="text-2xl">🌡️</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">2000-היום</h3>
                        <p className="text-gray-600">אינטרפוץ חכם עם בקרה דיגיטלית ושליטה מרחוק</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
                <motion.div variants={slideFromRight} className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">חידושים טכנולוגיים עיקריים</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold">•</span>
                      <div>
                        <span className="font-semibold block mb-1">בקרת טמפרטורה מדויקת</span>
                        <p className="text-gray-600 text-sm">מערכת תרמוסטטית המונעת שינויי טמפרטורה פתאומיים</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold">•</span>
                      <div>
                        <span className="font-semibold block mb-1">חיסכון במים</span>
                        <p className="text-gray-600 text-sm">טכנולוגיית אוויר משולב להגברת לחץ המים תוך חיסכון בצריכה</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold">•</span>
                      <div>
                        <span className="font-semibold block mb-1">מניעת אבנית</span>
                        <p className="text-gray-600 text-sm">ציפויים מיוחדים המונעים הצטברות אבנית ומאריכים את חיי המוצר</p>
                      </div>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: השוואת מותגים */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="brands"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            השוואת מותגי אינטרפוץ מובילים
          </motion.h2>
          <motion.div variants={scaleIn} className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-blue-50">
                  <th className="p-4 text-right font-bold text-gray-900 border-b">מותג</th>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">יתרונות עיקריים</th>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">אחריות</th>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">טווח מחירים</th>
                  <th className="p-4 text-right font-bold text-gray-900 border-b">התאמה ל</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">
                    <div className="font-semibold">GROHE</div>
                    <div className="text-sm text-gray-600">גרואה</div>
                  </td>
                  <td className="p-4 border-b">
                    <ul className="text-sm space-y-1">
                      <li>• איכות גרמנית מעולה</li>
                      <li>• חיסכון במים מובנה</li>
                      <li>• עמידות גבוהה</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">5 שנים</td>
                  <td className="p-4 border-b">₪800-2000</td>
                  <td className="p-4 border-b">דירות יוקרה ובתים פרטיים</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">
                    <div className="font-semibold">Hansgrohe</div>
                    <div className="text-sm text-gray-600">האנסגרואה</div>
                  </td>
                  <td className="p-4 border-b">
                    <ul className="text-sm space-y-1">
                      <li>• עיצוב מודרני</li>
                      <li>• טכנולוגיית AirPower</li>
                      <li>• מגוון רחב</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">5 שנים</td>
                  <td className="p-4 border-b">₪1000-2500</td>
                  <td className="p-4 border-b">דירות יוקרה ומלונות</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 border-b">
                    <div className="font-semibold">IDEAL STANDARD</div>
                    <div className="text-sm text-gray-600">אידיאל סטנדרט</div>
                  </td>
                  <td className="p-4 border-b">
                    <ul className="text-sm space-y-1">
                      <li>• תמורה טובה למחיר</li>
                      <li>• קל להתקנה</li>
                      <li>• חלקי חילוף זמינים</li>
                    </ul>
                  </td>
                  <td className="p-4 border-b">3 שנים</td>
                  <td className="p-4 border-b">₪500-1200</td>
                  <td className="p-4 border-b">דירות סטנדרטיות</td>
                </tr>
              </tbody>
            </table>
          </motion.div>
          <motion.div variants={fadeInUp} className="mt-6 bg-blue-50 p-4 rounded-xl">
            <h3 className="text-lg font-semibold mb-2">💡 טיפ מקצועי</h3>
            <p className="text-gray-700">
              בבחירת אינטרפוץ, חשוב להתחשב לא רק במחיר אלא גם באיכות החומרים, אורך האחריות וזמינות חלקי החילוף. אנו ממליצים על מותגים מובילים עם נוכחות ותמיכה בישראל.
            </p>
          </motion.div>
        </motion.section>

        {/* סקשן 2: סוגי אינטרפוץ */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="services"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            סוגי אינטרפוץ שאנחנו מתקינים
          </motion.h2>
          <motion.div variants={staggerChildren} className="grid md:grid-cols-3 gap-6">
            <motion.div variants={fadeInUp} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🚿</div>
              <h3 className="text-xl font-semibold mb-3">אינטרפוץ 3 דרך</h3>
              <p className="text-gray-600">מתאים למקלחון עם ראש מקלחת עליון ומזלף יד</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">🛁</div>
              <h3 className="text-xl font-semibold mb-3">אינטרפוץ 4 דרך</h3>
              <p className="text-gray-600">כולל גם מילוי אמבטיה בנוסף לראש מקלחת ומזלף</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">💧</div>
              <h3 className="text-xl font-semibold mb-3">אינטרפוץ חכם</h3>
              <p className="text-gray-600">בקרת טמפרטורה דיגיטלית ותכנות מראש</p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* סקשן 3: תהליך העבודה */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="process"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            תהליך התקנת אינטרפוץ
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6">
            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mb-4">1</div>
              <h3 className="text-lg font-semibold mb-2">בדיקה ראשונית</h3>
              <p className="text-gray-600">בדיקת המצב הקיים וייעוץ לגבי סוג האינטרפוץ המתאים</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mb-4">2</div>
              <h3 className="text-lg font-semibold mb-2">הכנת התשתית</h3>
              <p className="text-gray-600">פירוק האינטרפוץ הישן והכנת התשתית להתקנה</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mb-4">3</div>
              <h3 className="text-lg font-semibold mb-2">התקנה</h3>
              <p className="text-gray-600">התקנה מקצועית של האינטרפוץ החדש</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl mb-4">4</div>
              <h3 className="text-lg font-semibold mb-2">בדיקה סופית</h3>
              <p className="text-gray-600">בדיקת תקינות ומתן אחריות</p>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן חדש: פתרון תקלות נפוצות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="troubleshooting"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            פתרון תקלות נפוצות באינטרפוץ
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <span className="text-2xl">💧</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">נזילה מהברז</h3>
                    <p className="text-gray-600 mb-3">נזילה מהברז יכולה להיגרם מאטמים שחוקים או חלקים רופפים</p>
                    <div className="bg-red-50 p-3 rounded-lg">
                      <h4 className="font-semibold text-red-800 mb-2">פתרון מומלץ:</h4>
                      <ul className="text-sm space-y-1 text-gray-700">
                        <li>• בדיקת אטמים והחלפתם במידת הצורך</li>
                        <li>• הידוק חיבורים רופפים</li>
                        <li>• במקרה של בלאי - החלפת קרטרידג'</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-100 p-3 rounded-lg">
                    <span className="text-2xl">🌡️</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">בעיות בוויסות טמפרטורה</h3>
                    <p className="text-gray-600 mb-3">קושי בשליטה על טמפרטורת המים או שינויים פתאומיים</p>
                    <div className="bg-yellow-50 p-3 rounded-lg">
                      <h4 className="font-semibold text-yellow-800 mb-2">פתרון מומלץ:</h4>
                      <ul className="text-sm space-y-1 text-gray-700">
                        <li>• ניקוי אבנית מהמנגנון</li>
                        <li>• כיול מחדש של הווסת</li>
                        <li>• בדיקת לחץ המים</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">✅ המלצות בטיחות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">1</span>
                    <div>
                      <span className="font-semibold block mb-1">בדיקת תקינות</span>
                      <p className="text-gray-600 text-sm">יש לבדוק את תקינות כל החלקים לפני ההתקנה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">2</span>
                    <div>
                      <span className="font-semibold block mb-1">ציוד מגן</span>
                      <p className="text-gray-600 text-sm">שימוש בכפפות עבודה ומשקפי מגן בעת הצורך</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">3</span>
                    <div>
                      <span className="font-semibold block mb-1">סביבת עבודה</span>
                      <p className="text-gray-600 text-sm">יש לוודא שאזור העבודה יבש ונקי ממכשולים</p>
                    </div>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך בטיחות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="safety"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            הנחיות בטיחות חשובות
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">
                  בטיחות היא הערך העליון בעבודה עם מערכות אינסטלציה. הקפדה על כללי הבטיחות מונעת תאונות ומבטיחה התקנה בטוחה ואיכותית.
                </p>
              </div>
              <div className="bg-red-50 p-6 rounded-xl mb-6">
                <h3 className="text-xl font-semibold text-red-800 mb-4">⚠️ אזהרות חשובות</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-bold">•</span>
                    <span>יש לסגור את המים הראשיים לפני כל טיפול באינטרפוץ</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-bold">•</span>
                    <span>אין לבצע שינויים במערכת החשמל ללא חשמלאי מוסמך</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-bold">•</span>
                    <span>יש להשתמש בכלי עבודה תקניים ותקינים בלבד</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-blue-900 mb-4">✅ המלצות בטיחות</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">1</span>
                    <div>
                      <span className="font-semibold block mb-1">בדיקת תקינות</span>
                      <p className="text-gray-600 text-sm">יש לבדוק את תקינות כל החלקים לפני ההתקנה</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">2</span>
                    <div>
                      <span className="font-semibold block mb-1">ציוד מגן</span>
                      <p className="text-gray-600 text-sm">שימוש בכפפות עבודה ומשקפי מגן בעת הצורך</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">3</span>
                    <div>
                      <span className="font-semibold block mb-1">סביבת עבודה</span>
                      <p className="text-gray-600 text-sm">יש לוודא שאזור העבודה יבש ונקי ממכשולים</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: תקנים ותקנות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="standards"
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            תקנים ורגולציה בהתקנת אינטרפוץ
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">תקנים ישראליים רלוונטיים</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <span className="text-blue-800 font-bold">ת"י</span>
                    </div>
                    <div>
                      <span className="font-semibold block">תקן 1205</span>
                      <p className="text-gray-600 text-sm">התקנת מערכות שרברבות ובדיקתן</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <span className="text-blue-800 font-bold">ת"י</span>
                    </div>
                    <div>
                      <span className="font-semibold block">תקן 5452</span>
                      <p className="text-gray-600 text-sm">בדיקת מוצרים הבאים במגע עם מי שתייה</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-900 mb-4">דרישות מקצועיות</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>רישיון שרברב מוסמך</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>הסמכת משרד העבודה</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-green-500">✓</span>
                    <span>ביטוח אחריות מקצועית</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-yellow-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-yellow-900 mb-4">הנחיות חשובות</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">מרחקי התקנה</h4>
                    <p className="text-gray-600 text-sm">יש להקפיד על מרחקי התקנה תקניים מנקודות חשמל ומקורות חום</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">איטום</h4>
                    <p className="text-gray-600 text-sm">חובה לבצע איטום תקני סביב האינטרפוץ למניעת חדירת רטיבות</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">בדיקות לחץ</h4>
                    <p className="text-gray-600 text-sm">יש לבצע בדיקת לחץ לאחר ההתקנה בהתאם לתקן</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">תעודות ואישורים נדרשים</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">📄</span>
                    <span>אישור מכון התקנים למוצר</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">📄</span>
                    <span>תעודת אחריות יצרן</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-blue-500">📄</span>
                    <span>אישור התקנה מקצועית</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* סקשן 4: שאלות נפוצות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="faq"
          className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            שאלות נפוצות על התקנת אינטרפוץ
          </motion.h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-2">כמה זמן לוקחת התקנת אינטרפוץ?</h3>
              <p className="text-gray-600">התקנת אינטרפוץ חדש אורכת בין 3-4 שעות בממוצע, תלוי במורכבות העבודה והתשתית הקיימת.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-2">האם יש אחריות על העבודה?</h3>
              <p className="text-gray-600">כן, אנחנו מספקים אחריות מלאה על העבודה למשך שנה ואחריות יצרן על האינטרפוץ עצמו.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-semibold mb-2">מה המחיר של התקנת אינטרפוץ?</h3>
              <p className="text-gray-600">המחיר משתנה בהתאם לסוג האינטרפוץ והעבודה הנדרשת. צרו קשר לקבלת הצעת מחיר מדויקת.</p>
            </div>
          </div>
        </motion.section>

        {/* סקשן 5: גלריית עבודות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="gallery"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            גלריית עבודות אחרונות
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* כאן יבואו תמונות של עבודות קודמות */}
          </div>
        </motion.section>

        {/* סקשן 6: המלצות לקוחות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="testimonials"
          className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מה הלקוחות שלנו אומרים
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-gray-600 mb-4">"שירות מעולה ומקצועי. הגיעו בזמן, עבדו נקי ומסודר והתוצאה מצוינת!"</p>
              <div className="font-semibold">- דני כהן, חיפה</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-gray-600 mb-4">"מקצוענים אמיתיים. החליפו לי אינטרפוץ ישן בחדש תוך 3 שעות. ממליץ בחום!"</p>
              <div className="font-semibold">- יוסי לוי, קריית ביאליק</div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400">⭐⭐⭐⭐⭐</div>
              </div>
              <p className="text-gray-600 mb-4">"שירות מקצועי ואדיב. מחיר הוגן ועבודה נקייה. אין ספק שאפנה אליהם שוב!"</p>
              <div className="font-semibold">- רונית שמעוני, קריית מוצקין</div>
            </div>
          </div>
        </motion.section>

        {/* סקשן 7: אזורי שירות */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="areas"
          className="bg-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            אזורי שירות
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl text-center">
              <h3 className="font-semibold">חיפה</h3>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl text-center">
              <h3 className="font-semibold">קריות</h3>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl text-center">
              <h3 className="font-semibold">נשר</h3>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl text-center">
              <h3 className="font-semibold">טירת כרמל</h3>
            </div>
          </div>
        </motion.section>

        {/* סקשן חדש: מדריך DIY לתחזוקת אינטרפוץ */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="diy"
          className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 md:p-8 shadow-lg"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
            מדריך DIY: תחזוקה בסיסית לאינטרפוץ
          </motion.h2>
          
          <div className="bg-yellow-50 p-4 rounded-xl mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">⚠️</span>
              <h3 className="text-lg font-semibold text-yellow-800">חשוב לדעת</h3>
            </div>
            <p className="text-gray-700">
              המדריך מיועד לתחזוקה בסיסית בלבד. במקרה של תקלה מורכבת או ספק, תמיד מומלץ להתייעצו עם אינסטלטור מוסמך.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-green-500">🧹</span>
                  ניקוי שוטף
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 font-bold">1.</span>
                    <div>
                      <span className="font-semibold block mb-1">ניקוי חיצוני יומי</span>
                      <p className="text-gray-600 text-sm">ניגוב עם מטלית רכה ומים לשמירה על ברק וניקיון</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 font-bold">2.</span>
                    <div>
                      <span className="font-semibold block mb-1">הסרת אבנית</span>
                      <p className="text-gray-600 text-sm">שימוש בחומץ או מסיר אבנית ייעודי אחת לחודש</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500 font-bold">3.</span>
                    <div>
                      <span className="font-semibold block mb-1">ניקוי מסננים</span>
                      <p className="text-gray-600 text-sm">פירוק וניקוי המסננים כל 3-4 חודשים</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-blue-500">🔍</span>
                  בדיקות תקופתיות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">1.</span>
                    <div>
                      <span className="font-semibold block mb-1">בדיקת נזילות</span>
                      <p className="text-gray-600 text-sm">בדיקה חודשית של אטימות החיבורים</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">2.</span>
                    <div>
                      <span className="font-semibold block mb-1">בדיקת לחץ מים</span>
                      <p className="text-gray-600 text-sm">וידוא שלחץ המים תקין ואחיד</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-blue-500 font-bold">3.</span>
                    <div>
                      <span className="font-semibold block mb-1">בדיקת רעשים</span>
                      <p className="text-gray-600 text-sm">האזנה לרעשים חריגים בזמן השימוש</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-3">
                  <span className="text-purple-500">🛠️</span>
                  כלים נדרשים לתחזוקה בסיסית
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <span className="font-semibold block mb-2">כלי עבודה</span>
                    <ul className="text-sm space-y-2 text-gray-600">
                      <li>• מברג שטוח</li>
                      <li>• מברג פיליפס</li>
                      <li>• מפתח צינורות</li>
                      <li>• פלאייר</li>
                    </ul>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <span className="font-semibold block mb-2">חומרי ניקוי</span>
                    <ul className="text-sm space-y-2 text-gray-600">
                      <li>• מסיר אבנית</li>
                      <li>• חומץ</li>
                      <li>• מטלית רכה</li>
                      <li>• ספוג עדין</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-red-800 mb-4 flex items-center gap-3">
                  <span>⛔</span>
                  מה לא לעשות
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500">•</span>
                    <p className="text-gray-700">אין להשתמש בחומרי ניקוי אגרסיביים או כימיקלים חזקים</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500">•</span>
                    <p className="text-gray-700">אין לפרק חלקים פנימיים ללא ידע מקצועי</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500">•</span>
                    <p className="text-gray-700">אין להפעיל כוח בסיבוב הידיות או בהברגת חלקים</p>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-green-800 mb-4">💡 טיפים מקצועיים</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-green-500">✓</span>
                    <p className="text-gray-700">שמרו על תיעוד של כל פעולות התחזוקה שביצעתם</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500">✓</span>
                    <p className="text-gray-700">צלמו את המצב הקיים לפני כל פעולת תחזוקה</p>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-500">✓</span>
                    <p className="text-gray-700">במקרה של ספק - התייעצו עם מקצוען</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* סקשן 8: צור קשר */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerChildren}
          id="contact"
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 shadow-lg text-white"
        >
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-center mb-6">
            צרו קשר עכשיו
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div variants={slideFromLeft}>
              <p className="text-lg mb-6">צריכים עזרה עם התקנת או החלפת אינטרפוץ? אנחנו כאן בשבילכם 24/7!</p>
              <div className="space-y-4">
                <a href="tel:+972524516082" className="flex items-center gap-3 text-xl font-bold hover:text-blue-200 transition-colors">
                  <span>📞</span>
                  <span>052-4516082</span>
                </a>
                <div className="flex items-center gap-3">
                  <span>⏰</span>
                  <span>זמינים 24/7 לקריאות דחופות</span>
                </div>
                <div className="flex items-center gap-3">
                  <span>📍</span>
                  <span>שירות בכל אזור חיפה והקריות</span>
                </div>
              </div>
            </motion.div>
            <motion.div variants={slideFromRight} className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
              <form onSubmit={handleInlineLeadSubmit} className="space-y-4">
                <input type="text" placeholder="שם מלא" className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white" />
                <input type="tel" placeholder="טלפון" className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white" />
                <textarea placeholder="הודעה" rows={4} className="w-full p-3 rounded-lg bg-white/20 placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"></textarea>
                <button type="submit" className="w-full bg-white text-blue-600 font-bold py-3 px-6 rounded-lg hover:bg-blue-50 transition-colors">
                  שליחה
                </button>
                <p data-lead-status role="status" aria-live="polite" hidden className="text-center font-bold"></p>
              </form>
            </motion.div>
          </div>
        </motion.section>
      </div>
    
      {/* MidPage CTA */}
      <MidPageCTA
        title="צריכים אינסטלטור מקצועי?"
        subtitle="מגיעים אליכם תוך 30 דקות · שירות 24/7 · מחיר סופי ללא הפתעות"
        variant="dark"
      />
</PlumberLayout>
  );
}
