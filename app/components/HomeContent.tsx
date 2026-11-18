'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import HomeLayout from './layouts/HomeLayout';
import Header from './Header';
import Script from 'next/script';
import Blogcompon from './blog/blogcompon';
import { JsonLd, faqPageSchema } from './JsonLd';
import ExpertBadge from './ExpertBadge';

// שאלות נפוצות לסכמת FAQPage (תוצאות עשירות בגוגל)
const HOME_FAQS = [
  { question: "כמה עולה ביקור אינסטלטור?", answer: "עלות ביקור אינסטלטור מתחילה מ-180 ₪. המחיר הסופי תלוי בסוג העבודה, מורכבותה ומשך הביצוע." },
  { question: "האם אתם נותנים אחריות על העבודה?", answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה. אחריות לחצי שנה על פתיחת סתימות, שנה על התקנות ו-3 שנים על החלפת צנרת." },
  { question: "מה לעשות במקרה של הצפה?", answer: "סגרו מיד את ברז המים הראשי, נתקו חשמל מהאזור המוצף, והתקשרו אלינו לטיפול מיידי 24/7." },
  { question: "כמה זמן לוקח להגיע לקריאת שירות?", answer: "בקריאות חירום אנחנו מגיעים תוך שעה. בקריאות רגילות, ההגעה היא באותו יום או למחרת, בתיאום מראש." },
  { question: "האם אתם עובדים גם בסופי שבוע וחגים?", answer: "כן, אנחנו זמינים 24/7, כולל סופי שבוע וחגים. בקריאות חירום אנחנו מגיעים בכל שעה." },
  { question: "איך אני יודע אם יש לי נזילה סמויה?", answer: "סימנים לנזילה סמויה כוללים: עלייה חריגה בחשבון המים, כתמי רטיבות, עובש, וריח של טחב. אנחנו מבצעים בדיקה עם מצלמה תרמית לאיתור מדויק." },
  { question: "האם אתם מספקים הצעת מחיר מראש?", answer: "כן, לאחר בדיקה ראשונית אנחנו נותנים הצעת מחיר מדויקת וללא הפתעות. המחיר כולל את כל העבודה והחומרים הנדרשים." },
  { question: "מה כולל שיפוץ חדר אמבטיה?", answer: "שיפוץ כולל: פירוק והריסה, החלפת צנרת, איטום מקצועי, ריצוף וחיפוי, התקנת כלים סניטריים, ועבודות גמר. כל שיפוץ מקבל אחריות ל-3 שנים." },
];
// הוספת סגנונות מותאמים אישית עבור ההדר בדף הראשי
const headerStyles = {
  background: 'transparent',
  transition: 'background-color 0.3s ease',
};

const scrolledHeaderStyles = {
  background: 'rgb(17 24 39)', // gray-900
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  transition: 'all 0.3s ease',
};

// אנימציות
const fadeInUp = {
  initial: { opacity: 1, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function HomeContent() {
  const [isMounted, setIsMounted] = useState(false);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  useEffect(() => {
    setIsMounted(true);
    
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsHeaderScrolled(scrollTop > 50);
      setShowScrollTop(scrollTop > 500);
      
      // חישוב אחוז הגלילה
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;
      setScrollProgress(Math.min(scrollPercentage, 100));
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <HomeLayout>
      <JsonLd data={faqPageSchema(HOME_FAQS)} />
      {/* Scroll Progress Bar */}
        <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 z-50 origin-left"
        style={{ scaleX: scrollProgress / 100 }}
      />

      <div className="fixed top-0 left-0 right-0 z-50">
        <Header isScrolled={isHeaderScrolled} isDarkMode={true} />
      </div>
      
      {/* Title and Statistics Section — initial state without opacity:0 so the H1 (LCP) paints on first frame */}
        <motion.div
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        transition={{ duration: 1 }}
        className="relative max-w-3xl mx-auto mt-20 mb-24 text-center"
      >
        <motion.div
          className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg blur opacity-25"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <div className="relative flex flex-col items-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="relative inline-block">
              <motion.span
                className="absolute -inset-2 bg-gradient-to-r from-blue-600/30 to-cyan-500/30 rounded-lg blur-xl"
            animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
                  duration: 3,
              repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 drop-shadow-lg">
                אשף האינסטלציה
              </span>
            </span>{' '}
            <span className="block text-2xl md:text-4xl font-semibold text-blue-100 mt-4">
              אינסטלטור ואיתור נזילות בחיפה והצפון
            </span>
          </h1>
          
          {/* Strong Value Proposition */}
          <h2 className="text-3xl md:text-4xl text-blue-100 mb-12">
            פתרון מהיר לכל בעיית אינסטלציה - מגיעים תוך שעה!
          </h2>

          {/* Social Proof Section */}
        <motion.div 
            className="grid grid-cols-3 gap-8 w-full"
            initial={{ opacity: 1, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-100">15+</div>
              <div className="text-blue-200/80 text-lg">שנות ניסיון</div>
          </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-100">1000+</div>
              <div className="text-blue-200/80 text-lg">לקוחות מרוצים</div>
        </div>
            <div className="text-center">
              <div className="flex items-center justify-center text-yellow-400 text-3xl">
                <span className="hidden md:inline">★★★★★</span>
                <span className="text-blue-100 mr-2 text-4xl">4.87</span>
              </div>
              <div className="text-blue-200/80 text-lg">דירוג (המקצוענים)</div>
            </div>
                </motion.div>
        </div>
          </motion.div>

          {/* Expert Badge — תמונת המומחה הבולטת */}
          <div className="max-w-xl mx-auto mb-16 px-4">
            <ExpertBadge />
          </div>

      {/* Immediate Value Promise */}
          <motion.div
        className="bg-blue-900/30 backdrop-blur-sm rounded-xl p-8 mb-16 max-w-5xl mx-auto"
        initial={{ opacity: 1, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-lg">
          <div className="flex items-center justify-center">
            <span className="text-cyan-400 ml-3 text-2xl">✓</span>
            <span className="text-blue-100 text-xl">תיקון מיידי או הביקור חינם</span>
            </div>
          <div className="flex items-center justify-center">
            <span className="text-cyan-400 ml-3 text-2xl">✓</span>
            <span className="text-blue-100 text-xl">אחריות כפולה על כל עבודה</span>
            </div>
          <div className="flex items-center justify-center">
            <span className="text-cyan-400 ml-3 text-2xl">✓</span>
            <span className="text-blue-100 text-xl">מחיר סופי מובטח</span>
        </div>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
        {[
          {
            icon: "⚡",
            title: "שירות מהיר",
            description: "הגעה מהירה תוך שעה לכל מקום",
            gradient: "from-yellow-400 via-orange-500 to-yellow-400"
          },
          {
            icon: "🛠️",
            title: "מקצועיות",
            description: "צוות מקצועי עם ניסיון רב",
            gradient: "from-blue-400 via-cyan-500 to-blue-400"
          },
          {
            icon: "💧",
            title: "פתרונות מתקדמים",
            description: "טכנולוגיה חדישה לאיתור נזילות",
            gradient: "from-purple-400 via-pink-500 to-purple-400"
          }
        ].map((feature, index) => (
        <motion.div
            key={index}
            initial={{ opacity: 1, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              delay: index * 0.2,
              duration: 0.4,
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
            whileHover={{ 
              scale: 1.03,
              y: -3,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
            className="relative group"
          >
            <motion.div
              className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"
              animate={{
                scale: [1, 1.01, 1],
                opacity: [0.25, 0.3, 0.25]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-lg p-4 transform transition-all duration-300 group-hover:translate-y-[-2px]">
            <motion.div
                className={`text-3xl mb-2 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent inline-flex items-center`}
                animate={{
                  y: [0, -4, 0],
                  rotate: [0, 3, -3, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2
                }}
              >
                {feature.icon}
                <h3 className="text-xl font-bold text-white mr-2 mb-0">
                  {feature.title}
                </h3>
              </motion.div>
              <p className="text-blue-200/80 text-sm">
                {feature.description}
              </p>
                  <motion.div
                className="h-0.5 w-12 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 rounded-full mt-2"
                animate={{
                  width: ["30%", "100%", "30%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2
                }}
              />
                    </div>
                  </motion.div>
        ))}
                </div>

      {/* Enhanced CTA Button */}
              <motion.div
        className="mt-16 mb-20"
                initial={{ opacity: 1, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
              >
        <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8 md:space-x-reverse">
                <motion.a
                  href="tel:+972524516082"
            className="relative inline-flex group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: "200% auto",
              }}
            />
            <div className="relative px-8 py-4 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
              <span className="flex items-center space-x-3 pl-2">
                <span className="text-xl text-gray-100 group-hover:text-cyan-200 transition duration-200">
                  התקשר עכשיו
                </span>
              </span>
              <span className="text-xl text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">
                    052-4516082
                  </span>
            </div>
                </motion.a>

                <motion.a
            href="https://wa.me/972524516082"
            className="relative inline-flex group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
          >
              <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: "200% auto",
              }}
            />
            <div className="relative px-8 py-4 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center">
              <span className="text-xl text-gray-100 group-hover:text-green-200 transition duration-200">
                צור קשר בוואטסאפ
              </span>
                    </div>
          </motion.a>
                  </div>
                </motion.div>
              
      {/* Service Cards Section */}
              <motion.div
        className="relative"
        initial={{ opacity: 1, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ 
          duration: 1,
          type: "spring",
          stiffness: 50,
          damping: 20
        }}
      >
        {/* Content */}
        <div className="relative z-10">
          {/* Service Cards */}
          <div className="container mx-auto px-4 py-20">
            {/* Title with floating effect */}
              <motion.div
              className="text-center mb-16 relative"
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              >
                    <motion.div
                className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <h2 className="relative text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-4">
                הפתרונות שלנו
              </h2>
              <p className="text-blue-200/80 text-xl">טכנולוגיה חדשנית בשירות הלקוח</p>
          </motion.div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "איתור נזילות",
                  icon: "🔍",
                description: "איתור נזילות בטכנולוגיה חדשנית באמצעות מצלמה תרמית מקצועית ומיפוי תלת מימדי",
                price: "החל מ-800 ₪",
                  link: "/about/recommended",
                features: [
                  "מצלמה תרמית FLIR ומיפוי תלת מימדי של הרטיבות",
                  "איתור מדויק וללא הרס בקירות, רצפות וגגות",
                  "דוח דיגיטלי מפורט כולל תמונות תרמיות"
                ],
                includes: [
                  "בדיקת לחץ מים",
                  "צילום בסיב אופטי",
                  "בדיקת איטום גגות ורטיבות"
                  ],
                  gradient: "from-purple-500 to-pink-500"
              },
              {
                title: "אינסטלציה",
                  icon: "🔧",
                description: "שירותי אינסטלציה מקצועיים עם אחריות",
                price: "לפי הערכה",
                  link: "/about/recommended",
                features: [
                  "החלפת צנרת מים וביוב",
                  "התקנת כלים סניטריים",
                  "התקנת צנרת SP או פקסגול",
                  "פתרון בעיות אינסטלציה",
                  "אחריות ל-3 שנים",
                  "ליווי מקצועי לכל אורך התהליך"
                ],
                includes: [
                  "בדיקת המערכת הקיימת",
                  "תכנון מערכת חדשה",
                  "פירוק והתקנה",
                  "בדיקת תקינות"
                  ],
                  gradient: "from-orange-500 to-red-500"
              },
              {
                title: "שיפוץ חדר מקלחת",
                  icon: "🛁",
                description: "שיפוץ מקיף ומקצועי של חדרי אמבטיה ומקלחות",
                price: "החל מ-12,000 ₪",
                  link: "/about/recommended",
                features: [
                  "תכנון והדמיה תלת מימדית",
                  "החלפת צנרת וביוב",
                  "איטום מקצועי נגד רטיבות",
                  "חיפוי קירות וריצוף",
                  "התקנת כלים סניטריים",
                  "אחריות ל-3 שנים"
                ],
                includes: [
                  "פירוק והריסה",
                  "צנרת חדשה",
                  "איטום מקצועי",
                  "ריצוף וחיפוי"
                  ],
                  gradient: "from-blue-500 to-cyan-500"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                  initial={{ opacity: 1, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="relative group"
                >
                  {/* Card Background with Gradient Border */}
                  <div className="absolute inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-75 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
                  
                  {/* Card Content */}
                  <div className="relative bg-gray-900 p-8 rounded-2xl h-full flex flex-col">
                    {/* Icon and Price Container */}
                    <div className="flex items-center mb-6">
              <motion.div
                        className="text-5xl"
                  animate={{
                          y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {service.icon}
              </motion.div>
                      <div className="text-xl font-bold text-blue-100 mr-4">
                        {service.price}
                    </div>
                  </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-4">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-blue-200/70 mb-6 flex-grow">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          className="flex items-center text-blue-100/90"
              initial={{ opacity: 1, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + (i * 0.1) }}
                        >
                            <span className="text-blue-600 mr-2">✓</span>
                          {feature}
                  </motion.li>
                        ))}
                      </ul>

                    {/* Includes Section */}
                    <div className="mt-4">
                      <h4 className="font-bold text-lg mb-3 text-gray-100">כולל:</h4>
                    <ul className="space-y-2">
                        {service.includes.map((item, idx) => (
                          <li key={idx} className="flex items-center text-gray-300">
                          <span className="text-blue-600 mr-2">•</span>
                            {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                    {/* Interactive Button */}
                <motion.a
                      href={service.link}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="relative group mt-6 block"
                    >
                      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg opacity-75 group-hover:opacity-100 transition blur" />
                      <div className="relative px-6 py-3 bg-gray-900 rounded-lg leading-none text-center">
                        <span className="bg-gradient-to-r from-blue-100 to-cyan-100 bg-clip-text text-transparent">
                          לפרטים נוספים ←
                        </span>
            </div>
                </motion.a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
            </div>
              {/* Service Guarantee Section */}
              <motion.div
        className="max-w-7xl mx-auto px-4 mb-20"
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
      >
        <div className="relative bg-gradient-to-br from-blue-900/50 via-blue-800/50 to-blue-900/50 rounded-2xl overflow-hidden">
          {/* Background Animation */}
              <motion.div
            className="absolute inset-0 opacity-20"
            style={{
              background: "radial-gradient(circle at center, rgba(56, 189, 248, 0.3) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="relative p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <motion.h3
                  className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-6"
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                >
                  אחריות מלאה על כל עבודה
                </motion.h3>
                <motion.p
                  className="text-blue-200/90 mb-8 text-lg"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
          >
                  אני מעניק אחריות מלאה על כל עבודה שאני מבצע. אם יש בעיה - אני מגיע ומתקן על חשבוני.
                </motion.p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "בדיקת המערכת הקיימת",
                    "תכנון מערכת חדשה",
                    "פירוק והתקנה",
                    "בדיקת תקינות"
                  ].map((item, index) => (
                  <motion.div
                    key={index}
                      className="flex items-center space-x-2 space-x-reverse"
                      initial={{ opacity: 1, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                    >
                      <motion.span
                        className="text-cyan-400 text-xl"
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                      >
                        ✓
                      </motion.span>
                      <span className="text-blue-100">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
              <div className="relative">
                  <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl blur-xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src="/images/leak-detection/thermal-wall.png"
                  alt="איתור נזילות במצלמה תרמית - אשף האינסטלציה"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'cover' }}
                    className="rounded-xl transform group-hover:scale-105 transition-transform duration-300"
                />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
                            </div>
              </div>
            </div>
              </div>
            </div>
          </motion.div>
          </motion.div>

      {/* Pricing Section */}
          <motion.div
        className="max-w-7xl mx-auto px-4 mb-20"
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <motion.div
              className="inline-block bg-blue-900/50 text-blue-100 px-6 py-2 rounded-full text-sm font-bold"
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center space-x-4 space-x-reverse">
                <motion.span
                  initial={{ x: 0, rotate: 0 }}
                  whileInView={{ x: -20, rotate: 90 }}
                  viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-2xl"
                >
                  🔧
                </motion.span>
                מחירון שירותים
                <motion.span
                  initial={{ x: 0, rotate: 0 }}
                  whileInView={{ x: 20, rotate: 90 }}
                  viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-2xl"
                      >
                  🔧
                </motion.span>
                  </div>
                </motion.div>
              </div>

          <motion.h2
            className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-4 mt-6"
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
          >
            מחירון שירותים מקצועיים
          </motion.h2>

          <motion.p
            className="text-xl text-blue-200/80 mt-8"
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
          >
                המחירים עשויים להשתנות בהתאם למורכבות העבודה. התעריפים כוללים מע״מ.
          </motion.p>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "שירותים בסיסיים",
              items: [
                    { service: "פתיחת סתימה בכיור", price: "250-350 ₪" },
                    { service: "פתיחת סתימה באסלה", price: "250-350 ₪" },
                    { service: "פתיחת סתימה במקלחת", price: "250-350 ₪" },
                    { service: "החלפת ברז", price: "180-350 ₪" },
                    { service: "תיקון נזילה", price: "250-400 ₪" },
                    { service: "החלפת ניאגרה", price: "200-400 ₪" },
                    { service: "החלפת אסלה", price: "350-600 ₪" }
              ]
            },
            {
              title: "שירותים מתקדמים",
              items: [
                    { service: "איתור נזילה עם מצלמה תרמית", price: "800-1200 ₪" },
                    { service: "איתור נזילה בצנרת תת קרקעית", price: "800-1200 ₪" },
                    { service: "צילום צנרת עם מצלמה", price: "400-600 ₪" },
                    { service: "שטיפת קווים בלחץ מים", price: "400-800 ₪" },
                    { service: "פתיחת סתימה בביוב מרכזי", price: "400-800 ₪" },
                    { service: "ביקור טכנאי + אבחון", price: "180-250 ₪" },
                    { service: "בדיקת תקינות צנרת", price: "350-500 ₪" }
              ]
            },
            {
              title: "התקנות",
              items: [
                    { service: "התקנת דוד שמש", price: "1500-3000 ₪" },
                    { service: "התקנת אסלה תלויה", price: "800-1500 ₪" },
                    { service: "התקנת כיור/ברז", price: "180-350 ₪" },
                    { service: "החלפת צנרת דירתית", price: "החל מ-5000 ₪" },
                    { service: "התקנת מערכת סינון", price: "1200-2000 ₪" },
                    { service: "התקנת מערכת טיהור מים", price: "2000-3500 ₪" },
                    { service: "התקנת משאבת מים", price: "1500-2500 ₪" }
              ]
            }
          ].map((category, index) => (
              <motion.div
                key={index}
              initial={{ opacity: 1, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-75 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
              <div className="relative bg-gray-900/90 backdrop-blur-sm p-6 rounded-2xl">
                <h4 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-6">
                  {category.title}
                </h4>
                <ul className="space-y-4">
                  {category.items.map((item, idx) => (
                  <motion.li 
                      key={idx}
              initial={{ opacity: 1, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex justify-between items-center border-b border-blue-800/30 pb-2"
                    >
                      <span className="text-blue-200/80">{item.service}</span>
                      <span className="font-bold text-blue-100 whitespace-nowrap mr-4">{item.price}</span>
                  </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
            </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {/* Notes */}
            <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            className="text-sm text-blue-200/70 space-y-2"
          >
                <p>• תעריף קריאת חירום בין השעות 20:00-07:00: תוספת 50%</p>
                <p>• המחיר הסופי ייקבע לאחר בדיקה בשטח</p>
                <p>• אחריות לחצי שנה על פתיחת סתימות</p>
                <p>• אחריות לשנה על התקנות</p>
                <p>• אחריות ל-3 שנים על החלפת צנרת</p>
                <p>• מחיר קריאה מינימלי: 180 ₪</p>
                <p>• תוספת נסיעה מעל 30 ק"מ: 2 ₪ לק"מ</p>
            </motion.div>

          {/* Price Range Box */}
            <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
            <div className="absolute inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-75 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
            <div className="relative bg-gray-900/90 backdrop-blur-sm p-6 rounded-2xl">
              <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-3">
                מחירון ביקור אינסטלטור
              </h3>
              <p className="text-blue-200/70 text-sm mb-6">המחירים משתנים בהתאם לסוג העבודה ומורכבותה</p>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-blue-800/30 pb-2">
                  <span className="text-blue-200/80">ביקור טכנאי + אבחון</span>
                  <span className="font-bold text-blue-100">180-250 ₪</span>
                    </div>
                <div className="flex justify-between items-center border-b border-blue-800/30 pb-2">
                  <span className="text-blue-200/80">פתיחת סתימה</span>
                  <span className="font-bold text-blue-100">250-400 ₪</span>
                    </div>
                <div className="flex justify-between items-center border-b border-blue-800/30 pb-2">
                  <span className="text-blue-200/80">איתור נזילה</span>
                  <span className="font-bold text-blue-100">350-600 ₪</span>
                    </div>
                  </div>

              <div className="mt-6 bg-blue-900/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-100 font-medium">מחיר ממוצע</span>
                  <span className="text-2xl text-blue-100 font-bold">200 ₪</span>
                    </div>
                <div className="relative h-2 bg-blue-800/50 rounded-full overflow-hidden">
          <motion.div
                    className="absolute top-0 left-1/2 h-full w-1/2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"
                  animate={{
                      width: ["30%", "70%", "30%"]
                  }}
                  transition={{
                duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                    </div>
                <div className="flex justify-between mt-2 text-sm text-blue-200/70">
                  <span>150 ₪</span>
                  <span>250 ₪</span>
                  </div>
                </div>

              <div className="flex items-center justify-center gap-2 text-sm text-blue-200/70 mt-6 bg-blue-900/30 py-2 px-4 rounded-lg">
                <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>המחיר נבדק ואומת לאחרונה בחודש אפריל 2026</span>
              </div>
            </div>
          </motion.div>
        </div>
          </motion.div>

      {/* Final CTA Section */}
      <motion.section
        className="relative min-h-[80vh] flex items-center py-24 overflow-hidden"
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
              >
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
                    <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background: "radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.3) 0%, transparent 50%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
            }}
          />
                  </div>

        {/* Floating Elements */}
        <div className="absolute inset-0">
          {Array.from({ length: 30 }).map((_, i) => (
                    <motion.div
                key={i}
                className="absolute w-1 h-1 bg-blue-400/20 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: Math.random() * 2,
                }}
              />
            ))}
                  </div>

        <div className="relative container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Main Content */}
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block"
              >
                <span className="text-sm font-bold px-4 py-2 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                  זמינים 24/7 לכל קריאה
                </span>
              </motion.div>

              <motion.h2
                className="text-5xl md:text-6xl font-bold mt-8 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white"
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                צריכים עזרה?
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                  אנחנו כאן בשבילכם
                </span>
              </motion.h2>
            </div>

            {/* Contact Cards */}
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Phone Card */}
              <motion.div
                className="group relative"
                initial={{ opacity: 1, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-100 transition-all duration-500" />
                <a href="tel:+972524516082" className="relative block">
                  <div className="bg-gray-900/90 backdrop-blur-xl p-8 rounded-2xl h-full border border-white/10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 bg-blue-500/10 rounded-xl">
                        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
            </div>
                    <motion.div
                        className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200"
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      >
                        052-4516082
                    </motion.div>
          </div>
                    <h3 className="text-2xl font-bold text-white mb-4">התקשרו עכשיו</h3>
                    <p className="text-blue-200/80 text-lg">מענה מיידי לכל בעיית אינסטלציה. זמינים 24/7 לקריאות חירום.</p>
                    
                    <div className="mt-6 flex items-center text-blue-300/80">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>הגעה תוך שעה</span>
            </div>
                  </div>
                </a>
          </motion.div>

              {/* WhatsApp Card */}
                    <motion.div
                className="group relative"
                initial={{ opacity: 1, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-100 transition-all duration-500" />
                <a href="https://wa.me/972524516082" className="relative block">
                  <div className="bg-gray-900/90 backdrop-blur-xl p-8 rounded-2xl h-full border border-white/10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="p-3 bg-green-500/10 rounded-xl">
                        <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5.001L2.5 21.5l4.5-.838A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                        </svg>
          </div>
          <motion.div
                        className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-200 to-emerald-200"
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      >
                        WhatsApp
                    </motion.div>
                  </div>
                    <h3 className="text-2xl font-bold text-white mb-4">שלחו הודעה</h3>
                    <p className="text-blue-200/80 text-lg">נחזור אליכם תוך דקות עם הצעת מחיר והכוונה מקצועית.</p>
                    
                    <div className="mt-6 flex items-center text-emerald-300/80">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>מענה מהיר</span>
                </div>
            </div>
                </a>
          </motion.div>
          </div>
        </div>
            </div>
      </motion.section>

      {/* Benefits Section - יתרונות */}
      <section className="py-24 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/50 to-gray-900">
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 30% 50%, rgba(56, 189, 248, 0.2) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)",
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-bold mb-6">
              למה לבחור בי
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white">
                ניסיון של שנים בשטח
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-blue-200/80 mt-8">
              אני אלירן דנינו, ואני עומד אישית מאחורי כל עבודה שאני מבצע
            </p>
            <div className="mt-8">
              <ExpertBadge />
            </div>
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid lg:grid-cols-5 gap-8 mb-12">
            {/* Benefits Grid */}
            <div className="lg:col-span-3 grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "זמינות 24/7",
                  description: "זמין 24 שעות ביממה, 7 ימים בשבוע. מגיע תוך 30 דקות בחירום.",
                  icon: "⚡",
                  gradient: "from-yellow-500 to-orange-500"
                },
                {
                  title: "מחיר הוגן",
                  description: "מחירים שקופים וללא הפתעות. הצעת מחיר מדויקת לפני תחילת העבודה.",
                  icon: "💰",
                  gradient: "from-green-500 to-emerald-500"
                },
                {
                  title: "אחריות מלאה",
                  description: "אחריות על כל עבודה. אם יש בעיה - אני מגיע ומתקן על חשבוני.",
                  icon: "🛡️",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  title: "ציוד מתקדם",
                  description: "עובד עם הציוד המתקדם ביותר בשוק, כולל מצלמה תרמית ומכשור מקצועי.",
                  icon: "🔧",
                  gradient: "from-purple-500 to-pink-500"
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 1, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="group relative"
                  whileHover={{ y: -5 }}
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${benefit.gradient} rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300`} />
                  <div className="relative bg-gray-900/90 backdrop-blur-xl p-6 rounded-2xl h-full border border-white/10">
          <motion.div 
                      className="text-4xl mb-4"
                  animate={{
                        y: [0, -5, 0],
                        rotate: [0, 5, 0],
                  }}
                  transition={{
                        duration: 3,
                    repeat: Infinity,
                        delay: index * 0.2,
                      }}
                    >
                      {benefit.icon}
            </motion.div>
                    <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                    <p className="text-blue-200/80">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Video Section */}
            <motion.div 
              initial={{ opacity: 1, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
              <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10">
              <div className="relative pb-[56.25%] h-0">
                <iframe
                  src="https://www.youtube.com/embed/r7xIaDHOjL8"
                  title="למה לבחור באשף האינסטלציה"
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">צפו בסרטון</h3>
                  <p className="text-blue-200/80">כי מקצועיות, אמינות ושירות מעל הכל - זה לא סתם סלוגן, זו דרך חיים</p>
        </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section - המלצות */}
      <section className="py-24 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/50 to-gray-900">
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 30% 50%, rgba(56, 189, 248, 0.2) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)",
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
                />
              </div>

        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-bold mb-6">
              לקוחות מספרים
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white">
                מה אומרים עליי
              </h2>
              {/* Wrench Animation */}
              <motion.div
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-blue-200/80 mt-8">
              אלפי לקוחות מרוצים ממליצים על השירות המקצועי שלי
            </p>
          </motion.div>

          {/* Reviews Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                name: "יוני יוקנעם ",
                location: "חיפה",
                rating: 5,
                text: "אלירן הגיע בהתראה של רגע ופתר בעיה שהייתה במשך חודשים אינסטלטור של הקבלן בדירה חדשה טען ש- אין בעיה. כל התקשורת והעבודה הייתה בנעימות ובביטחון. כן ירבו!",
                service: "תיקון פיצוץ בצנרת גלויה",
                date: "29 בדצמבר, 2024",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                name: "חני חיפה",
                location: "חיפה",
                rating: 5,
                text: "אלירן היה זמין והגיע באותו יום שנדרש, הצליח לטפל לי בבעיה בצינור בגינה, היה מאוד שירותי ומקצועי, יגבה מחיר טוב והוגן. אני מרוצה מאוד.",
                service: "תיקון נזילה בגינה",
                date: "03 בדצמבר, 2024",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                name: "סיון קרית אתא",
                location: "קרית אתא",
                rating: 5,
                text: "אלירן הגיע מעכשיו לעכשיו, בזמן, נעים, שירותי ואדיב. פתח את הסתימה בכיור ועשה עבודה טובה ומקצועית, אני מרוצה מאוד.",
                service: "פתיחת סתימה בכיור",
                date: "08 באפריל, 2026",
                gradient: "from-blue-500 to-blue-600"
              }
            ].map((review, index) => (
                  <motion.div
                    key={index}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative"
                whileHover={{ y: -5 }}
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${review.gradient} rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300`} />
                <div className="relative bg-gray-900/90 backdrop-blur-xl p-6 rounded-2xl h-full border border-white/10">
                  {/* Rating */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-yellow-400 text-xl">
                      {"★".repeat(review.rating)}
                        </div>
                    <span className="text-blue-200/60 text-sm">{review.date}</span>
            </div>

                  {/* Review Text */}
                  <p className="text-blue-100 mb-6 text-lg leading-relaxed">
                    {review.text}
                  </p>

                  {/* Service Tag */}
                  <div className="mb-6">
                    <span className="inline-block bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full text-sm">
                      {review.service}
                    </span>
            </div>

                  {/* Reviewer Info */}
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold">
                      {review.name.charAt(0)}
            </div>
                    <div className="mr-3">
                      <div className="font-bold text-white">{review.name}</div>
                      <div className="text-blue-200/60 text-sm">{review.location}</div>
                  </div>
                </div>

                  {/* Google Badge */}
                  <div className="absolute top-6 left-6">
                    <svg className="w-6 h-6 text-blue-300/40" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
                    </svg>
                </div>
                            </div>
                  </motion.div>
                ))}
              </div>

          {/* Trustindex Widget */}
          <div className="max-w-[1200px] mx-auto mt-16">
            <Script
              src="https://cdn.trustindex.io/loader.js?473ba4b7410699555b50ea4c53"
              strategy="afterInteractive"
            />
            <div 
              className="trustindex-widget"
              data-src="https://cdn.trustindex.io/loader.js?473ba4b7410699555b50ea4c53"
              data-widget-id="473ba4b7410699555b50ea4c53"
              style={{ width: '100%', height: '350px', overflow: 'hidden' }}
                />
              </div>

          {/* Reviews Stats */}
          <div className="flex justify-between items-center max-w-xl mx-auto mb-12 bg-blue-900/30 rounded-xl p-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-100">782</div>
              <div className="text-blue-200/80 text-sm">המלצות באתר המקצוענים</div>
              </div>
            <div className="text-center">
              <div className="flex items-center text-4xl font-bold text-blue-100">
                4.87
                <span className="text-yellow-400 text-2xl mr-2">★</span>
                        </div>
              <div className="text-blue-200/80 text-sm">דירוג ממוצע</div>
                </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-100">90%</div>
              <div className="text-blue-200/80 text-sm">דירוג 5 כוכבים</div>
            </div>
                </div>

          {/* Rating Distribution */}
          <div className="max-w-xl mx-auto mb-12">
            <div className="space-y-2">
              {[
                { stars: 5, percentage: 90 },
                { stars: 4, percentage: 8 },
                { stars: 3, percentage: 2 },
                { stars: 2, percentage: 0 },
                { stars: 1, percentage: 0 }
              ].map((rating) => (
                <div key={rating.stars} className="flex items-center">
                  <div className="w-16 text-sm text-blue-200/80">{rating.stars} כוכבים</div>
                  <div className="flex-1 h-2 mx-4 bg-blue-900/30 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${rating.percentage}%` }}
                    />
                            </div>
                  <div className="w-12 text-sm text-blue-200/80">{rating.percentage}%</div>
            </div>
                ))}
              </div>
          </div>
        </div>
      </section>

      {/* FAQ & Tips Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/50 to-gray-900">
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 30% 50%, rgba(56, 189, 248, 0.2) 0%, transparent 50%), radial-gradient(circle at 70% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)",
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
            </div>

        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-bold mb-6">
              מידע שימושי
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white">
                שאלות נפוצות וטיפים
              </h2>
              {/* Tool Animation */}
              <motion.div
                initial={{ opacity: 1 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none"
              >
                <div className="relative h-full">
                  <div className="flex items-center justify-center">
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔨</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🛠️</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 1, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-8">שאלות נפוצות</h3>
              {[
                {
                  question: "כמה עולה ביקור אינסטלטור?",
                  answer: "עלות ביקור אינסטלטור מתחילה מ-180 ₪. המחיר הסופי תלוי בסוג העבודה, מורכבותה ומשך הביצוע.",
                  gradient: "from-blue-500 to-cyan-500"
                },
                {
                  question: "האם אתם נותנים אחריות על העבודה?",
                  answer: "כן, אנחנו נותנים אחריות מלאה על כל עבודה. אחריות לחצי שנה על פתיחת סתימות, שנה על התקנות ו-3 שנים על החלפת צנרת.",
                  gradient: "from-purple-500 to-pink-500"
                },
                {
                  question: "מה לעשות במקרה של הצפה?",
                  answer: "סגרו מיד את ברז המים הראשי, נתקו חשמל מהאזור המוצף, והתקשרו אלינו לטיפול מיידי 24/7.",
                  gradient: "from-yellow-500 to-orange-500"
                },
                {
                  question: "כמה זמן לוקח להגיע לקריאת שירות?",
                  answer: "בקריאות חירום אנחנו מגיעים תוך שעה. בקריאות רגילות, ההגעה היא באותו יום או למחרת, בתיאום מראש.",
                  gradient: "from-blue-500 to-blue-600"
                },
                {
                  question: "האם אתם עובדים גם בסופי שבוע וחגים?",
                  answer: "כן, אנחנו זמינים 24/7, כולל סופי שבוע וחגים. בקריאות חירום אנחנו מגיעים בכל שעה.",
                  gradient: "from-blue-500 to-blue-600"
                },
                {
                  question: "איך אני יודע אם יש לי נזילה סמויה?",
                  answer: "סימנים לנזילה סמויה כוללים: עלייה חריגה בחשבון המים, כתמי רטיבות, עובש, וריח של טחב. אנחנו מבצעים בדיקה עם מצלמה תרמית לאיתור מדויק.",
                  gradient: "from-blue-500 to-blue-600"
                },
                {
                  question: "האם אתם מספקים הצעת מחיר מראש?",
                  answer: "כן, לאחר בדיקה ראשונית אנחנו נותנים הצעת מחיר מדויקת וללא הפתעות. המחיר כולל את כל העבודה והחומרים הנדרשים.",
                  gradient: "from-blue-500 to-blue-600"
                },
                {
                  question: "מה כולל שיפוץ חדר אמבטיה?",
                  answer: "שיפוץ כולל: פירוק והריסה, החלפת צנרת, איטום מקצועי, ריצוף וחיפוי, התקנת כלים סניטריים, ועבודות גמר. כל שיפוץ מקבל אחריות ל-3 שנים.",
                  gradient: "from-blue-500 to-blue-600"
                  }
                ].map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 1, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group relative"
                  whileHover={{ y: -5 }}
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${faq.gradient} rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300`} />
                  <div className="relative bg-gray-900/90 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                    <h4 className="text-xl font-bold text-white mb-3">{faq.question}</h4>
                    <p className="text-blue-200/80">{faq.answer}</p>
                        </div>
                  </motion.div>
                ))}
            </motion.div>

            {/* Tips Section */}
          <motion.div
              initial={{ opacity: 1, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-blue-100 mb-8">טיפים לתחזוקה נכונה</h3>
              {[
                  {
                    title: "מניעת סתימות",
                    tips: [
                      "התקינו מסנן שיער באמבטיה",
                      "אל תשליכו שאריות מזון לכיור",
                      "הימנעו מהשלכת מגבונים לאסלה",
                      "בצעו שטיפה עם מים חמים פעם בשבוע"
                    ],
                    icon: "🚰",
                    gradient: "from-blue-500 to-blue-600"
                  },
                  {
                    title: "חיסכון במים",
                    tips: [
                      "התקינו חסכמים בברזים",
                      "תקנו נזילות מיד כשמתגלות",
                      "השתמשו בניאגרה דו-כמותית",
                      "בדקו את מד המים באופן קבוע"
                    ],
                    icon: "💧",
                    gradient: "from-blue-500 to-blue-600"
                  },
                  {
                    title: "תחזוקה שוטפת",
                    tips: [
                      "נקו את המסננים בברזים",
                      "בדקו את הצנרת הגלויה",
                      "בצעו ביקורת תקופתית לדוד",
                      "בדקו אטימות סביב כלים סניטריים"
                    ],
                    icon: "🔧",
                    gradient: "from-blue-500 to-blue-600"
                  },
                  {
                    title: "מניעת נזילות",
                    tips: [
                      "החליפו אטמים בלויים",
                      "בדקו רטיבות מתחת לכיורים",
                      "וודאו תקינות ברזי ניתוק",
                      "בצעו בדיקת לחץ מים תקופתית"
                    ],
                    icon: "🔍",
                    gradient: "from-blue-500 to-blue-600"
                  },
                  {
                    title: "תחזוקת דוד שמש",
                    tips: [
                      "בדקו את תקינות גוף החימום",
                      "נקו את הקולטים באופן קבוע",
                      "וודאו שאין נזילות בחיבורים",
                      "כוונו את הטרמוסטט בהתאם לעונה"
                    ],
                    icon: "☀️",
                    gradient: "from-blue-500 to-blue-600"
                  }
                ].map((tipGroup, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 1, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group relative"
                  whileHover={{ y: -5 }}
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${tipGroup.gradient} rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300`} />
                  <div className="relative bg-gray-900/90 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                    <div className="flex items-center mb-4">
                <motion.span
                        className="text-3xl mr-3"
                  animate={{
                          rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {tipGroup.icon}
                    </motion.span>
                      <h4 className="text-xl font-bold text-white">{tipGroup.title}</h4>
                        </div>
                    <ul className="space-y-2">
                      {tipGroup.tips.map((tip, tipIndex) => (
                  <motion.li
                          key={tipIndex}
              initial={{ opacity: 1, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
                          transition={{ delay: 0.3 + tipIndex * 0.1 }}
                          className="flex items-center text-blue-200/80"
                        >
                          <span className="text-cyan-400 mr-2">•</span>
                          {tip}
                  </motion.li>
                ))}
              </ul>
                            </div>
                  </motion.div>
                ))}
            </motion.div>

          {/* Call to Action Button */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="relative inline-block group">
                <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur-lg opacity-70 group-hover:opacity-100 transition duration-200"
                  animate={{
                  scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
              ease: "easeInOut",
                }}
              />
              <a
                href="tel:+972524516082"
                className="relative block bg-gray-900/90 text-white px-8 py-4 rounded-xl border border-white/10 hover:scale-105 transition duration-200"
              >
                <div className="text-xl font-bold mb-2">לא מצאת תשובה לשאלה שלך?</div>
                <div className="text-blue-200/90">התקשר עכשיו 052-4516082</div>
              </a>
            </div>
          </motion.div>
        </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Header with 3D Effect */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="relative inline-block">
          <motion.div
            animate={{
                  rotateX: [0, 10, 0],
                  rotateY: [0, -10, 0]
            }}
            transition={{
                  duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
                className="relative z-10"
              >
                <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 drop-shadow-[0_0_15px_rgba(56,189,248,0.3)]">
              אזורי שירות
              </h2>
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 blur-xl -z-10" />
              </motion.div>
            </div>
            <p className="text-xl text-blue-200/80 mt-8 max-w-2xl mx-auto">
              מספקים שירותי אינסטלציה מקצועיים בכל אזור חיפה והקריות
            </p>
            <p className="text-lg text-blue-100 mt-4">
              <a href="/leak-detection/service-areas" className="font-bold underline hover:text-white">כל אזורי השירות לאיתור נזילות</a>
              {' · '}
              <a href="/plumbing/areas" className="font-bold underline hover:text-white">כל אזורי השירות לאינסטלציה</a>
            </p>
          </motion.div>

          {/* Interactive Map Layout */}
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Map Visualization */}
              <motion.div
              initial={{ opacity: 1, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="relative h-full rounded-3xl border border-blue-500/10 bg-blue-900/10 backdrop-blur-sm p-8 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.05),transparent_70%)]" />
                <div className="relative h-full flex items-center justify-center">
                    <motion.div
                    className="text-9xl"
                animate={{
                  scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                }}
                transition={{
                      duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                    }}
                  >
                    🗺️
                    </motion.div>
                  </div>
                </div>
          </motion.div>

            {/* Service Areas List */}
            <div className="space-y-6">
              {[
                {
                  title: "איתור נזילה בצפון",
                  areas: [
                    { href: "/leak-detection/service-areas/haifa", text: "איתור נזילות בחיפה" },
                    { href: "/leak-detection/service-areas/krayot", text: "איתור נזילות בקריות" },
                    { href: "/leak-detection/service-areas/kiryat-ata", text: "איתור נזילות בקריית אתא" },
                    { href: "/leak-detection/service-areas/nesher", text: "איתור נזילות בנשר" },
                    { href: "/leak-detection/service-areas/tirat-carmel", text: "איתור נזילות בטירת הכרמל" },
                    { href: "/leak-detection/service-areas/tivon", text: "איתור נזילות בטבעון" },
                    { href: "/leak-detection/service-areas/nahariya", text: "איתור נזילות בנהריה" },
                    { href: "/leak-detection/service-areas/akko", text: "איתור נזילות בעכו" },
                    { href: "/leak-detection/service-areas/yokneam", text: "איתור נזילות ביוקנעם" },
                    { href: "/leak-detection/service-areas/tiberias", text: "איתור נזילות בטבריה" },
                    { href: "/leak-detection/service-areas/ramat-yishai", text: "איתור נזילות ברמת ישי" },
                    { href: "/leak-detection/service-areas/karmiel", text: "איתור נזילות בכרמיאל" },
                    { href: "/leak-detection/service-areas/nof-hagalil", text: "איתור נזילות בנוף הגליל" },
                    { href: "/leak-detection/service-areas/shlomi", text: "איתור נזילות בשלומי" },
                    { href: "/leak-detection/service-areas/maalot", text: "איתור נזילות במעלות" },
                    { href: "/leak-detection/service-areas/afula", text: "איתור נזילות בעפולה" }
                  ],
                  icon: "🔍",
                  color: "from-blue-400 to-blue-600"
                },
                {
                  title: "איתור נזילה במרכז",
                  areas: [
                    { href: "/leak-detection/service-areas/netanya", text: "איתור נזילות בנתניה" },
                    { href: "/leak-detection/service-areas/hadera", text: "איתור נזילות בחדרה" },
                    { href: "/leak-detection/service-areas/caesarea", text: "איתור נזילות בקיסריה" },
                    { href: "/leak-detection/service-areas/herzliya", text: "איתור נזילות בהרצליה" },
                    { href: "/leak-detection/service-areas/tel-aviv", text: "איתור נזילות בתל אביב" },
                    { href: "/leak-detection/service-areas/holon", text: "איתור נזילות בחולון" },
                    { href: "/leak-detection/service-areas/ramat-gan", text: "איתור נזילות ברמת גן" },
                    { href: "/leak-detection/service-areas/givatayim", text: "איתור נזילות בגבעתיים" },
                    { href: "/leak-detection/service-areas/bnei-brak", text: "איתור נזילות בבני ברק" },
                    { href: "/leak-detection/service-areas/hod-hasharon", text: "איתור נזילות בהוד השרון" },
                    { href: "/leak-detection/service-areas/kfar-saba", text: "איתור נזילות בכפר סבא" },
                    { href: "/leak-detection/service-areas/raanana", text: "איתור נזילות ברעננה" }
                  ],
                  icon: "🏙️",
                  color: "from-blue-400 to-blue-600"
                },
                {
                  title: "שירות אינסטלטור",
                  areas: [
                    { href: "/plumbing/areas/haifa", text: "אינסטלטור בחיפה" },
                    { href: "/plumbing/areas/krayot", text: "אינסטלטור בקריות" },
                    { href: "/plumbing/areas/nahariya", text: "אינסטלטור בנהריה" },
                    { href: "/plumbing/areas/akko", text: "אינסטלטור בעכו" },
                    { href: "/plumbing/areas/yokneam", text: "אינסטלטור ביוקנעם" },
                    { href: "/plumbing/areas/nesher", text: "אינסטלטור בנשר" },
                    { href: "/plumbing/areas/tivon", text: "אינסטלטור בטבעון" },
                    { href: "/plumbing/areas/ramat-yishai", text: "אינסטלטור ברמת ישי" },
                    { href: "/plumbing/areas/karmiel", text: "אינסטלטור בכרמיאל" },
                    { href: "/plumbing/areas/tirat-carmel", text: "אינסטלטור בטירת הכרמל" },
                    { href: "/plumbing/areas/maalot", text: "אינסטלטור במעלות" },
                    { href: "/plumbing/areas/shlomi", text: "אינסטלטור בשלומי" },
                    { href: "/plumbing/areas/nof-hagalil", text: "אינסטלטור בנוף הגליל" },
                    { href: "/plumbing/areas/atlit", text: "אינסטלטור בעתלית" }
                  ],
                  icon: "🔧",
                  color: "from-blue-400 to-blue-600"
                }
              ].map((region, index) => (
              <motion.div
                key={index}
                  initial={{ opacity: 1, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${region.color} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500`} />
                  <div className="relative bg-blue-900/10 backdrop-blur-sm border border-blue-500/10 rounded-2xl p-6 transition-transform duration-300 group-hover:translate-x-1">
                    <div className="flex items-center gap-4 mb-4">
                      <motion.span
                        className="text-4xl"
                        animate={{
                          y: [0, -5, 0],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        {region.icon}
                      </motion.span>
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                        {region.title}
                      </h3>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {Array.isArray(region.areas) ? (
                        region.areas.map((area, areaIndex) => (
                          <motion.div
                            key={areaIndex}
                            initial={{ opacity: 1 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + areaIndex * 0.1 }}
                            className="flex items-center gap-2 text-blue-200/90"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                            {typeof area === 'string' ? (
                              area
                            ) : (
                              <a href={area.href} className="hover:text-blue-400 transition-colors">
                                {area.text}
                              </a>
                            )}
                          </motion.div>
                        ))
                      ) : null}
                    </div>
                </div>
              </motion.div>
            ))}
          </div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="relative inline-block group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl opacity-70 group-hover:opacity-100 blur transition duration-300" />
              <div className="relative bg-blue-900/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl border border-blue-500/10">
                <p className="text-lg font-medium text-blue-100">
                  לא מצאת את האזור שלך?
                  <span className="text-blue-300 mr-2">
                    אנחנו מגיעים גם לאזורים נוספים!
                  </span>
                </p>
                  </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="inline-block bg-blue-500/10 text-blue-300 px-6 py-2 rounded-full text-sm font-bold mb-6">
              הסמכות ואישורים
            </div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-white">
                מקצועיות מוכחת
              </h2>
              {/* Wrench Animation */}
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
                      whileInView={{ x: -120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                    <motion.div
                      initial={{ x: 0, y: 40, rotate: 0 }}
                      whileInView={{ x: 120, y: -50, rotate: 90 }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <span className="text-4xl">🔧</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            <p className="text-xl text-blue-200/80 mt-8">
              בעל הסמכות ואישורים רשמיים ממשרד העבודה והתמ"ת
            </p>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "רישיון משרד העבודה",
                description: "רישיון אינסטלטור מוסמך מטעם משרד העבודה",
                icon: "📜",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                title: "ביטוח מקצועי",
                description: "ביטוח צד ג׳ בהיקף של 5 מיליון ₪",
                icon: "🛡️",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                title: "הסמכת איתור נזילות",
                description: "הסמכה לשימוש במצלמה תרמית ואיתור נזילות",
                icon: "🔍",
                gradient: "from-blue-500 to-blue-600"
              },
              {
                title: "תו תקן",
                description: "עבודה לפי תקני מכון התקנים הישראלי",
                icon: "✓",
                gradient: "from-blue-500 to-blue-600"
              }
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 1, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.gradient} rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300`} />
                <div className="relative bg-blue-900/10 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/10">
                  <motion.div
                    className="text-4xl mb-4"
                    animate={{
                      y: [0, -5, 0],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {cert.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                    {cert.title}
                  </h3>
                  <p className="text-blue-200/80 mb-4 text-sm">
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
              <div className="relative bg-blue-900/10 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/10 text-center">
                <div className="text-3xl mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">15+</div>
                <div className="font-bold text-white">שנות ניסיון</div>
                <div className="text-sm text-blue-200/80">בתחום האינסטלציה</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
              <div className="relative bg-blue-900/10 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/10 text-center">
                <div className="text-3xl mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">1000+</div>
                <div className="font-bold text-white">לקוחות מרוצים</div>
                <div className="text-sm text-blue-200/80">ברחבי הארץ</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl opacity-50 group-hover:opacity-100 blur group-hover:blur-md transition-all duration-300" />
              <div className="relative bg-blue-900/10 backdrop-blur-sm p-6 rounded-2xl border border-blue-500/10 text-center">
                <div className="text-3xl mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">100%</div>
                <div className="font-bold text-white">אחריות</div>
                <div className="text-sm text-blue-200/80">על כל עבודה</div>
          </div>
                    </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      {/* ... existing code ... */}
      <Blogcompon />
    </HomeLayout>
    
  );
}
