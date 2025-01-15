"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Header from '@/app/components/Header';
import ChatBot from '@/app/components/ChatBot';
import BotAndCall from '@/app/components/BotAndCall';
import Footer from '@/app/components/Footer';
import ServicesSection, { defaultServices, defaultServiceCategories } from '@/app/components/ServicesSection';
import ServiceAreasSection from '@/app/components/ServiceAreasSection';
import PriceSection from '@/app/components/PriceSection';
import Sidebar from '@/app/components/Sidebar';
import LeakDetectionGallery from '@/app/components/LeakDetectionGallery';
export default function LeakDetectionPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedTab, setSelectedTab] = useState('signs');
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('הכל');
  const [scrollProgress, setScrollProgress] = useState(0);

  // יצירת מערך קבוע של נקודות עם מיקומים
  const particles = useRef(Array.from({ length: 10 }).map(() => ({
    top: Math.random() * 100,
    left: Math.random() * 100,
    duration: 3 + Math.random() * 2,
    delay: Math.random() * 2
  })));

  // הוספת useRef לאייקונים
  const floatingIcons = useRef([
    { icon: "🔧", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "💧", size: "text-3xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🚰", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🏠", size: "text-3xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "⚡", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🛠️", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🔎", size: "text-3xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🌊", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "📹", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 }
  ]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setScrollProgress(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // עיפורי SEO
  useEffect(() => {
    // עדכון כותרת הדף
    document.title = 'איתור נזילות מים בצפון והמרכז | מצלמה תרמית לאיתור נזילה | אשף האינסטלציה';
    
    // הוספת meta tags
    const metaTags = [
      { name: 'description', content: 'שירות מקצועי לאיתור נזילות מים בצפון והמרכז. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מכשיר לאיתור נזילה ומצלמה תרמית ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים' },
      { name: 'keywords', content: 'איתור נזילות מים, איתור נזילות בקירות, מכשיר לאיתור נזילה, איתור נזילות במצלמה תרמית, מאתר נזילות, איתור נזילות מתחת לריצוף, בדיקת נזילות מים, איתור נזילות צנרת, איתור נזילות בצפון' },
      { property: 'og:title', content: 'איתור נזילות מים בצפון והמרכז | מכשיר לאיתור נזילה | אשף האינסטלציה' },
      { property: 'og:description', content: 'שירות מקצועי לאיתור נזילות מים באמצעות מכשיר לאיתור נזילה ומצלמה תרמית. מומחים באיתור נזילות בקירות ומתחת לריצוף. הגעה מהירה לכל אזור חיפה והקריות.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'he_IL' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'author', content: 'אשף האינסטלציה' },
      { name: 'geo.region', content: 'IL' },
      { name: 'geo.placename', content: 'Haifa' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#1E40AF' },
      { name: 'mobile-web-app-capable', content: 'yes' },
      { name: 'application-name', content: 'אשף האינסטלציה' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-title', content: 'אשף האינסטלציה - איתור נזילות' },
      { name: 'msapplication-TileColor', content: '#1E40AF' },
      { property: 'og:site_name', content: 'אשף האינסטלציה' },
      { property: 'og:image', content: 'https://ashaf-insta.co.il/images/og-image.jpg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'איתור נזילות מקצועי בצפון והמרכז | מצלמה תרמית' },
      { name: 'twitter:description', content: 'שירות איתור נזילות מקצועי באמצעות מצלמה תרמית. מומחים עם 20 שנות ניסיון וציוד מתקדם.' },
      { name: 'twitter:image', content: 'https://ashaf-insta.co.il/images/twitter-image.jpg' }
    ];

    metaTags.forEach(tag => {
      let meta = document.createElement('meta');
      Object.entries(tag).forEach(([key, value]) => {
        meta.setAttribute(key, value);
      });
      document.head.appendChild(meta);
    });

    // הוספת Schema.org JSON-LD
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      'name': 'אשף האינסטלציה - איתור נזילות',
      'image': 'https://ashaf-insta.co.il/images/logo.png',
      '@id': 'https://ashaf-insta.co.il/leak-detection',
      'url': 'https://ashaf-insta.co.il/leak-detection',
      'telephone': '052-4516082',
      'priceRange': '₪₪₪',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'חיפה והקריות',
        'addressLocality': 'חיפה',
        'postalCode': '3296000',
        'addressCountry': 'IL'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': 32.794044,
        'longitude': 34.989571
      },
      'openingHoursSpecification': {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': [
          'Sunday',
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday'
        ],
        'opens': '00:00',
        'closes': '23:59'
      },
      'sameAs': [
        'https://www.facebook.com/ashaf.insta',
        'https://www.instagram.com/ashaf.insta'
      ],
      'description': 'שירות איתור נזילות מקצועי בצפון והמרכז. מומחים באיתור נזילות ללא הרס באמצעות מצלמה תרמית.',
      'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'שירותי איתור נזילות',
        'itemListElement': [
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'איתור נזילות במצלמה תרמית',
              'description': 'איתור מדויק של נזילות באמצעות מצלמה תרמית FLIR מתקדמת'
            }
          },
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'איתור נזילות ללא הרס',
              'description': 'איתור נזילות מקצועי ללא צורך בהרס המבנה'
            }
          }
        ]
      }
    };

    const scriptTag = document.createElement('script');
    scriptTag.type = 'application/ld+json';
    scriptTag.text = JSON.stringify(schema);
    document.head.appendChild(scriptTag);

    return () => {
      metaTags.forEach(tag => {
        const selector = Object.entries(tag)
          .map(([key, value]) => `[${key}="${value}"]`)
          .join('');
        const element = document.querySelector(`meta${selector}`);
        if (element) element.remove();
      });
      document.querySelector('script[type="application/ld+json"]')?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <Header isScrolled={isScrolled} />
      <ChatBot />

      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
          <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
          
          {/* Animated Particles */}
          {particles.current.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-200 rounded-full"
              style={{
                top: `${particle.top}%`,
                left: `${particle.left}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "linear"
              }}
            />
          ))}

          {/* Animated Circles */}
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={`circle-${i}`}
              className="absolute rounded-full bg-blue-400/10 backdrop-blur-3xl"
              style={{
                width: `${200 + i * 100}px`,
                height: `${200 + i * 100}px`,
                right: `${-50 - i * 50}px`,
                top: `${20 + i * 30}px`,
              }}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 15 + i * 5,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop"
              }}
            />
          ))}

          {/* Floating Icons - שמירה על האייקונים הקיימים */}
          {floatingIcons.current.map((item, i) => (
            <motion.div
              key={`icon-${i}`}
              className={`absolute ${item.size} opacity-20`}
              style={{
                top: `${item.top}%`,
                left: `${item.left}%`,
              }}
              animate={{
                y: [0, -50, 0],
                opacity: [0.2, 0.3, 0.2],
              }}
              transition={{
                duration: item.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {item.icon}
            </motion.div>
          ))}

          {/* Additional Floating Particles - שמירה על החלקיקים הקיימים */}
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
              initial={{
                x: `${Math.random() * 100}%`,
                y: `${Math.random() * 100}%`,
              }}
              animate={{
                y: ["-20%", "120%"],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}

          {/* Animated Water Drop Effect - שמירה על אפקט הטיפות */}
          <motion.div
            animate={{
              y: [0, 20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-500/20"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between">
              <div className="w-full lg:w-1/2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-white mb-6 cursor-pointer"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="inline-block w-2 h-2 bg-green-500 rounded-full"
                    />
                    זמינים 24/7 לקריאות חירום
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
                  >
                    איתור נזילות מים
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                      className="block text-3xl md:text-4xl text-blue-200 mt-2"
                    >
                      מומחים לאיתור נזילות בקירות ומתחת לריצוף
                    </motion.span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-xl text-blue-100 mb-8 leading-relaxed"
                  >
                    שירות מקצועי לאיתור נזילות מים באמצעות מכשיר לאיתור נזילה ומצלמה תרמית. 
                    צוות מומחים עם 20+ שנות ניסיון, הגעה מהירה תוך 30 דקות ומחירים הוגנים.
                  </motion.p>

                  <div className="flex flex-wrap gap-4">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="tel:052-4516082"
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-xl font-bold transition-all inline-flex items-center gap-2 shadow-lg hover:shadow-blue-500/50"
                    >
                      <motion.svg
                        animate={{ rotate: [0, 15, -15, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </motion.svg>
                      קריאת חירום - 052-4516082
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#prices"
                      className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border border-white/20"
                    >
                      צפו במחירון
                    </motion.a>
                  </div>
                </motion.div>
              </div>

              {/* Hero Image with Advanced Animation */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="hidden lg:block w-full lg:w-1/2 pl-8"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="aspect-[4/3] relative"
                  >
                    <Image
                      src="/images/thermal-imaging.jpg"
                      alt="איתור נזילות באמצעות מצלמה תרמית"
                      fill
                      className="object-cover"
                      priority
                    />
                    {/* Animated Overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.4, 0.6, 0.4] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-transparent"
                    />
                  </motion.div>

                  {/* Equipment Details with Animation */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6"
                  >
                    <h3 className="text-white font-bold mb-2">
                      מצלמה תרמית FLIR E96
                    </h3>
                    <p className="text-blue-200 text-sm">
                      טכנולוגיה מתקדמת לאיתור נזילות בדיוק של 0.05°C
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* New Expert Section */}
      <section className="relative -mt-16 z-20 pb-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            {/* Floating Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-24 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">98%</div>
                    <div className="text-blue-100">דיוק איתור נזילות</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">30</div>
                    <div className="text-green-100">דקות זמן הגעה</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-lg">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-3xl font-bold mb-1">20+</div>
                    <div className="text-purple-100">שנות ניסיון</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Text Content */}
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-center max-w-3xl mx-auto mb-8"
                >
                  <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                    שירות מקצועי 24/7
                  </div>
                  <div className="relative">
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                      איתור נזילות מקצועי בצפון ובמרכז
                    </h2>
                    {/* Tool Animation */}
                    <motion.div
                      initial={{ opacity: 0 }}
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
                  <p className="text-xl text-gray-600 mt-8">
                     המומחים שלך לבית יבש ובטוח - עם ניסיון של למעלה מ-20 שנה
                  </p>
                </motion.div>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                  אנו מתמחים באיתור נזילות מים בצפון והמרכז, עם דגש מיוחד על שימוש במכשור לאיתור נזילה והצלחה מירבית מתקדמת. הצוות המקצועי שלנו מפעיל שירות מהיר ואמין הכולל איתור נזילות בקירות ואיתור נזילות בצנרת מתחת לריצוף.
                  כחברה מובילה בתחום, אנו מציעים מגוון שירותים מקצועיים כולל בדיקת נזילות מים מקיפה, איתור נזילות בצמ"ה תרמית, ואיתור נזילות בצנרת. השירות שלנו מתאפיין במקצועיות, זמינות 24/7, ומחירים הוגנים.                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                  המעבדה הנדיית שלנו עם הטכנולוגיה המתקדמת כוללת מכשור מתקדם לאיתור נזילות סמויות, צילום תרמי לזיהוי רטיבות, ומערכות גילוי אלקטרוניות מדויקות. כל אלה מאפשרים לנו לאתר במדויק את מקור הנזילה ולחסוך ללקוחותינו זמן וכסף.
                  הניסיון הרב שצברנו בתחום מאפשר לנו להתמודד בהצלחה עם כל סוגי הנזילות, בין אם מדובר בנזילות מים בצנרת הביתית, איתור נזילות בגג, או טיפול בנזילות מורכבות במערכות מים מסחריות. אנו מבטיחים פתרון מהיר, מקצועי ויסודי לכל בעיית נזילה.                  </p>
                </div>

                {/* Interactive Feature List */}
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      title: "איתור נזילות מים",
                      description: "איתור מדויק של נזילות בצנרת המים",
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                      )
                    },
                    {
                      title: "איתור נזילות בקירות",
                      description: "זיהוי נזילות סמויות ללא הרס",
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      )
                    },
                    {
                      title: "איתור נזילות גז",
                      description: "בדיקות בטיחות ואיתור דליפות",
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      )
                    },
                    {
                      title: "איתור נזילות תת רצפתי",
                      description: "איתור וטיפול בנזילות מתחת לריצוף",
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                      )
                    }
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-blue-50 rounded-xl p-4 hover:bg-blue-100 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-blue-500 rounded-lg text-white group-hover:bg-blue-600 transition-colors">
                          {feature.icon}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>מוסמך משרד העבודה</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                    <span>דירוג 5 כוכבים</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span>אחריות מלאה</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Interactive Elements */}
              <div className="relative">
                {/* Main Image with Thermal Overlay */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src="/images/thermal-imaging.jpg"
                      alt="איתור נזילות באמצעות מצלמה תרמית"
                      fill
                      className="object-cover"
                    />
                    {/* Thermal Overlay Effect */}
                    <motion.div
                      animate={{
                        opacity: [0.3, 0.7, 0.3],
                        background: [
                          'linear-gradient(45deg, rgba(59,130,246,0.5) 0%, rgba(147,51,234,0.5) 100%)',
                          'linear-gradient(45deg, rgba(147,51,234,0.5) 0%, rgba(59,130,246,0.5) 100%)',
                          'linear-gradient(45deg, rgba(59,130,246,0.5) 0%, rgba(147,51,234,0.5) 100%)'
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute inset-0"
                    />
                  </div>

                  {/* Floating Info Cards */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="absolute bottom-4 left-4 right-4"
                  >
                    <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-blue-500 rounded-lg text-white">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">מצלמה תרמית FLIR E96</h4>
                          <p className="text-sm text-gray-600">דיוק של 0.05°C בזיהוי הבדלי טמפרטורה</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Floating Technology Cards */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                  className="absolute -right-8 top-1/4 bg-white rounded-xl p-4 shadow-lg max-w-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">טכנולוגיה מתקדמת</h4>
                      <p className="text-sm text-gray-600">איתור נזילות ללא הרס</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="absolute -left-8 bottom-1/4 bg-white rounded-xl p-4 shadow-lg max-w-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500 rounded-lg text-white">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">אחריות מלאה</h4>
                      <p className="text-sm text-gray-600">100% הצלחה באיתור</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className="sticky top-28 bg-white/80 backdrop-blur-md z-30 border-b border-gray-100 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-2 p-2">
            {[
              { id: 'signs', label: 'זיהוי נזילות', href: '#signs' },
              { id: 'process', label: 'תהליך העבודה', href: '#process' },
              { id: 'tech', label: 'טכנולוגיה', href: '#tech' },
              { id: 'services', label: 'השירותים שלנו', href: '#services' },
              { id: 'prices', label: 'מחירון', href: '#prices' },
              { id: 'gallery', label: 'גלריית עבודות', href: '#gallery' },
              { id: 'success-stories', label: 'סיפורי הצלחה', href: '#success-stories' },
              { id: 'areas', label: 'אזורי שירות', href: '#areas' },
              { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
              { id: 'contact', label: 'צור קשר', href: '#contact' }
            ].map((tab) => (
              <a
                key={tab.id}
                href={tab.href}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedTab === tab.id
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
        {/* Progress Bar */}
        {isScrolled && (
          <div className="h-1 bg-gray-100 w-full">
            <motion.div
              className="h-full bg-blue-500"
              style={{
                width: `${scrollProgress}%`
              }}
              initial={{ width: "0%" }}
              animate={{ width: `${scrollProgress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        )}
      </div>

      {/* Main Content */}
      <section className="py-16">
        className="container mx-auto px-4"
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-2">
              {/* Expert Content Section */}
              <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  איתור נזילות מקצועי בצפון והמרכז - המומחים המובילים בתחום
                </h2>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">

                  הניסיון המקצועי שלנו מקיף מגוון רחב של מקרים, החל מטיפול בנזילות בצנרת ביתית, דרך איתור נזילות בגגות, ועד לפתרון בעיות מורכבות במערכות מים מסחריות. בכל מקרה, אנו מתחייבים לספק מענה מקצועי, זמין 24/7, במחירים הוגנים ובליווי שירות אדיב ואישי.                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    כחברה מובילה בתחום איתור הנזילות, אנו מציעים פתרונות מקיפים הכוללים איתור נזילות במצלמה תרמית, איתור נזילות ללא הרס, ואיתור נזילות בצנרת תת קרקעית. השירות שלנו מתאפיין במקצועיות, זמינות 24/7, ומחירים הוגנים.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6 my-8">
                    <div className="bg-blue-50 rounded-xl p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">שירותי איתור נזילות:</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>איתור נזילות מים בצנרת</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>איתור נזילות בקירות</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>איתור נזילות גתחת לריצוף</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-green-50 rounded-xl p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-4">היתרונות שלנו:</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>מצשיר מקצועי לאיתור נזילה</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>מחירים הוגנים ושקופים</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>זמינות 24/7 לקיאות חירום</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>בדיקת נזילות מים מקיפה</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">למה לבחור בנו?</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                    כמומחה עצמאי, אני מלווה אישית כל פרויקט מתחילתו ועד סופו, מספק שירות 24/7 עם הגעה מהירה במקרי חירום, ומתחייב למחיר הוגן וקבוע מראש - בלי הפתעות. המחויבות האישית שלי לאיכות ולמקצועיות באה לידי ביטוי בציוני שביעות רצון גבוהים ובהמלצות החמות של מאות לקוחות מרוצים.                    </p>
                  </div>
                </div>
              </div>
              {/* Important Notice */}
              <div className="bg-yellow-50 border-r-4 border-yellow-500 p-6 rounded-lg mb-8">
                <h2 className="text-xl font-bold text-yellow-900 mb-3">
                  חשוב לדעת!
                </h2>
                <p className="text-yellow-800">
                  על פי נתוני רשות המים, נזילה סמויה ממוצעת מבזבזת כ-90 ליטר מים ביום.
                  איתור וטיפול מהיר בנזילה יכול לחסוך אלפי שקלים בחשבון המים ולמנוע נזקים חמורים למבנה.
                </p>
              </div>

              {/* Main Content Sections */}
              <div className="space-y-12">
                {/* סימני נזילה */}
                <article id="signs" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="text-center max-w-3xl mx-auto mb-16"
                    >
                      <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                        מדריך מקצועי
                      </div>
                      <div className="relative">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">
                          איך מזהים נזילה סמויה?
                        </h2>
                        {/* Magnifying Glass Animation */}
                        <motion.div
                          initial={{ opacity: 0 }}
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
                                <span className="text-4xl">🔍</span>
                              </motion.div>
                              <motion.div
                                initial={{ x: 0, y: 40, scale: 1 }}
                                whileInView={{ x: 120, y: -50, scale: 1.2 }}
                                viewport={{ once: false }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                              >
                                <span className="text-4xl">🔧</span>
                              </motion.div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                      <p className="text-xl text-gray-600 mt-8">
                        המדריך המקיף לזיהוי נזילות סמויות בבית
                      </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      {[
                        {
                          title: "סימנים ויזואליים",
                          items: [
                            "כתמי טיבות על הקירות",
                            "התנפחות או התקלפות צבע",
                            "סדקים בקירות או ברצפה",
                            "עובש או פטריות",
                            "שינוי בצבע הקיר או הרצפה"
                          ]
                        },
                        {
                          title: "סימנים נוספים",
                          items: [
                            "חשבון מים גבוה במיוחד",
                            "ירידה בלחץ המים",
                            "רעשים חריגים בצנרת",
                            "רטיבות בלתי מוסברת"
                          ]
                        }
                      ].map((category, index) => (
                        <div key={index} className="bg-blue-50 p-6 rounded-xl">
                          <h3 className="text-xl font-bold text-gray-900 mb-4">
                            {category.title}
                          </h3>
                          <ul className="space-y-3">
                            {category.items.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-gray-700">
                                <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Quick Tips Box */}
                    <div className="bg-gray-50 rounded-xl p-6 mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        בדיקה מהיה לזיהוי נזילה
                      </h3>
                      <ol className="space-y-4">
                        <li className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            1
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">סגירת ברזים</h4>
                            <p className="text-gray-600">סגרו את כל הברזים בבית ואת המכשירים שצורכים מים</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            2
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">בדיקת מד המים</h4>
                            <p className="text-gray-600">צפו במד המים במשך כ-30 דקות. אם הוא ממשיך להסתובב, כנראה שיש נזילה</p>
                          </div>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            3
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">בדיקה ויזואלית</h4>
                            <p className="text-gray-600">חפשו סימני רטיבות, עובש או שינויי צבע בקירות וברצפה</p>
                          </div>
                        </li>
                      </ol>
                    </div>

                    {/* Statistics Box */}
                    <div className="relative overflow-hidden rounded-xl">
                      {/* Dynamic Background */}
                      <div className="absolute inset-0">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />
                        <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-5" />
                        
                        {/* Animated Particles */}
                        {particles.current.map((particle, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-blue-200 rounded-full"
                            style={{
                              top: `${particle.top}%`,
                              left: `${particle.left}%`,
                            }}
                            animate={{
                              y: [0, -50, 0],
                              opacity: [0, 1, 0],
                            }}
                            transition={{
                              duration: particle.duration,
                              repeat: Infinity,
                              delay: particle.delay,
                              ease: "linear"
                            }}
                          />
                        ))}

                        {/* Animated Circles */}
                        {Array.from({ length: 3 }).map((_, i) => (
                          <motion.div
                            key={`circle-${i}`}
                            className="absolute rounded-full bg-blue-400/10 backdrop-blur-3xl"
                            style={{
                              width: `${200 + i * 100}px`,
                              height: `${200 + i * 100}px`,
                              right: `${-50 - i * 50}px`,
                              top: `${20 + i * 30}px`,
                            }}
                            animate={{
                              scale: [1, 1.2, 1],
                              rotate: [0, 180, 360],
                            }}
                            transition={{
                              duration: 15 + i * 5,
                              repeat: Infinity,
                              ease: "linear",
                              repeatType: "loop"
                            }}
                          />
                        ))}
                      </div>

                      {/* Content */}
                      <div className="relative p-8">
                        <h3 className="text-2xl font-bold text-white mb-6">
                          נתונים על נזקי נזילות
                        </h3>
                        <div className="grid sm:grid-cols-3 gap-6">
                          {[
                            {
                              value: "90",
                              unit: "ליטר",
                              description: "בזבוז מים יומי מנזילה ממוצעת"
                            },
                            {
                              value: "35%",
                              unit: "",
                              description: "מהבתים סובלים מנזילות סמויות"
                            },
                            {
                              value: "12,000",
                              unit: "₪",
                              description: "נזק ממוצע מזילה לא מטופלת"
                            }
                          ].map((stat, index) => (
                            <div key={index} className="text-center">
                              <div className="text-3xl font-bold mb-2 text-white">
                                {stat.value}
                                <span className="text-blue-300 text-xl">{stat.unit}</span>
                              </div>
                              <p className="text-blue-100 text-sm">{stat.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                {/* תהליך העבודה */}
                <article id="process" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="text-center max-w-3xl mx-auto mb-16"
                    >
                      <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                        שיטת העבודה שלנו
                      </div>
                      <div className="relative">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">
                          תהליך איתור נזילות מקצועי
                        </h2>
                        {/* Process Animation */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: false }}
                          className="absolute top-0 left-0 right-0 bottom-0"
                        >
                          <div className="relative h-full">
                            <div className="flex items-center justify-center">
                              <motion.div
                                initial={{ x: 0, y: 40, rotate: 0 }}
                                whileInView={{ x: -120, y: -50, rotate: 360 }}
                                viewport={{ once: false }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                              >
                                <span className="text-4xl">⚙️</span>
                              </motion.div>
                              <motion.div
                                initial={{ x: 0, y: 40, rotate: 0 }}
                                whileInView={{ x: 120, y: -50, rotate: -360 }}
                                viewport={{ once: false }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                              >
                                <span className="text-4xl">⚙️</span>
                              </motion.div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                      <p className="text-xl text-gray-600 mt-8">
                        תהליך עבודה מובנה ומקצועי לאיתור מדויק של כל נזילה
                      </p>
                    </motion.div>

                    <div className="space-y-8">
                      {[
                        {
                          step: "1",
                          title: "אבחון ראשוני",
                          content: "סקירה מקיפה של האזור החשוד וביצוע בדיקות ראשוניות לאיתור מקור הנזילה",
                          details: [
                            "בדיקת לחץ מים",
                            "סקירה ויזואלית",
                            "תשאול מקיף",
                            "בדיקת היסטוריי תקלות"
                          ]
                        },
                        {
                          step: "2",
                          title: "סריקה תרמית מתקדמת",
                          content: "שימוש במצלמה תרמית FLIR מתקדמת לאיתור מדויק של נקודות הנזילה",
                          details: [
                            "זיהוי הבדלי טמפרטורה",
                            "מיפוי מדויק של הנזילה",
                            "צילום תרמי מקיף",
                            "ניתוח דיגיטלי מתקדם"
                          ]
                        },
                        {
                          step: "3",
                          title: "איתו וסימון",
                          content: "סימון מדויק של מיקום הנזילה וקביעת דרכי הטיפול האופטימליות",
                          details: [
                            "סימון פיזי של הנזילה",
                            "תיעוד מפורט",
                            "הערכת נזקים",
                            "המלצות לתיקון"
                          ]
                        },
                        {
                          step: "4",
                          title: "דוח מפורט והמלצות",
                          content: "הכנת דוח מקיף הכולל ממצאים, תמונות תרמיות והמלצות לטיפול",
                          details: [
                            "תיעוד מצולם",
                            "המלצות מפרטות",
                            "הערכת עלויות",
                            "אפשרויות תיקון"
                          ]
                        }
                      ].map((phase, index) => (
                        <div key={index} className="flex gap-6">
                          <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                            {phase.step}
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{phase.title}</h3>
                            <p className="text-gray-600 mb-4">{phase.content}</p>
                            <div className="grid sm:grid-cols-2 gap-3">
                              {phase.details.map((detail, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-gray-700">
                                  <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  {detail}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
                   {/* Prevention Guide Section */}
                <article className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
                  <div className="p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      viewport={{ once: true }}
                      className="text-center mb-12"
                    >
                      <h2 className="text-4xl font-bold text-gray-900 mb-4">מדריך מקצועי למניעת נזקי נזילות</h2>
                      <p className="text-xl text-gray-600">כל מה שצריך לדעת כדי למנוע נזקי נזילות ולשמור על הבית שלכם</p>
                    </motion.div>

                    <div className="max-w-4xl mx-auto">
                      {/* Interactive Checklist */}
                      <div className="bg-blue-50 rounded-2xl p-8 mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">צ׳ק-ליסט לבדיקה עצמית</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <h4 className="font-bold text-gray-900">בדיקות יומיות</h4>
                            <ul className="space-y-3">
                              <li className="flex items-center gap-3">
                                <div className="w-6 h-6 border-2 border-blue-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors">
                                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <span className="text-gray-700">בדיקת לחץ מים</span>
                              </li>
                              <li className="flex items-center gap-3">
                                <div className="w-6 h-6 border-2 border-blue-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors">
                                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <span className="text-gray-700">סימני רטיבות בקירות</span>
                              </li>
                              <li className="flex items-center gap-3">
                                <div className="w-6 h-6 border-2 border-blue-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors">
                                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <span className="text-gray-700">רעשים חריגים בצנרת</span>
                              </li>
                            </ul>
                          </div>
                          <div className="space-y-4">
                            <h4 className="font-bold text-gray-900">בדיקות שבועיות</h4>
                            <ul className="space-y-3">
                              <li className="flex items-center gap-3">
                                <div className="w-6 h-6 border-2 border-blue-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors">
                                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <span className="text-gray-700">קריאת מד מים</span>
                              </li>
                              <li className="flex items-center gap-3">
                                <div className="w-6 h-6 border-2 border-blue-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors">
                                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <span className="text-gray-700">בדיקת צנרת גלויה</span>
                              </li>
                              <li className="flex items-center gap-3">
                                <div className="w-6 h-6 border-2 border-blue-500 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors">
                                  <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <span className="text-gray-700">בדיקת איטום</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Tips Section */}
                      <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">טיפים חשובים למניעת נזילות</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="font-bold text-gray-900 mb-4">תחזוקה שוטפת</h4>
                            <ul className="space-y-3">
                              <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-gray-700">בדיקת אטמים וברזים אחת לחודש</span>
                              </li>
                              <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-gray-700">ניקוי קבוע של מסנני מים</span>
                              </li>
                              <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="text-gray-700">בדיקת איטום חלונות ודלתות</span>
                              </li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-4">סימנים מחשידים</h4>
                            <ul className="space-y-3">
                              <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <span className="text-gray-700">כתמי רטיבות או עובש</span>
                              </li>
                              <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <span className="text-gray-700">ירידה בלחץ המים</span>
                              </li>
                              <li className="flex items-start gap-3">
                                <svg className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                <span className="text-gray-700">חשבון מים גבוה מהרגיל</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                {/* Preventive Maintenance Section */}
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">תחזוקה מונעת - המפתח למניעת נזקי נזילות</h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4">פעולות תחזוקה תקופתיות</h4>
                      <div className="space-y-4">
                        <div className="bg-white rounded-xl p-4 shadow">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-blue-600 font-bold">1</span>
                            </div>
                            <h5 className="font-bold text-gray-900">בדיקת צנרת</h5>
                          </div>
                          <p className="text-gray-600">בדיקה חודשית של צנרת גלויה לאיתור סדקים, חלודה או טפטופים</p>
                        </div>
                        <div className="bg-white rounded-xl p-4 shadow">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-blue-600 font-bold">2</span>
                            </div>
                            <h5 className="font-bold text-gray-900">ניקוי מרזבים</h5>
                          </div>
                          <p className="text-gray-600">ניקוי רבעוני של מרזבים ומרזבי גשם למניעת הצטברות לכלוך וסתימות</p>
                        </div>
                        <div className="bg-white rounded-xl p-4 shadow">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-blue-600 font-bold">3</span>
                            </div>
                            <h5 className="font-bold text-gray-900">בדיקת איטום</h5>
                          </div>
                          <p className="text-gray-600">בדיקה שנתית של איטום חלונות, דלתות וגג למניעת חדירת מים</p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-4">המלצות מקצועיות</h4>
                      <div className="bg-white rounded-xl p-6 shadow">
                        <ul className="space-y-4">
                          <li className="flex items-start gap-3">
                            <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                              <span className="font-bold text-gray-900">החלפת אטמים</span>
                              <p className="text-gray-600 text-sm mt-1">החלפת אטמים בברזים וצנרת כל 3-5 שנים</p>
                            </div>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                              <span className="font-bold text-gray-900">בדיקת לחץ מים</span>
                              <p className="text-gray-600 text-sm mt-1">התקנת ווסת לחץ למניעת עומס יתר על הצנרת</p>
                            </div>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                              <span className="font-bold text-gray-900">בדיקה מקצועית</span>
                              <p className="text-gray-600 text-sm mt-1">ביצוע בדיקה מקצועית שנתית על ידי איש מקצוע מוסמך</p>
                            </div>
                          </li>
                        </ul>
                        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                          <p className="text-sm text-blue-800">
                            💡 טיפ מקצועי: השקעה בתחזוקה מונעת חוסכת אלפי שקלים בתיקונים עתידיים
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* טכנולוגיה */}
                <article id="tech" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                      הטכנולוגיה המתקדמת ביותר
                    </h2>

                    <div className="grid gap-8">
                      {[
                        {
                          title: "מצלמה תרמית FLIR E96",
                          description: "המילה האחרונה בטכנולוגיית איתור נזילות",
                          features: [
                            "רזולוציה תרמית של 640x480 פיקסלים",
                            "רגישות תרמית של 0.05°C",
                            "טכנולוגיית MSX לשיפור תמונה",
                            "זיהוי מדויק של נזילות סמויות"
                          ],
                          benefits: [
                            "איתור מדויק של נזילות",
                            "חיסכון בזמן ועלויות",
                            "מניעת הרס מיותר",
                            "תיעוד ויזואלי מקיף"
                          ]
                        },
                        {
                          title: "מערכת גז חנקן מתקדמת",
                          description: "לאיתור נזילות בצנרת תת קרקעית",
                          features: [
                            "מערכת לחץ מבוקרת מחשב",
                            "חיישני רגישות גבוהה",
                            "מיפוי תלת מימדי",
                            "דיוק של עד 1 ס\"מ"
                          ],
                          benefits: [
                            "איתור נזילות עמקות",
                            "התאמה לכל סוגי הצנרת",
                            "עבודה ללא חפירה",
                            "תוצאות מהירות ומדויקות"
                          ]
                        }
                      ].map((tech, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-6">
                          <h3 className="text-2xl font-bold text-gray-900 mb-3">{tech.title}</h3>
                          <p className="text-gray-600 mb-6">{tech.description}</p>
                          
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-bold text-gray-900 mb-3">מפרט טכני</h4>
                              <ul className="space-y-2">
                                {tech.features.map((feature, idx) => (
                                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h4 className="font-bold text-gray-900 mb-3">יתרונות</h4>
                              <ul className="space-y-2">
                                {tech.benefits.map((benefit, idx) => (
                                  <li key={idx} className="flex items-center gap-2 text-gray-700">
                                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {benefit}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Before/After Examples */}
                    <div className="mt-8">
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">
                        דוגמאות לפני ואחרי
                      </h3>

                      <div className="grid md:grid-cols-2 gap-6">
                        {[
                          {
                            title: "איתור נזילה בקיר",
                            before: "https://images.pexels.com/photos/5980876/pexels-photo-5980876.jpeg",
                            after: "https://images.pexels.com/photos/5824901/pexels-photo-5824901.jpeg",
                            description: "איתור נזילה סמויה בקיר ללא הרס - שימוש במצלמה תרמית לזיהוי מדויק"
                          },
                          {
                            title: "איתור נזילה ברצפה",
                            before: "https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg",
                            after: "https://images.pexels.com/photos/5691710/pexels-photo-5691710.jpeg",
                            description: "איתור מדויק של נזילה תת רצפתית וטיפול ממוקד"
                          }
                        ].map((example, index) => (
                          <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
                            <div className="grid grid-cols-2 gap-2 p-2">
                              <div className="relative aspect-square">
                                <Image
                                  src={example.before}
                                  alt={`לפני איתור הנזילה - ${example.title}`}
                                  fill
                                  className="object-cover rounded-lg"
                                />
                                <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-sm">
                                  לפני
                                </div>
                              </div>
                              <div className="relative aspect-square">
                                <Image
                                  src={example.after}
                                  alt={`אחרי איתור הנזילה - ${example.title}`}
                                  fill
                                  className="object-cover rounded-lg"
                                />
                                <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-sm">
                                  אחרי
                                </div>
                              </div>
                            </div>
                            <div className="p-4">
                              <h4 className="font-bold text-gray-900 mb-1">{example.title}</h4>
                              <p className="text-gray-600 text-sm">{example.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>

                {/* מחירון */}
                <article id="prices" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="text-center max-w-3xl mx-auto mb-16"
                    >
                    </motion.div>

                    <div>
                      <PriceSection />
                    </div>
                  </div>
                </article>

                {/* אזורי שירות */}
                <article id="areas" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="[&_.grid]:!grid-cols-2 [&_.grid]:!gap-8 [&_article]:!h-full [&_article]:flex [&_article]:flex-col [&_.relative]:flex-1">
                    <ServiceAreasSection />
                  </div>
                </article>

                {/* שאלות נפוצות */}
                <article id="faq" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="text-center max-w-3xl mx-auto mb-16"
                    >
                      <div className="inline-block bg-blue-100 text-blue-600 px-6 py-2 rounded-full text-sm font-bold mb-6">
                        מידע חשוב
                      </div>
                      <div className="relative">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">
                          שאלות נפוצות
                        </h2>
                        {/* FAQ Animation */}
                        <motion.div
                          initial={{ opacity: 0 }}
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
                                <span className="text-4xl">❓</span>
                              </motion.div>
                              <motion.div
                                initial={{ x: 0, y: 40, scale: 1 }}
                                whileInView={{ x: 120, y: -50, scale: 1.2 }}
                                viewport={{ once: false }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                              >
                                <span className="text-4xl">💡</span>
                              </motion.div>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                      <p className="text-xl text-gray-600 mt-8">
                        תשובות לשאלות הנפוצות ביותר בנושא איתור נזילות
                      </p>
                    </motion.div>

                    <div className="space-y-4">
                      {[
                        {
                          q: "האם חייבים לשבור את הקיר כדי לאתר נזילה?",
                          a: "לא! באמצעות הטכנולוגיה המתקדמת שלנו - מצלמה תרמית FLIR ומערכות נוספות, אנחנו יכולים לאתר את רוב הנזילות ללא צורך בהרס. רק במקרים נדירים ומורכבים במיוחד יש צורך בפתיחת הקיר."
                        },
                        {
                          q: "כמה זמן לוקח איתור נזילה?",
                          a: "בדיקה סטנדרטית אורכת בין שעה לשעתיים, תלוי בגודל השטח והמורכבות. במקרים מורכבים יותר הבדיקה עשויה להימשך עד 3 שעות."
                        },
                        {
                          q: "האם חברת הביטוח מכסה את העלות?",
                          a: "ברוב המקרים, חברות הביטוח מכסות את עלות איתור הנזילה בסגרת ביטוח הדירה. אנחנו מספקים דוח מפורט שמתאים לדרישות חברות הביטוח."
                        },
                        {
                          q: "מה קורה אם לא מצליחים לאתר את הנזילה?",
                          a: "במקרה הנדיר שלא נצליח לאתר את הנזילה, תשלמו רק על קריאת שירות בסיסית. אנחנו מתחיבים לאתר את הנזילה או שתשלמו מחיר מופחת משמעותית."
                        }
                      ].map((faq, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-6">
                          <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                          <p className="text-gray-600">{faq.a}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Add ServicesSection with leakDetectionServices */}
                 <ServicesSection
                   services={defaultServices} 
                   serviceCategories={defaultServiceCategories}
                   className="!grid-cols-1 md:!grid-cols-2 lg:!grid-cols-3 !gap-4 [&>*]:scale-90 [&_.prose]:!max-w-none [&_h3]:!text-xl [&_p]:!text-base [&_p]:!mb-4 [&_.mb-8]:!mb-4 [&_.mb-6]:!mb-3" 
                 />
                </article>
              </div>
            </div>
            
            {/* Sidebar */}
            <Sidebar />
          </div>
        </section>

        {/* Success Stories Section - NEW */}
        <LeakDetectionGallery />

        {/* Add BotAndCall Component */}
        <BotAndCall />
        <Footer />
      </div>
    );
  }