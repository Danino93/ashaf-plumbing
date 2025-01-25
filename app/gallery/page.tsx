'use client';

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Header from '../components/Header';
import Image from "next/image";
import BotAndCall from '@/app/components/BotAndCall';
import Footer from '@/app/components/Footer';
import Link from 'next/link';
import ErrorBoundary from '@/app/components/ErrorBoundary';
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout';
import BlogPage from "../components/blog/BlogPage";

// המלצות לקוחות
const testimonials = [
  {
    name: "דני כהן",
    role: "בעל דירה",
    content: "שירות מקצועי ואמין. עבודה נקייה ומסודרת. ממליץ בחום!",
    image: "/images/testimonials/1.jpg",
    rating: 5,
  },
  {
    name: "מיכל לוי",
    role: "מעצבת פנים",
    content: "עובדת איתם כבר שנים, תמיד מקצועיים ואמינים. התוצאות מדברות בעד עצמן.",
    image: "/images/testimonials/2.jpg",
    rating: 5,
  },
  {
    name: "יוסי אברהם",
    role: "קבלן",
    content: "שיתוף פעולה מצוין, עמידה בזמנים ומקצועיות ללא פשרות.",
    image: "/images/testimonials/3.jpg",
    rating: 5,
  },
];

// קטגוריות הגלריה
const categories = [
  {
    id: "all",
    label: "הכל",
    icon: "🏠",
    description: "כל העבודות שלנו במקום אחד",
  },
  {
    id: "plumbing",
    label: "אינור נזילות מכשירים",
    icon: "🔍",
    description: "איתור נזילות מקצועי עם ציוד מתקדם",
  },
  {
    id: "blockages",
    label: "סתימות",
    icon: "🚰",
    description: "פתיחת סתימות מקצועית",
  },
  {
    id: "renovations",
    label: "צבע ושיפוצים",
    icon: "🎨",
    description: "שיפוצים כלליים וצביעה",
  },
  {
    id: "bathrooms",
    label: "שיפוץ חדר מקלחת",
    icon: "🚿",
    description: "שיפוץ מקיף של חדרי אמבטיה",
  },
  {
    id: "maintenance",
    label: "תיקון והתקנת דודים",
    icon: "☀️",
    description: "התקנה ותיקון דודי שמש וחשמל",
  },
  {
    id: "installation",
    label: "אינסטלציה כללית",
    icon: "🔧",
    description: "עבודות אינסטלציה מקצועיות",
  },
  {
    id: "sealing",
    label: "איטום",
    icon: "💧",
    description: "איטום מקצועי נגד רטיבות",
  }
];

// סוגי שירותים
const services = [
  {
    title: "שירותי אינסטלציה",
    description: "פתרונות מקצועיים לכל בעיות האינסטלציה",
    icon: "🔧",
    features: [
      "תיקון נזילות",
      "החלפת צנרת",
      "התקנת כלים סניטריים",
      "פתיחת סתימות",
    ],
    color: "from-blue-400 to-blue-600",
  },
  {
    title: "שיפוץ חדרי אמבטיה",
    description: "שדרוג ועיצוב חדרי אמבטיה",
    icon: "🚿",
    features: [
      "החלפת אמבטיה/מקלחון",
      "חיפוי קירות",
      "ריצוף",
      "אביזרי אמבטיה",
    ],
    color: "from-purple-400 to-purple-600",
  },
  {
    title: "דודי שמש וחשמל",
    description: "התקנה ותחזוקת מערכות חימום מים",
    icon: "☀️",
    features: [
      "התקנת דודי שמש",
      "תיקון דודים",
      "שדרוג מערכות",
      "טיפול תקופתי",
    ],
    color: "from-orange-400 to-orange-600",
  },
];

// פרויקטים לדוגמא
const featuredProjects = [
  {
    title: "שיפוץ דירת יוקרה",
    description: "שיפוץ מקיף הכולל החלפת כל מערכות האינסטלציה",
    image: "/images/projects/luxury-apartment.jpg",
    stats: [
      { label: "שטח", value: "150 מ״ר" },
      { label: "משך", value: "45 ימים" },
      { label: "תקציב", value: "₪200,000" },
    ],
  },
  {
    title: "בניין מגורים",
    description: "החלפת מערכת אינסטלציה מרכזית בבניין",
    image: "/images/projects/residential-building.jpg",
    stats: [
      { label: "דירות", value: "12" },
      { label: "משך", value: "30 ימים" },
      { label: "תקציב", value: "₪150,000" },
    ],
  },
  {
    title: "מתחם מסחרי",
    description: "התקנת מערכת אינסטלציה חדשה במתחם מסחרי",
    image: "/images/projects/commercial.jpg",
    stats: [
      { label: "שטח", value: "500 מ״ר" },
      { label: "משך", value: "60 ימים" },
      { label: "תקציב", value: "₪300,000" },
    ],
  },
];

// תמונות לדוגמא - יש להחליף בתמונות אמיתיות
const galleryItems = [
  // איתור נזילות מכשירים
  {
    id: 1,
    category: "plumbing",
    title: "איתור נזילה מתקדם",
    description: "שימוש במצלמה תרמית לאיתור נזילה נסתרת",
    imageSrc: "/images/gallery/leak-detection-1.jpg",
    isPopular: true,
    beforeAfter: {
      before: "/images/gallery/leak-before-1.jpg",
      after: "/images/gallery/leak-after-1.jpg",
    },
  },
  // סתימות
  {
    id: 2,
    category: "blockages",
    title: "פתיחת סתימה מורכבת",
    description: "שימוש בציוד מתקדם לפתיחת סתימה קשה",
    imageSrc: "/images/gallery/blockage-1.jpg",
    isPopular: true,
  },
  // צבע ושיפוצים
  {
    id: 3,
    category: "renovations",
    title: "שיפוץ דירה מלא",
    description: "שיפוץ כללי כולל צביעה והחלפת תשתיות",
    imageSrc: "/images/gallery/renovation-1.jpg",
    beforeAfter: {
      before: "/images/gallery/renovation-before-1.jpg",
      after: "/images/gallery/renovation-after-1.jpg",
    },
  },
  // שיפוץ חדר מקלחת
  {
    id: 4,
    category: "bathrooms",
    title: "שיפוץ חדר אמבטיה מודרני",
    description: "שיפוץ מקיף כולל החלפת כל האביזרים",
    imageSrc: "/images/gallery/bathroom-1.jpg",
    isPopular: true,
    beforeAfter: {
      before: "/images/gallery/bathroom-before-1.jpg",
      after: "/images/gallery/bathroom-after-1.jpg",
    },
  },
  // תיקון והתקנת דודים
  {
    id: 5,
    category: "maintenance",
    title: "התקנת דוד שמש",
    description: "התקנת מערכת סולארית חדשה",
    imageSrc: "/images/gallery/boiler-1.jpg",
  },
  // אינסטלציה כללית
  {
    id: 6,
    category: "installation",
    title: "החלפת צנרת ראשית",
    description: "החלפת מערכת אינסטלציה מרכזית",
    imageSrc: "/images/gallery/plumbing-main-1.jpg",
    isPopular: true,
  },
  // איטום
  {
    id: 7,
    category: "sealing",
    title: "איטום גג מקצועי",
    description: "איטום גג נגד חדירת מים",
    imageSrc: "/images/gallery/sealing-1.jpg",
    beforeAfter: {
      before: "/images/gallery/sealing-before-1.jpg",
      after: "/images/gallery/sealing-after-1.jpg",
    },
  },
];

// שאלות נפוצות
const faqs = [
  {
    question: "כמה זמן לוקח שיפוץ חדר אמבטיה?",
    answer: "שיפוץ חדר אמבטיה סטנדרטי אורך בין 7-14 ימי עבודה, תלוי בהיקף העבודה והשינויים הנדרשים.",
  },
  {
    question: "האם אתם נותנים אחריות על העבודה?",
    answer: "כן, אנחנו מעניקים אחריות של שנה על כל עבודות האינסטלציה ושלוש שנים על עבודות איטום.",
  },
  {
    question: "האם אתם עובדים בפריסת תשלומים?",
    answer: "כן, אנחנו מציעים אפשרות לפריסת תשלומים נוחה עד 12 תשלומים ללא ריבית.",
  },
  {
    question: "האם אתם עובדים בכל הארץ?",
    answer: "כן, אנחנו מספקים שירות בכל רחבי הארץ, עם דגש על אזור המרכז.",
  },
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);
  const [showBeforeAfter, setShowBeforeAfter] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // אוטומטי להחלפת המלצות
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const filteredItems = selectedCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <ErrorBoundary>
      {/* Background Overlay */}
      <div className={`fixed top-0 left-0 right-0 h-24 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-gradient-to-br from-gray-900/95 via-blue-900/95 to-gray-900/95 backdrop-blur-xl shadow-lg' : 'bg-transparent'
      }`} />
      
      <DarkGradientLayout
        title="גלריית העבודות שלנו"
        subtitle="הצצה לעבודות שלנו"
        description="צפו בתיעוד מקצועי של העבודות האחרונות שלנו"
      >
        <div className="min-h-screen">
          {/* Hero Section - משופר */}
          <motion.section
            ref={heroRef}
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20"
          >
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-white/0" />
              {/* Animated Particles */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
                  animate={{
                    x: [
                      `${Math.random() * 100}%`,
                      `${Math.random() * 100}%`,
                    ],
                    y: [
                      `${Math.random() * 100}%`,
                      `${Math.random() * 100}%`,
                    ],
                  }}
                  transition={{
                    duration: 10 + Math.random() * 10,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
              ))}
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
                  className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6"
                >
                  הצצה לעבודות שלנו
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600"
                >
                  גלריית העבודות שלנו
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="text-xl text-gray-600 mb-12"
                >
                  צפו בתיעוד מקצועי של העבודות האחרונות שלנו
                </motion.p>
                
                {/* Quick Links */}
                <div className="flex flex-wrap justify-center gap-4">
                  {categories.slice(1).map((category) => (
                    <motion.button
                      key={category.id}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(category.id)}
                      className="bg-gray-900/30 backdrop-blur-sm px-6 py-3 rounded-xl font-medium text-gray-300 hover:bg-gray-800/50 hover:text-blue-400 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 border border-blue-500/20"
                    >
                      <span className="text-2xl">{category.icon}</span>
                      <span>{category.label}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.section>

          {/* Featured Projects Section - חדש */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-3xl mx-auto mb-16"
              >
                <h2 className="text-4xl font-bold mb-6 text-gray-100">
                  פרויקטים נבחרים
                </h2>
                <p className="text-xl text-gray-300">
                  הצצה לכמה מהפרויקטים המשמעותיים שביצענו
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-8">
                {featuredProjects.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-900/30 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group border border-blue-500/20"
                  >
                    <div className="relative h-64">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-gray-100">{project.title}</h3>
                      <p className="text-gray-400 mb-4">{project.description}</p>
                      <div className="grid grid-cols-3 gap-4">
                        {project.stats.map((stat, i) => (
                          <div key={i} className="text-center">
                            <div className="text-lg font-bold text-blue-400">{stat.value}</div>
                            <div className="text-sm text-gray-500">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Showcase Gallery - סקשן חדש ומרהיב */}
          <section className="py-32 relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute inset-0 opacity-30">
                {Array.from({ length: 50 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-blue-400 rounded-full"
                    animate={{
                      scale: [1, 2, 1],
                      opacity: [0.2, 0.5, 0.2],
                      x: `${Math.random() * 100}%`,
                      y: `${Math.random() * 100}%`,
                    }}
                    transition={{
                      duration: 5 + Math.random() * 10,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="container mx-auto px-4 relative">
              {/* כותרת הסקשן */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-20"
              >
                <h2 className="text-5xl font-bold text-gray-100 mb-6">
                  הגלריה שלנו
                </h2>
                <p className="text-xl text-gray-300 mb-12">
                  צפו בעבודות המקצועיות שלנו לפי קטגוריות
                </p>

                {/* קטגוריות */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 max-w-6xl mx-auto">
                  {categories.map((category, index) => (
                    <motion.button
                      key={category.id}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`relative p-4 rounded-xl transition-all duration-300 ${
                        selectedCategory === category.id
                          ? "bg-blue-500/20 text-blue-300 border border-blue-500/50"
                          : "bg-gray-900/30 text-gray-300 hover:bg-gray-800/50 hover:text-blue-400 border border-blue-500/20"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-2xl">{category.icon}</span>
                        <span className="text-sm font-medium text-center leading-tight">
                          {category.label}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* תצוגת התמונות המרהיבה */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ scale: 1.05, zIndex: 20 }}
                    className="group relative"
                  >
                    {/* תמונה ראשית */}
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-blue-500/20">
                      <Image
                        src={item.imageSrc}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* אפקט הדרגתי */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* תוכן שמופיע בהובר */}
                      <motion.div
                        initial={false}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      >
                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-blue-200 mb-4">{item.description}</p>
                        
                        {/* כפתור לפני/אחרי */}
                        {item.beforeAfter && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowBeforeAfter(showBeforeAfter === item.id ? null : item.id)}
                            className="self-start px-6 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full text-blue-300 font-medium hover:bg-blue-500/30 transition-colors border border-blue-500/40"
                          >
                            {showBeforeAfter === item.id ? "הסתר לפני/אחרי" : "הצג לפני/אחרי"}
                          </motion.button>
                        )}
                      </motion.div>

                      {/* אפקט לפני/אחרי */}
                      {item.beforeAfter && showBeforeAfter === item.id && (
                        <motion.div
                          initial={{ clipPath: "inset(0 0 0 100%)" }}
                          animate={{ clipPath: "inset(0 0 0 50%)" }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={item.beforeAfter.before}
                            alt="Before"
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-y-0 left-1/2 w-1 bg-white/80" />
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-blue-600">⇄</span>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* תגית פופולרי */}
                    {item.isPopular && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500/80 to-cyan-500/80 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg z-10 backdrop-blur-sm border border-blue-400/50"
                      >
                        פופולרי 🔥
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* הודעה כשאין תמונות בקטגוריה */}
              {filteredItems.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-white py-20"
                >
                  <p className="text-xl">אין תמונות בקטגוריה זו כרגע</p>
                </motion.div>
              )}

              {/* כפתור "צפה בעוד" */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mt-16"
              >
                <Link href="/gallery">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-500/20 backdrop-blur-sm text-blue-300 px-8 py-4 rounded-full font-bold hover:bg-blue-500/30 transition-all border border-blue-500/40 inline-flex items-center gap-2"
                  >
                    <span>צפה בעוד עבודות</span>
                    <span className="text-xl">→</span>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </section>

          {/* Services Section - חדש */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-3xl mx-auto mb-16"
              >
                <h2 className="text-4xl font-bold mb-6 text-gray-100">
                  השירותים שלנו
                </h2>
                <p className="text-xl text-gray-300">
                  מגוון שירותים מקצועיים בתחום האינסטלציה והשיפוצים
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gray-900/30 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all group border border-blue-500/20"
                  >
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.color} text-white flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-gray-100">{service.title}</h3>
                    <p className="text-gray-400 mb-6">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <span className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="w-2 h-2 rounded-full bg-blue-400" />
                          </span>
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section - חדש */}
          <section className="py-20">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-3xl mx-auto mb-16"
              >
                <h2 className="text-4xl font-bold mb-6 text-gray-100">
                  שאלות נפוצות
                </h2>
                <p className="text-xl text-gray-300">
                  התשובות לשאלות הנפוצות ביותר
                </p>
              </motion.div>

              <div className="max-w-3xl mx-auto">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="mb-4"
                  >
                    <button
                      onClick={() => setSelectedFaq(selectedFaq === index ? null : index)}
                      className="w-full bg-gray-900/30 backdrop-blur-sm rounded-2xl p-6 text-right shadow-lg hover:shadow-xl transition-all border border-blue-500/20"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-100">{faq.question}</h3>
                        <motion.span
                          animate={{ rotate: selectedFaq === index ? 180 : 0 }}
                          className="text-2xl text-blue-400"
                        >
                          ↓
                        </motion.span>
                      </div>
                      <AnimatePresence>
                        {selectedFaq === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="mt-4 text-gray-300"
                          >
                            {faq.answer}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact CTA - משופר */}
          <section className="py-20 relative overflow-hidden">
            <div className="absolute inset-0">
              {/* Animated Particles */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
                  animate={{
                    x: [
                      `${Math.random() * 100}%`,
                      `${Math.random() * 100}%`,
                    ],
                    y: [
                      `${Math.random() * 100}%`,
                      `${Math.random() * 100}%`,
                    ],
                  }}
                  transition={{
                    duration: 10 + Math.random() * 10,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
              ))}
            </div>

            <div className="container mx-auto px-4 relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center max-w-3xl mx-auto"
              >
                <h2 className="text-4xl font-bold mb-6 text-white">
                  מעוניינים בשירות מקצועי?
                </h2>
                <p className="text-xl text-blue-100 mb-12">
                  צרו איתנו קשר עכשיו לקבלת ייעוץ והצעת מחיר
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <motion.a
                    href="tel:052-4516082"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                  >
                    <span className="text-2xl">📞</span>
                    <span>052-4516082</span>
                  </motion.a>
                  <Link href="/contact">
                    <motion.span
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-blue-500/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-blue-500/30 transition-all border border-white/20 flex items-center justify-center gap-2"
                    >
                      <span className="text-2xl">✉️</span>
                      <span>צור קשר</span>
                    </motion.span>
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>

          <BotAndCall />
          <BlogPage />
        </div>
      </DarkGradientLayout>
    </ErrorBoundary>
  );
}
