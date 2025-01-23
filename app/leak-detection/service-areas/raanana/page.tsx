'use client'

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BotAndCall from '@/app/components/BotAndCall';

// SEO Data
const seoData = { 
  title: 'איתור נזילות ברעננה | מומחה לאיתור נזילה ברעננה | אשף האינסטלציה',
  description: 'שירות מקצועי לאיתור נזילות ברעננה והסביבה 24/7 🔍 מומחים באיתור נזילה ברעננה ✓ מצלמה תרמית ✓ ציוד מתקדם ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים',
  keywords: 'איתור נזילות ברעננה, איתור נזילה ברעננה, איתור נזילות מים ברעננה, מאתר נזילות ברעננה, בדיקת נזילות ברעננה, חברה לאיתור נזילות ברעננה, שירות איתור נזילות ברעננה, מומחה לאיתור נזילות ברעננה, איתור נזילות בקירות ברעננה, איתור נזילות מתחת לריצוף ברעננה, מצלמה תרמית ברעננה',
  ogTitle: 'איתור נזילות ברעננה | שירות מקצועי 24/7 | אשף האינסטלציה',
  ogDescription: 'שירות מקצועי לאיתור נזילות ברעננה 🔍 מומחים לאיתור נזילות בקירות ומתחת לריצוף בכל שכונות רעננה. שימוש במצלמה תרמית וציוד מתקדם. הגעה מהירה 24/7.',
  ogImage: 'https://ashaf-d.com/images/raanana-leak-detection.jpg',
  ogUrl: 'https://ashaf-d.com/leak-detection/service-areas/raanana' 
}

export default function Page() {
  const [isScrolled, setIsScrolled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax and scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Smooth spring animation for fluid effect
  const springConfig = { stiffness: 100, damping: 30, mass: 0.5 };
  const scale = useSpring(1, springConfig);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Calculate fluid movement
  const calculateFluidPosition = (x: number, y: number, index: number) => {
    const speed = 0.1;
    const xPos = (mouseX.get() - window.innerWidth / 2) * speed;
    const yPos = (mouseY.get() - window.innerHeight / 2) * speed;
    return {
      x: xPos * (index + 1) * 0.3,
      y: yPos * (index + 1) * 0.3,
    };
  };

  return (
    <>
      <Header isScrolled={isScrolled} />
      <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900">
        {/* Floating Particles */}
        {Array.from({ length: 30 }).map((_, index) => (
          <motion.div
            key={`particle-${index}`}
            className="absolute w-1 h-1 rounded-full bg-blue-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Interactive Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Liquid Bubbles Effect */}
          {Array.from({ length: 25 }).map((_, index) => (
            <motion.div
              key={index}
              className="absolute rounded-full mix-blend-screen filter blur-2xl"
              style={{
                background: `radial-gradient(circle at center, 
                  rgba(59, 130, 246, ${0.4 - index * 0.01}) 0%, 
                  rgba(37, 99, 235, 0) 70%)`,
                width: `${Math.random() * 600 + 300}px`,
                height: `${Math.random() * 600 + 300}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                zIndex: 1
              }}
              animate={{
                x: calculateFluidPosition(mouseX.get(), mouseY.get(), index).x,
                y: calculateFluidPosition(mouseX.get(), mouseY.get(), index).y,
                scale: [1, 1.1, 1],
              }}
              transition={{
                type: "spring",
                stiffness: 60 - index * 2,
                damping: 20 - index * 1,
                mass: 1 + index * 0.1,
                scale: {
                  duration: 4 + index * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
            />
          ))}
        </div>

        {/* Main Content Container */}
        <div className="relative">
          {/* Hero Section with Liquid Effect */}
          <motion.div 
            className="relative min-h-screen flex items-center justify-center px-4"
            style={{ opacity }}
          >
            <div className="absolute inset-0 overflow-hidden">
              {/* Dynamic Waves */}
              <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path
                  d="M0,50 C30,60 70,40 100,50 L100,100 L0,100 Z"
                  fill="rgba(59, 130, 246, 0.15)"
                  animate={{
                    d: [
                      "M0,50 C30,60 70,40 100,50 L100,100 L0,100 Z",
                      "M0,50 C30,40 70,60 100,50 L100,100 L0,100 Z",
                    ]
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 8,
                    ease: "easeInOut",
                  }}
                />
                <motion.path
                  d="M0,60 C20,50 40,70 60,60 C80,50 100,70 100,60 L100,100 L0,100 Z"
                  fill="rgba(59, 130, 246, 0.2)"
                  animate={{
                    d: [
                      "M0,60 C20,50 40,70 60,60 C80,50 100,70 100,60 L100,100 L0,100 Z",
                      "M0,60 C20,70 40,50 60,60 C80,70 100,50 100,60 L100,100 L0,100 Z",
                    ]
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 6,
                    ease: "easeInOut",
                  }}
                />
                <motion.path
                  d="M0,70 C15,65 35,75 50,70 C65,65 85,75 100,70 L100,100 L0,100 Z"
                  fill="rgba(59, 130, 246, 0.25)"
                  animate={{
                    d: [
                      "M0,70 C15,65 35,75 50,70 C65,65 85,75 100,70 L100,100 L0,100 Z",
                      "M0,70 C15,75 35,65 50,70 C65,75 85,65 100,70 L100,100 L0,100 Z",
                    ]
                  }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "mirror",
                    duration: 4,
                    ease: "easeInOut",
                  }}
                />
              </svg>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 max-w-7xl mx-auto text-center">
              {/* Animated Title */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="relative inline-block"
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
                <h1 className="relative text-6xl md:text-8xl font-bold mb-8">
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
                      אינסטלציה
                    </span>
                  </span>
                  <br />
                  <motion.span 
                    className="text-4xl md:text-6xl bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent inline-block"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      backgroundSize: "200% auto",
                    }}
                  >
                    בטכנולוגיה מתקדמת
                  </motion.span>
                </h1>
              </motion.div>

              {/* Floating Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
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
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      delay: index * 0.3,
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100,
                      damping: 15
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      y: -5,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group"
                  >
                    <motion.div 
                      className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"
                      animate={{
                        scale: [1, 1.02, 1],
                        opacity: [0.25, 0.35, 0.25]
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <div className="relative bg-gray-900/80 backdrop-blur-sm rounded-lg p-8 transform transition-all duration-300 group-hover:translate-y-[-2px]">
                      <motion.div 
                        className={`text-5xl mb-4 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent`}
                        animate={{
                          y: [0, -8, 0],
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.2
                        }}
                      >
                        {feature.icon}
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-blue-200/80 mb-4">
                        {feature.description}
                      </p>
                      <motion.div 
                        className="h-1 w-12 mx-auto bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 rounded-full"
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

              {/* CTA Button */}
              <motion.div
                className="mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                <motion.a
                  href="tel:052-4516082"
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
                      <motion.span 
                        className="text-xl text-gray-100 group-hover:text-cyan-200 transition duration-200"
                        animate={{
                          scale: [1, 1.1, 1]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        התקשר עכשיו
                      </motion.span>
                    </span>
                    <span className="text-xl text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">
                      052-4516082
                    </span>
                  </div>
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          {/* Interactive Service Display */}
          <motion.div
            className="relative min-h-screen bg-gradient-to-b from-gray-900 to-blue-900"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ 
              duration: 1,
              type: "spring",
              stiffness: 50,
              damping: 20
            }}
          >
            {/* Section Transition Effect */}
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-900 to-transparent" />
            
            {/* Content */}
            <div className="relative z-10">
              {/* Interactive Service Cards */}
              <div className="container mx-auto px-4 py-20">
                {/* Title with floating effect */}
                <motion.div 
                  className="text-center mb-16 relative"
                  initial={{ opacity: 0 }}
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
                      title: "תיקון נזיל",
                      icon: "🔧",
                      description: "איתור וטיפ מקצועי בנזילות מים בכל מקום",
                      features: ["איתור מדויק", "תיקון מהיר", "מניעת נזקי רטיבות"],
                      gradient: "from-blue-500 to-cyan-500"
                    },
                    {
                      title: "פתיחת סתימ",
                      icon: "💧",
                      description: "פתרון יסודי לכל סוגי הסתימות במערכת האינסטלציה",
                      features: ["ציוד מתקדם", "פתרון מיידי", "מניעת הישנות"],
                      gradient: "from-purple-500 to-pink-500"
                    },
                    {
                      title: "שיפוץ אמבטיה",
                      icon: "🛁",
                      description: "שדרוג והתקנת כלים סניטריים ומערכות אינסטלציה",
                      features: ["תכנון מקצי", "חומרים איכותיים", "אחריות מלאה"],
                      gradient: "from-orange-500 to-red-500"
                    }
                  ].map((service, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 50 }}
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
                        {/* Icon with Floating Effect */}
                        <motion.div
                          className="text-5xl mb-6"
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
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.5 + (i * 0.1) }}
                            >
                              <span className="inline-block w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3" />
                              {feature}
                            </motion.li>
                          ))}
                        </ul>

                        {/* Interactive Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="relative group mt-auto"
                        >
                          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg opacity-75 group-hover:opacity-100 transition blur" />
                          <div className="relative px-6 py-3 bg-gray-900 rounded-lg leading-none">
                            <span className="bg-gradient-to-r from-blue-100 to-cyan-100 bg-clip-text text-transparent">
                              לפרטים נוספ ←
                            </span>
                          </div>
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Interactive Process Timeline */}
                <div className="mt-32 relative">
                  {/* Background Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-3xl blur-3xl"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Timeline Content */}
                  <div className="relative bg-gray-900/50 backdrop-blur-xl rounded-3xl p-12">
                    <h3 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-12">
                      תהליך העבודה שלנו
                    </h3>

                    {/* Timeline Steps */}
                    <div className="grid md:grid-cols-4 gap-8">
                      {[
                        { icon: "📞", title: "יצירת קשר", description: "פנייה מהירה וקבלת מענה מיידי" },
                        { icon: "🔍", title: "אבח", description: "בדיקה מקיפה ואבחון מדויק" },
                        { icon: "⚡", title: "טיפול", description: "פתרון מקצועי ויסודי" },
                        { icon: "✓", title: "בקרת אות", description: "וידוא שביעות רצון ומתן אחריות" }
                      ].map((step, index) => (
                        <motion.div
                          key={index}
                          className="relative text-center"
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.2 }}
                        >
                          {/* Step Number */}
                          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-sm font-bold text-blue-500">
                            {index + 1}
                          </div>

                          {/* Step Icon */}
                          <motion.div
                            className="text-4xl mb-4"
                            animate={{
                              y: [0, -5, 0],
                              rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: index * 0.2,
                            }}
                          >
                            {step.icon}
                          </motion.div>

                          {/* Step Title */}
                          <h4 className="text-xl font-bold text-blue-100 mb-2">
                            {step.title}
                          </h4>

                          {/* Step Description */}
                          <p className="text-blue-200/70">
                            {step.description}
                          </p>

                          {/* Connector Line */}
                          {index < 3 && (
                            <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 transform translate-x-1/2" />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Call to Action Section */}
                <motion.div
                  className="mt-32 text-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-100 to-cyan-100 mb-6">
                    מוכנים להתחיל?
                  </h3>
                  <p className="text-blue-200/80 text-xl mb-8">
                    צוות המומחים שלנו כאן בשבילכם
                  </p>
                  <motion.a
                    href="tel:052-4516082"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative inline-flex group"
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt" />
                    <button className="relative px-8 py-4 bg-gray-900 rounded-full leading-none flex items-center divide-x divide-gray-600">
                      <span className="flex items-center space-x-3">
                        <span className="text-gray-100 group-hover:text-cyan-200 transition duration-200">
                          התקשר עכשיו
                        </span>
                      </span>
                      <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">
                        052-4516082
                      </span>
                    </button>
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
      <BotAndCall />
    </>
  );
}