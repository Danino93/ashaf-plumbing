"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BotAndCall from "../components/BotAndCall";
import ProfessionalDictionary from "../components/milon";
import ServicesSection, { defaultServices, defaultServiceCategories } from "../components/ServicesSection";
import ServiceAreasSection from '../components/ServiceAreasSection';
import PricingSection from '../components/PriceSection';
import PlumberAreas from '../components/plumberareas';
import PlumberServices from '../components/plumberservices';
import PlumberPrice from '../components/plumberprice';
import PlumberGallery from '../components/plumbergallery';

// SEO Schema
const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "שירותי אינסטלציה מקצועיים",
  "provider": {
    "@type": "LocalBusiness",
    "name": "אשף האינסטלציה",
    "image": "URL_TO_YOUR_LOGO",
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "צפון ומרכז הארץ",
      "addressCountry": "IL"
    }
  },
  "areaServed": {
    "@type": "Place",
    "name": "צפון ומרכז ישראל"
  },
  "serviceType": ["תיקון נזילות", "פתיחת סתימות", "שיפוץ חדרי אמבטיה"],
  "availableChannel": {
    "@type": "ServiceChannel",
    "serviceUrl": "URL_TO_YOUR_WEBSITE",
    "servicePhone": "052-4516082"
  }
};

// Testimonials Data
const testimonials = [
  {
    name: "דוד כהן",
    location: "חיפה",
    text: "נתקלתי בבעיית נזילה מורכבת בקיר המטבח. הצוות הגיע תוך שעה, איתר את מקור הנזילה עם מצלמה תרמית ותיקן את הבעיה ביסודיות. העבודה הייתה מקצועית והמחיר הוגן. ממליץ בחום!",
    date: "15.3.2024",
    service: "איתור ותיקון נזילות",
    rating: 5
  },
  {
    name: "מירי לוי",
    location: "קריות",
    text: "ביצעתי שיפוץ מקיף של חדר האמבטיה. העבודה כללה החלפת צנרת, איטום, ריצוף והתקנת כלים סניטריים. התוצאה מדהימה והכל נעשה במקצועיות רבה ובזמנים שסוכמו. מרוצה מאוד!",
    date: "1.3.2024",
    service: "שיפוץ חדרי אמבטיה",
    rating: 5
  },
  {
    name: "יוסי אברהם",
    location: "עכו",
    text: "הזמנתי שירות חירום בשבת בלילה בגלל פיצוץ צינור. תוך 25 דקות הגיע טכנאי מקצועי, טיפל בבעיה ומנע נזק גדול לדירה. השירות היה מעולה והמחיר סביר בהחלט למרות שזה היה בשבת.",
    date: "20.2.2024",
    service: "שירותי חירום",
    rating: 5
  },
  {
    name: "רחל דוידוב",
    location: "כרמיאל",
    text: "התקינו לי דוד שמש חדש כולל קולטים. העבודה בוצעה במקצועיות, עם הסבר מפורט על המערכת והמלצות לתחזוקה. כבר רואה חיסכון משמעותי בחשבון החשמל. שירות אמין ומקצועי!",
    date: "10.2.2024",
    service: "התקנת דודי שמש",
    rating: 5
  }
];

// Service Areas Data
const serviceAreas = [
  "חיפה והקריות",
  "עכו ונהריה",
  "כרמיאל והסביבה",
  "קריית שמונה והגליל העליון",
  "טבריה והסביבה",
  "עפולה והעמקים",
  "נתניה והשרון",
  "תל אביב והמרכז"
];

const servicesKeywords = {
  leakDetection: [
    "מכשור מתקדם לאיתור נזילות",
    "בדיקת נזילות מקצועית",
    "איתור נזילות תת קרקעיות",
    "איתור נזילות בצנרת משותפת",
    "מומחה לאיתור נזילות",
    "שירות איתור נזילות מהיר"
  ],
  plumbing: [
    "שירותי אינסטלציה מקצועיים",
    "תיקון צנרת מים",
    "החלפת צנרת ישנה",
    "התקנת צנרת חדשה",
    "טיפול בקווי ביוב",
    "התקנת מערכות אינסטלציה"
  ],
  renovation: [
    "שיפוץ יחידות דיור",
    "שיפוץ חדרי רחצה",
    "עבודות איטום מקצועיות",
    "שיפוץ מטבחים",
    "החלפת אמבטיה",
    "התקנת מקלחון"
  ],
  waterHeaters: [
    "התקנת דודי שמש",
    "תיקון דודי חשמל",
    "החלפת קולטי שמש",
    "תחזוקת דודי שמש",
    "שדרוג מערכות חימום מים",
    "התקנת דוד בבית משותף"
  ]
};

const pageTitle = "שירותי אינסטלציה מקצועיים | איתור נזילות | שיפוצים | התקנת דודי שמש";
const pageDescription = "פתרונות מקיפים לכל צרכי האינסטלציה: איתור נזילות מתקדם, שיפוץ חדרי אמבטיה, התקנת דודי שמש, טיפול בקווי ביוב ומים";

const expertiseContent = {
  commercialProjects: {
    title: "מומחיות בפרויקטים מסחריים",
    content: [
      "התקנת מערכות אינסטלציה בקניונים",
      "שדרוג תשתיות במבני משרדים",
      "תחזוקת מערכות בבנייני מגורים",
      "פתרונות מים למרכזי מסחר"
    ],
    keywords: [
      "מערכות אינסטלציה לבניינים",
      "החלפת צנרת בבניין משותף",
      "שדרוג מערכות אינסטלציה",
      "תשתיות מים מסחריות"
    ]
  },
  renovationExpertise: {
    title: "התמחות בשיפוצים מורכבים",
    content: [
      "שיפוץ מקיף של חדרי רחצה",
      "חידוש תשתיות בבניינים",
      "עבודות איטום מתקדמות",
      "שדרוג מערכות ישנות"
    ],
    keywords: [
      "שיפוץ יסודי",
      "חידוש תשתיות",
      "שיפוץ מערכות אינסטלציה",
      "שיפוץ חדרי רחצה"
    ]
  },
  professionalArticles: [
    {
      title: "החלפת צנרת בבניין משותף - מדריך מקיף",
      link: "/blog/building-plumbing-replacement",
      tags: ["צנרת בניין", "שיפוץ תשתיות", "החלפת צנרת"]
    },
    {
      title: "שיקום מערכות אינסטלציה במבנים מסחריים",
      link: "/blog/commercial-plumbing-renovation",
      tags: ["מבנים מסחריים", "שיקום תשתיות", "מערכות מים"]
    },
    {
      title: "איטום מקצועי בפרויקטים גדולים",
      link: "/blog/professional-sealing",
      tags: ["איטום מקצועי", "פרויקטים גדולים", "מניעת נזילות"]
    }
  ]
};

export default function Services() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeService, setActiveService] = useState<number>(0);
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);
  const [hoveredAdvantage, setHoveredAdvantage] = useState<number | null>(null);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // SEO Meta Tags
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(servicesSchema);
    document.head.appendChild(script);
    return () => {
      document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const handleScroll = () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        setIsScrolled(window.scrollY > 50);
      }, 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <Header isScrolled={isScrolled} />

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-white/0" />
          {/* Animated Background Patterns */}
          <div className="absolute inset-0">
            {/* Animated Circles */}
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={`circle-${i}`}
                className="absolute rounded-full bg-blue-400/10 backdrop-blur-3xl"
                style={{
                  width: `${300 + i * 200}px`,
                  height: `${300 + i * 200}px`,
                  right: `${-50 - i * 100}px`,
                  top: `${50 + i * 50}px`,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 20 + i * 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

            {/* Floating Icons */}
            {[
              { icon: "🔧", size: "text-2xl" },
              { icon: "💧", size: "text-3xl" },
              { icon: "🚰", size: "text-2xl" },
              { icon: "🏠", size: "text-3xl" },
              { icon: "⚡", size: "text-2xl" },
            ].map((item, i) => (
              <motion.div
                key={`icon-${i}`}
                className={`absolute ${item.size} opacity-20`}
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -50, 0],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{
                  duration: 5 + Math.random() * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {item.icon}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-8 py-3 rounded-full text-sm font-medium mb-8"
            >
              השירותים שלנו
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600"
            >
              שירותי אינסטלציה, איתור נזילות ושיפוצים
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xl text-gray-600 mb-12 leading-relaxed"
            >
              פתרונות מקצועיים ומקיפים לכל צרכי האינסטלציה, איתור נזילות, שיפוצים ומערכות מים מתקדמות
            </motion.p>
          </motion.div>
        </div>
      </motion.section>


      {/* Statistics Section */}
      <div className="relative py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900" />
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
          
          {/* Animated Particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                number: "20+",
                label: "שנות ניסיון",
                description: "ניסיון עשיר בפתרון בעיות אינסטלציה מורכבות",
                icon: "⭐"
              },
              {
                number: "12,000+",
                label: "לקוחות מרוצים",
                description: "המלצות חמות מאלפי לקוחות מרוצים ברחבי הארץ",
                icon: "👥"
              },
              {
                number: "30",
                label: "דקות תגובה ממוצע",
                description: "הגעה מהירה לכל קריאת שירות בחירום",
                icon: "⚡"
              },
              {
                number: "98.7%",
                label: "שביעות רצון",
                description: "אחוז גבוה של לקוחות ממליצים על שירותינו",
                icon: "🌟"
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                {/* Card Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl backdrop-blur-lg transform group-hover:scale-105 transition-all duration-300" />
                
                {/* Glowing Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-20 blur transition-all duration-300" />
                
                {/* Content */}
                <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 100 }}
                    className="text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-200"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-xl font-semibold mb-2 text-white">{stat.label}</div>
                  <div className="text-blue-200 text-sm leading-relaxed">{stat.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Process Timeline */}
      <div className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative">
            {[
              {
                step: 1,
                title: "יצירת קשר",
                description: "צרו איתנו קשר דרך הטלפון או השאירו פרטים באתר",
                icon: "📞"
              },
              {
                step: 2,
                title: "אבחון מקצועי",
                description: "נבצע בדיקה מקיפה של הבעיה ונציע פתרונות",
                icon: "🔍"
              },
              {
                step: 3,
                title: "הצעת מחיר",
                description: "נציע מחיר הוגן ושקוף לפתרון הבעיה",
                icon: "💰"
              },
              {
                step: 4,
                title: "ביצוע העבודה",
                description: "נבצע את העבודה במקצועיות ובמהירות",
                icon: "🛠️"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative flex items-center mb-12"
              >
                <div className="absolute left-0 w-full h-0.5 bg-blue-200"></div>
                <div className="relative z-10 bg-white rounded-full p-4 shadow-xl">
                  <div className="text-3xl">{step.icon}</div>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Carousel */}
      <div className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <AnimatePresence mode="wait">
              {testimonials.map((testimonial, index) => (
                activeTestimonial === index && (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white rounded-2xl p-8 shadow-xl relative"
                  >
                    <div className="absolute top-4 left-4 flex items-center space-x-2">
                      <span className="text-blue-600 text-sm">{testimonial.date}</span>
                      <span className="text-gray-300">|</span>
                      <span className="text-blue-600 text-sm">{testimonial.service}</span>
                    </div>
                    <div className="flex justify-end mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-yellow-400 text-xl">★</span>
                      ))}
                    </div>
                    <div className="text-4xl text-blue-600 mb-4">"</div>
                    <p className="text-xl text-gray-600 mb-6 leading-relaxed">{testimonial.text}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg">
                          {testimonial.name[0]}
                        </div>
                        <div className="mr-4">
                          <div className="font-bold text-gray-800">{testimonial.name}</div>
                          <div className="text-gray-600 flex items-center">
                            <span className="text-blue-500 ml-1">📍</span>
                            {testimonial.location}
                          </div>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-blue-600 hover:text-blue-700"
                        onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                      >
                        <span className="text-2xl">→</span>
                      </motion.button>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Service Areas Map */}
      <div className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold">אזורי שירות</h2>
              <p className="text-xl text-gray-600">
                אנו מספקים שירות מקצועי ומהיר באזור הצפון והמרכז
              </p>
              <ul className="space-y-4">
                {serviceAreas.map((area, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <span className="text-blue-500">•</span>
                    <span>{area}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden">
              {/* Add your map component here */}
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Services */}
      <div className="py-24 bg-gradient-to-br from-red-600 to-red-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="text-6xl mb-8"
            >
              🚨
            </motion.div>
            <h2 className="text-4xl font-bold mb-6">שירותי חירום 24/7</h2>
            <p className="text-xl mb-8">
              נתקלתם בבעיית אינסטלציה דחופה? אנחנו כאן בשבילכם 24 שעות ביממה, 7 ימים בשבוע
            </p>
            <motion.a
              href="tel:052-4516082"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:bg-red-50 transition-all"
            >
              חייגו עכשיו לשירות חירום
            </motion.a>
          </div>
        </div>
      </div>

      {/* Professional Expertise Section */}
      <div className="relative py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 to-indigo-900/90" />
          <div className="absolute inset-0 bg-[url('/images/pattern-bg.png')] opacity-5" />
          
          {/* Animated Shapes */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl opacity-10"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
              opacity: [0.1, 0.15, 0.1]
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400 rounded-full filter blur-3xl opacity-10"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <span className="text-blue-300 text-sm font-semibold tracking-wider uppercase mb-4 block">
                המומחיות שלנו
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                פרויקטים מורכבים ועבודות בקנה מידה גדול
              </h2>
              <p className="text-xl text-blue-100 leading-relaxed">
                ניסיון עשיר בביצוע פרויקטים מאתגרים ומערכות מתקדמות
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "מערכות מסחריות",
                description: "התקנה ותחזוקה של מערכות אינסטלציה מתקדמות בקניונים ומרכזי מסחר",
                icon: "🏢",
                features: [
                  "מערכות אינסטלציה לקניונים",
                  "תשתיות מים למרכזי מסחר",
                  "מערכות ביוב מסחריות",
                  "תחזוקה שוטפת"
                ]
              },
              {
                title: "בנייני מגורים",
                description: "שדרוג והחלפת מערכות אינסטלציה בבניינים רבי קומות",
                icon: "🏗️",
                features: [
                  "החלפת צנרת ראשית",
                  "שדרוג תשתיות מים",
                  "טיפול במערכות ביוב",
                  "התקנת מערכות סינון"
                ]
              },
              {
                title: "פרויקטים מיוחדים",
                description: "ביצוע פרויקטים מורכבים הדורשים מומחיות ייחודית",
                icon: "⚡",
                features: [
                  "מערכות מים מתקדמות",
                  "פתרונות אינסטלציה חכמים",
                  "מערכות חיסכון במים",
                  "פתרונות ירוקים"
                ]
              }
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/15 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl transform group-hover:scale-105 transition-transform duration-300" />
                <div className="relative z-10">
                  <div className="text-4xl mb-6">{category.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-4">{category.title}</h3>
                  <p className="text-blue-100 mb-6 leading-relaxed">{category.description}</p>
                  <ul className="space-y-3">
                    {category.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-blue-200">
                        <span className="text-blue-400 mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-2xl" />
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-400 to-indigo-400 text-white px-8 py-4 rounded-xl font-bold hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                לשיחת ייעוץ על הפרויקט שלכם
              </motion.button>
            </Link>
          </div>
        </div>
      </div>

      {/* Add ServicesSection */}
      <ServicesSection services={defaultServices} serviceCategories={defaultServiceCategories} />
      <ServiceAreasSection />
      <PricingSection />
      <PlumberAreas />
      <PlumberServices />
      <PlumberPrice />
      <PlumberGallery />
      <BotAndCall />
      <ProfessionalDictionary />
      <Footer />
    </div>
  );
}
