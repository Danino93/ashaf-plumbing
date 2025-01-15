"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Header from '@/app/components/Header';
import ChatBot from '@/app/components/ChatBot';
import BotAndCall from '@/app/components/BotAndCall';
import Footer from '@/app/components/Footer';
import Sidebar from '@/app/components/Sidebar';
import PriceSection from '@/app/components/PriceSection';
import ServiceAreasSection from '@/app/components/ServiceAreasSection';
import ServicesSection from '@/app/components/ServicesSection';
import LeakDetectionGallery from '@/app/components/LeakDetectionGallery';

export default function ThermalCameraLeakDetectionPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedTab, setSelectedTab] = useState('technology');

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

  // SEO Optimization
  useEffect(() => {
    document.title = 'איתור נזילות במצלמה תרמית | מצלמה תרמית לאיתור נזילות | אשף האינסטלציה';
    
    const metaTags = [
      { name: 'description', content: 'שירות מקצועי לאיתור נזילות במצלמה תרמית FLIR מתקדמת. מומחים באיתור נזילות בקירות, מתחת לריצוף ובצנרת ✓ דיוק מרבי ✓ ללא הרס ✓ תוצאות מיידיות ✓ שירות 24/7' },
      { name: 'keywords', content: 'איתור נזילות במצלמה תרמית, מצלמה תרמית לאיתור נזילות, איתור נזילה במצלמה תרמית, מצלמה תרמית נזילות, איתור נזילות ללא הרס, מצלמה תרמית FLIR, איתור נזילות בקירות, איתור נזילות מתחת לריצוף, בדיקת נזילות במצלמה תרמית, מצלמה טרמית לאיתור נזילות, איתור נזילות מים במצלמה תרמית' },
      { property: 'og:title', content: 'איתור נזילות במצלמה תרמית | טכנולוגיה מתקדמת | אשף האינסטלציה' },
      { property: 'og:description', content: 'שירות מקצועי לאיתור נזילות במצלמה תרמית FLIR. איתור מדויק של נזילות בקירות, מתחת לריצוף ובצנרת ללא צורך בהרס. הגעה מהירה 24/7 לכל אזור בצפון והמרכז.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'he_IL' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'author', content: 'אשף האינסטלציה' },
      { name: 'geo.region', content: 'IL' },
      { name: 'geo.placename', content: 'Haifa' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#1E40AF' },
      { property: 'og:site_name', content: 'אשף האינסטלציה' },
      { property: 'og:image', content: 'https://ashaf-insta.co.il/images/thermal-camera-og.jpg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'איתור נזילות במצלמה תרמית | טכנולוגיה מתקדמת' },
      { name: 'twitter:description', content: 'שירות איתור נזילות מקצועי במצלמה תרמית FLIR. איתור מדויק ללא הרס עם תוצאות מיידיות.' }
    ];

    metaTags.forEach(tag => {
      let meta = document.createElement('meta');
      Object.entries(tag).forEach(([key, value]) => {
        meta.setAttribute(key, value);
      });
      document.head.appendChild(meta);
    });

    // Schema.org JSON-LD
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': 'איתור נזילות במצלמה תרמית',
      'provider': {
        '@type': 'LocalBusiness',
        'name': 'אשף האינסטלציה',
        'image': 'https://ashaf-insta.co.il/images/logo.png',
        'telephone': '052-4516082',
        'priceRange': '₪₪₪',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'חיפה',
          'addressRegion': 'IL'
        }
      },
      'description': 'שירות מקצועי לאיתור נזילות באמצעות מצלמה תרמית FLIR מתקדמת, המאפשר איתור מדויק של נזילות ללא צורך בהרס.',
      'areaServed': 'IL',
      'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'שירותי איתור נזילות במצלמה תרמית',
        'itemListElement': [
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'איתור נזילות בקירות',
              'description': 'איתור מדויק של נזילות בקירות באמצעות מצלמה תרמית'
            }
          },
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'איתור נזילות מתחת לריצוף',
              'description': 'איתור נזילות תת רצפתיות ללא הרס'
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

          {/* Floating Icons */}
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

          {/* Additional Floating Particles */}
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

          {/* Animated Water Drop Effect */}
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
          {/* Breadcrumbs - מחוץ ל-max-w-4xl */}
          <nav className="flex text-sm mb-8">
            <ol className="flex items-center gap-2 text-gray-600">
              <li>
                <a href="/" className="hover:text-blue-600 transition-colors">
                  דף הבית
                </a>
              </li>
              <li>
                <span className="mx-1">›</span>
              </li>
              <li>
                <a href="/leak-detection" className="hover:text-blue-600 transition-colors">
                  איתור נזילות
                </a>
              </li>
              <li>
                <span className="mx-1">›</span>
              </li>
              <li>
                <span className="text-blue-600">מצלמה תרמית</span>
              </li>
            </ol>
          </nav>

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
                    טכנולוגיה מתקדמת לאיתור נזילות
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
                  >
                    איתור נזילות במצלמה תרמית
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.8 }}
                      className="block text-3xl md:text-4xl text-blue-200 mt-2"
                    >
                      איתור מדויק ללא הרס עם תוצאות מיידיות
                    </motion.span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-xl text-blue-100 mb-8 leading-relaxed"
                  >
                    שימות מקצועי לאיתור נזילות במצלמה תרמית FLIR מתקדמת. 
                    מומחים באיתור נזילות בקירות, מתחת לריצוף ובצנרת, עם דיוק מרבי וללא צורך בהרס המבנה.
                    שירות זמין 24/7 עם הגעה מהירה לכל אזור.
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
                      התקשרו עכשיו - 052-4516082
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#technology"
                      className="bg-transparent text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all"
                    >
                      למידע נוסף
                    </motion.a>
                  </div>
                </motion.div>
              </div>

              {/* Hero Image */}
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
                      src="/images/thermal-camera-hero.jpg"
                      alt="מצלמה תרמית לאיתור נזילות"
                      fill
                      className="object-cover"
                      priority
                    />
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0.4, 0.6, 0.4] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-transparent"
                    />
                  </motion.div>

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
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white relative overflow-hidden group"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                />
                <div className="relative z-10">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                    >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </motion.div>
                    <div>
                      <div className="text-3xl font-bold mb-1">0.05°C</div>
                      <div className="text-blue-100">דיוק מקסימלי</div>
                    </div>
                  </div>
                  <motion.div
                    className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white relative overflow-hidden group"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                />
                <div className="relative z-10">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                    >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </motion.div>
                    <div>
                      <div className="text-3xl font-bold mb-1">30</div>
                      <div className="text-green-100">דקות זמן הגעה</div>
                    </div>
                  </div>
                  <motion.div
                    className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{
                      duration: 3,
                      delay: 1,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden group"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                  className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                />
                <div className="relative z-10">
                  <div className="flex items-start gap-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                    >
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                    <div>
                      <div className="text-3xl font-bold mb-1">98%</div>
                      <div className="text-purple-100">דיוק באיתור</div>
                    </div>
                  </div>
                  <motion.div
                    className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{
                      duration: 3,
                      delay: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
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
                  <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-bold mb-6">
                    שירות מקצועי 24/7
                  </div>
                  <div className="relative">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                      מפרט טכני מתקדם - מצלמה תרמית FLIR E96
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
                            transition={{ duration: 1.2, ease: "easeOut" }}
                          >
                            <span className="text-4xl">⚙️</span>
                          </motion.div>
                          <motion.div
                            initial={{ x: 0, y: 40, rotate: 0 }}
                            whileInView={{ x: 120, y: -50, rotate: -90 }}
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
                    המומחים שלך לאיתור נזילות מדויק ללא הרס - עם טכנולוגיה מתקדמת ודיוק מרבי
                  </p>
                </motion.div>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    אנו מתמחים באיתור נזילות באמצעות מצלמה תרמית FLIR E96 מתקדמת, המאפשרת זיהוי מדויק של נזילות ללא צורך בהרס. הטכנולוגיה המתקדמת מאפשרת לנו לאתר נזילות בדיוק של עד 0.05°C, מה שהופך אותנו למובילים בתחום.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    השימוש במצלמה תרמית מאפשר איתור מהיר ומדויק של נזילות בקירות, מתחת לריצוף ובתקרות, תוך חיסכון משמעותי בזמן ובעלויות. הטכנולוגיה המתקדמת מאפשרת לנו לספק פתרון מקצועי ויעיל לכל בעיית נזילה.
                  </p>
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
                      src="/images/thermal-camera-demo.jpg"
                      alt="הדגמת איתור נזילות במצלמה תרמית"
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
                      <p className="text-sm text-gray-600">FLIR E96 - המילה האחרונה</p>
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
          <div className="flex overflow-x-auto gap-1 p-2">
            {[
              { id: 'technology', label: 'טכנולוגיה מתקדמת', href: '#technology' },
              { id: 'process', label: 'תהליך העבודה', href: '#process' },
              { id: 'benefits', label: 'יתרונות השירות', href: '#benefits' },
              { id: 'comparison', label: 'השוואת שיטות', href: '#comparison' },
              { id: 'warranty', label: 'אחריות ושירות', href: '#warranty' },
              { id: 'case-studies', label: 'מקרי בוחן', href: '#case-studies' },
              { id: 'faq', label: 'שאלות נפוצות', href: '#faq' },
              { id: 'pricing', label: 'מחירון', href: '#pricing' },
              { id: 'service-areas', label: 'אזורי שירות', href: '#service-areas' },
              { id: 'services', label: 'שירותים', href: '#services' },
              { id: 'gallery', label: 'גלרייה', href: '#gallery' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedTab(tab.id);
                  const element = document.getElementById(tab.id);
                  if (element) {
                    const offset = 160; // התאמה לגובה ה-header והתפריט
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    });
                  }
                }}
                className={`px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        {/* Progress Bar */}
        {isScrolled && (
          <div className="h-1 bg-gray-100 w-full">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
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
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content Column */}
            <div className="lg:col-span-2">
              {/* Technology Section */}
              <article id="technology" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
                <div className="p-8">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
                  >
                    טכנולוגיית מצלמה תרמית לאיתור נזילות
                  </motion.h2>

                  <div className="prose max-w-none">
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="text-gray-700 leading-relaxed mb-6"
                    >
                      המצלמה התרמית FLIR E96 מייצגת את חזית הטכנולוגיה בתחום איתור הנזילות. בשונה משיטות מסורתיות, המצלמה מאפשרת איתור נזילות מדויק על ידי זיהוי הבדלי טמפרטורה. באמצעות חיישן תרמי ברזולוציה גבוהה של 640x480 פיקסלים וטכנולוגיית MSX® ייחודית, אנחנו מזהים נזילות בדיוק של עד 0.05°C, מה שמאפשר איתור נזילות גם במקומות מוסתרים ומורכבים.
                    </motion.p>
                    
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="bg-blue-50/50 border border-blue-100 rounded-xl p-6 mb-6"
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-4">איך זה עובד?</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">עקרונות פיזיקליים:</h4>
                          <ul className="space-y-2">
                            {[
                              "נוזלים משנים את הטמפרטורה של המשטח דרך תהליכי אידוי והולכת חום",
                              "המצלמה קולטת את הקרינה האינפרא-אדומה הנפלטת מהמשטחים",
                              "אלגוריתמים מתקדמים ממפים את הבדלי הטמפרטורה לתמונה ויזואלית"
                            ].map((text, index) => (
                              <motion.li 
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.6 + (index * 0.1) }}
                                className="flex items-start gap-2"
                              >
                                <svg className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{text}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">יתרונות הטכנולוגיה:</h4>
                          <ul className="space-y-2">
                            {[
                              "זיהוי נזילות בשלב מוקדם, לפני הופעת סימנים ויזואליים",
                              "מיפוי מדויק של היקף הנזילה ומסלול התפשטותה",
                              "תיעוד מקצועי לחברות ביטוח ולצרכי מעקב"
                            ].map((text, index) => (
                              <motion.li 
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.8 + (index * 0.1) }}
                                className="flex items-start gap-2"
                              >
                                <svg className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{text}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white relative overflow-hidden group"
                      >
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2, duration: 0.5 }}
                          className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                        />
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-4">
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                              className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                            >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                            </motion.div>
                            <h3 className="font-bold text-lg">דיוק מרבי</h3>
                          </div>
                          <p className="text-blue-100">רגישות תרמית של 0.05°C מאפשרת זיהוי של נזילות מזעריות</p>
                          <motion.div
                            className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 0.8, 0.5]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white relative overflow-hidden group"
                      >
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4, duration: 0.5 }}
                          className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                        />
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-4">
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                              className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                            >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </motion.div>
                            <h3 className="font-bold text-lg">ללא הרס</h3>
                          </div>
                          <p className="text-green-100">איתור נזילות ללא צורך בפתיחת קירות או ריצוף</p>
                          <motion.div
                            className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 0.8, 0.5]
                            }}
                            transition={{
                              duration: 3,
                              delay: 1,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        whileHover={{ scale: 1.02 }}
                        className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white relative overflow-hidden group"
                      >
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.6, duration: 0.5 }}
                          className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                        />
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-4">
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                              className="p-3 bg-white/10 rounded-lg backdrop-blur-sm"
                            >
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </motion.div>
                            <h3 className="font-bold text-lg">חיסכון בזמן</h3>
                          </div>
                          <p className="text-purple-100">איתור מהיר ומדויק של מיקום הנזילה</p>
                          <motion.div
                            className="absolute bottom-2 left-2 w-12 h-12 rounded-full bg-white/5"
                            animate={{
                              scale: [1, 1.2, 1],
                              opacity: [0.5, 0.8, 0.5]
                            }}
                            transition={{
                              duration: 3,
                              delay: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Technology Deep Dive Section */}
              <article id="process" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32 mb-8">
                <div className="p-8">
                  <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                    מפרט טכני מתקדם - מצלמה תרמית FLIR E96
                  </h2>

                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      מצלמת ה-FLIR E96 היא פריצת דרך טכנולוגית בתחום האיתור התרמי, המשלבת רזולוציה גבוהה של 640x480 פיקסלים עם רגישות תרמית יוצאת דופן של 0.05°C. טכנולוגיית MSX (Multi-Spectral Dynamic Imaging) המובנית משלבת את התמונה התרמית עם תמונה ויזואלית ברזולוציה גבוהה, מה שמאפשר זיהוי מדויק של מיקום הנזילה.
                    </p>

                    {/* Technical Specifications Grid */}
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">מפרט טכני מתקדם:</h3>
                        <ul className="space-y-3">
                          {[
                            {
                              title: "רזולוציה תרמית",
                              description: "640 x 480 פיקסלים (307,200 נקודות מדידה)"
                            },
                            {
                              title: "רגישות תרמית",
                              description: "0.05°C @ 30°C (NETD)"
                            },
                            {
                              title: "טווח טמפרטורה",
                              description: "-20°C עד +120°C"
                            },
                            {
                              title: "דיוק מדידה",
                              description: "±2°C או ±2% מהקריאה"
                            }
                          ].map((spec, index) => (
                            <motion.li 
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              className="flex items-start gap-2"
                            >
                              <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <div>
                                <span className="font-bold">{spec.title}:</span>
                                <p className="text-gray-600">{spec.description}</p>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">טכנולוגיות מתקדמות:</h3>
                        <ul className="space-y-3">
                          {[
                            {
                              title: "MSX® Enhancement",
                              description: "שילוב תמונה תרמית עם תמונה ויזואלית לפרטים מדויקים"
                            },
                            {
                              title: "UltraMax®",
                              description: "טכנולוגיה להגדלת רזולוציה פי 4"
                            },
                            {
                              title: "Wi-Fi Streaming",
                              description: "שידור חי של תמונה תרמית למכשירים ניידים"
                            }
                          ].map((tech, index) => (
                            <motion.li 
                              key={index}
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                              className="flex items-start gap-2"
                            >
                              <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <div>
                                <span className="font-bold">{tech.title}:</span>
                                <p className="text-gray-600">{tech.description}</p>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Physics Explanation */}
                    <div className="bg-blue-50 rounded-xl p-6 mb-8">
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                        עקרונות פיזיקליים - איך זה עובד?
                      </h3>
                      <div className="space-y-4">
                        <p className="text-gray-700">
                          המצלמה התרמית פועלת על עיקרון של זיהוי קרינה אינפרא-אדומה הנפלטת מכל גוף בטמפרטורה מעל האפס המוחלט. נזילות מים משפיעות על הטמפרטורה של המשטחים בסביבתן בשל:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                          <li>אידוי מים - תהליך אנדותרמי המקרר את האזור</li>
                          <li>הולכת חום - העברת חום דרך חומרי הבנייה</li>
                          <li>קיבול חום - שינוי בקיבול החום של חומרים רטובים</li>
                        </ul>
                        <p className="text-gray-700">
                          המצלמה מזהה הבדלי טמפרטורה מזעריים אלו ומציגה אותם כתמונה צבעונית, כאשר כל צבע מייצג טמפרטורה שונה. הדיוק הגבוה של 0.05°C מאפשר זיהוי נזילות גם בשלבים מוקדמים מאוד.
                        </p>
                      </div>
                    </div>

                    {/* Statistical Data */}
                    <div className="bg-gray-50 rounded-xl p-6 mb-8">
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                        נתונים סטטיסטיים ומחקרים
                      </h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">יעילות השיטה:</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">דיוק באיתור נזילות:</span>
                              <span className="font-bold text-blue-600">98%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">מניעת הרס מיותר:</span>
                              <span className="font-bold text-blue-600">95%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">חיסכון בזמן איתור:</span>
                              <span className="font-bold text-blue-600">75%</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">יתרונות כלכליים:</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">חיסכון בעלויות תיקון:</span>
                              <span className="font-bold text-green-600">60%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">מניעת נזקי רטיבות:</span>
                              <span className="font-bold text-green-600">85%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-gray-600">החזר השקעה:</span>
                              <span className="font-bold text-green-600">ROI 300%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Real Case Studies */}
                    <div id="case-studies" className="space-y-6">
                      <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                        מקרי בוחן - הצצה לעבודה בשטח
                      </h3>
                      <div className="grid md:grid-cols-2 gap-8">
                        {[
                          {
                            title: "נזילה מוסתרת בקיר מקלחת",
                            description: "בדירה בחיפה אותרה נזילה בצינור מים חמים בתוך קיר המקלחת. למרות שלא נראו סימני רטיבות על הקיר, המצלמה התרמית זיהתה הבדלי טמפרטורה של 2.3°C שהצביעו על נזילה פעילה.",
                            details: [
                              "עומק הנזילה: 15 ס\"מ בתוך הקיר",
                              "זמן איתור: 22 דקות",
                              "חיסכון משוער: ₪12,000"
                            ],
                            results: "הנזילה אותרה ותוקנה בנקודה ספציפית, ללא צורך בפירוק כל חיפוי הקיר",
                            image: "/images/case-study-1.jpg"
                          },
                          {
                            title: "נזילה תת-רצפתית מורכבת",
                            description: "בבית פרטי בקריות זוהתה נזילה מתחת לריצוף בסלון. המצלמה התרמית איתרה נקודת חום חריגה שהצביעה על נזילה בצנרת המים החמים.",
                            details: [
                              "עומק הנזילה: 40 ס\"מ מתחת לריצוף",
                              "זמן איתור: 35 דקות",
                              "חיסכון משוער: ₪18,000"
                            ],
                            results: "תיקון ממוקד שכלל פתיחת אריח בודד במקום פירוק כל הריצוף",
                            image: "/images/case-study-2.jpg"
                          }
                        ].map((case_study, index) => (
                          <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                            <div className="relative aspect-video">
                              <Image
                                src={case_study.image}
                                alt={case_study.title}
                                fill
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                              <div className="absolute bottom-4 right-4 text-white">
                                <h4 className="font-bold text-xl">{case_study.title}</h4>
                              </div>
                            </div>
                            <div className="p-6">
                              <div className="prose prose-sm max-w-none">
                                <p className="text-gray-600 mb-4">{case_study.description}</p>
                                <div className="bg-blue-50 rounded-xl p-4 mb-4">
                                  <h5 className="font-bold text-gray-900 mb-2">נתונים טכניים:</h5>
                                  <ul className="space-y-1 text-sm">
                                    {case_study.details.map((detail, i) => (
                                      <motion.li 
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
                                        className="flex items-center gap-2"
                                      >
                                        <motion.div
                                          whileHover={{ rotate: 360 }}
                                          transition={{ duration: 0.5 }}
                                          className="flex-shrink-0"
                                        >
                                          <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                          </svg>
                                        </motion.div>
                                        <span>{detail}</span>
                                      </motion.li>
                                    ))}
                                  </ul>
                                </div>
                                <motion.div 
                                  initial={{ opacity: 0, y: 20 }}
                                  whileInView={{ opacity: 1, y: 0 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.5, delay: 0.4 }}
                                  className="bg-green-50 rounded-xl p-4"
                                >
                                  <h5 className="font-bold text-gray-900 mb-2">תוצאות:</h5>
                                  <p className="text-sm text-gray-600">{case_study.results}</p>
                                </motion.div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Additional Success Metrics */}
                      <div className="bg-gray-50 rounded-2xl p-6 mt-8">
                        <h4 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
                          סיכום הצלחות
                        </h4>
                        <div className="grid md:grid-cols-4 gap-4">
                          {[
                            { label: "נזילות שאותרו", value: "1,200+", color: "blue" },
                            { label: "זמן ממוצע לאיתור", value: "30 דקות", color: "green" },
                            { label: "חיסכון ממוצע ללקוח", value: "₪15,000", color: "purple" },
                            { label: "שביעות רצון לקוחות", value: "98%", color: "indigo" }
                          ].map((metric, index) => (
                            <div key={index} className={`bg-${metric.color}-50 rounded-xl p-4 text-center`}>
                              <div className={`text-2xl font-bold text-${metric.color}-600 mb-1`}>{metric.value}</div>
                              <div className="text-sm text-gray-600">{metric.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              {/* Work Process Section */}
              <article className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
                <div className="p-8">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
                  >
                    תהליך העבודה המקצועי
                  </motion.h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="relative">
                        <div className="absolute top-0 bottom-0 right-[26px] w-0.5 bg-blue-200"></div>
                        <div className="space-y-8">
                          {[
                            {
                              title: "אבחון ראשוני",
                              description: "סקירה מקיפה של האזור החשוד וקבלת מידע מפורט מהלקוח",
                              icon: "🔍"
                            },
                            {
                              title: "סריקה תרמית",
                              description: "שימוש במצלמה התרמית המתקדמת לאיתור מוקדי הנזילה",
                              icon: "📸"
                            },
                            {
                              title: "ניתוח ממצאים",
                              description: "ניתוח מעמיק של התמונה התרמית וזיהוי מדויק של מיקום הנזילה",
                              icon: "📊"
                            },
                            {
                              title: "תיעוד ודיווח",
                              description: "הכנת דוח מפורט עם תמונות תרמיות והמלצות לתיקון",
                              icon: "📝"
                            }
                          ].map((step, index) => (
                            <motion.div 
                              key={index} 
                              className="relative flex gap-6"
                              initial={{ opacity: 0, x: -50 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: index * 0.2 }}
                            >
                              <motion.div 
                                className="relative"
                                whileHover={{ scale: 1.1 }}
                                transition={{ duration: 0.3 }}
                              >
                                <motion.div
                                  className="absolute top-0 left-0 w-full h-full rounded-full bg-blue-500/30"
                                  animate={{
                                    scale: [1, 1.4, 1],
                                    opacity: [0.3, 0.1, 0],
                                  }}
                                  transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    repeatDelay: 0.5
                                  }}
                                />
                                <motion.div
                                  className="absolute top-0 left-0 w-full h-full rounded-full bg-blue-500/20"
                                  animate={{
                                    scale: [1, 1.6, 1],
                                    opacity: [0.2, 0.1, 0],
                                  }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    repeatDelay: 0.2
                                  }}
                                />
                                <motion.div 
                                  className="w-14 h-14 rounded-full bg-blue-500 flex items-center justify-center text-2xl relative z-10"
                                  whileHover={{ 
                                    scale: 1.1,
                                    rotate: 360,
                                    transition: { duration: 0.5 }
                                  }}
                                  animate={{
                                    scale: [1, 1.05, 1],
                                  }}
                                  transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                  }}
                                >
                                  {step.icon}
                                </motion.div>
                              </motion.div>
                              <div>
                                <motion.h3 
                                  className="text-xl font-bold text-gray-900 mb-2"
                                  initial={{ opacity: 0 }}
                                  whileInView={{ opacity: 1 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
                                >
                                  {step.title}
                                </motion.h3>
                                <motion.p 
                                  className="text-gray-600"
                                  initial={{ opacity: 0 }}
                                  whileInView={{ opacity: 1 }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                                >
                                  {step.description}
                                </motion.p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <motion.div 
                      className="space-y-6"
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.6 }}
                    >
                      <div className="bg-blue-50 rounded-xl p-6">
                        <motion.h3 
                          className="text-xl font-bold text-gray-900 mb-4"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                        >
                          למה התהליך שלנו ייחודי?
                        </motion.h3>
                        <ul className="space-y-4">
                          {[
                            {
                              title: "מקצועיות ללא פשרות",
                              description: "צוות מומחים עם ניסיון של שנים באיתור נזילות"
                            },
                            {
                              title: "טכנולוגיה מתקדמת",
                              description: "שימוש בציוד המתקדם ביותר בשוק"
                            },
                            {
                              title: "שקיפות מלאה",
                              description: "דוחות מפורטים והסברים ברורים לכל שלב בתהליך"
                            }
                          ].map((item, index) => (
                            <motion.li 
                              key={index} 
                              className="flex items-start gap-3"
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 1 + (index * 0.2) }}
                            >
                              <motion.div 
                                className="p-1.5 bg-blue-500 rounded-full text-white mt-1"
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              </motion.div>
                              <div>
                                <h4 className="font-bold text-gray-900">{item.title}</h4>
                                <p className="text-gray-600 text-sm">{item.description}</p>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </article>

              {/* Service Benefits Section */}
              <article id="benefits" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
                <div className="p-8">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6"
                  >
                    יתרונות השירות שלנו
                  </motion.h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {[
                      {
                        title: "חיסכון משמעותי",
                        description: "איתור מדויק מונע הרס מיותר ועלויות מיותרות בתיקון",
                        icon: "💰",
                        color: "blue"
                      },
                      {
                        title: "מניעת נזקים עתידיים",
                        description: "איתור מוקדם של נזילות מונע נזקי רטיבות ועובש",
                        icon: "🛡️",
                        color: "green"
                      },
                      {
                        title: "שירות מהיר ומקצועי",
                        description: "צוות מיומן עם זמני הגעה מהירים וטיפול יעיל",
                        icon: "⚡",
                        color: "purple"
                      },
                      {
                        title: "תיעוד מקצועי",
                        description: "דוחות מפורטים לצורך ביטוח ומעקב",
                        icon: "📋",
                        color: "indigo"
                      },
                      {
                        title: "טכנולוגיה מתקדמת",
                        description: "שימוש בציוד המתקדם ביותר בשוק",
                        icon: "🔬",
                        color: "red"
                      },
                      {
                        title: "אחריות מלאה",
                        description: "אחריות על הבדיקה והממצאים",
                        icon: "✅",
                        color: "yellow"
                      }
                    ].map((benefit, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ 
                          scale: 1.02,
                          transition: { duration: 0.2 }
                        }}
                        className={`bg-${benefit.color}-50 rounded-xl p-6 relative overflow-hidden group`}
                      >
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                          className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] opacity-10 group-hover:opacity-20 transition-opacity"
                        />
                        <div className="relative z-10">
                          <div className={`flex items-center gap-4 mb-4`}>
                            <motion.div
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                              className={`text-3xl bg-${benefit.color}-100 p-3 rounded-xl relative`}
                            >
                              {benefit.icon}
                              <motion.div
                                className="absolute inset-0 rounded-xl bg-white/50"
                                animate={{
                                  scale: [1, 1.2, 1],
                                  opacity: [0.3, 0.1, 0]
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: "easeInOut"
                                }}
                              />
                            </motion.div>
                            <motion.h3 
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                              className="text-xl font-bold text-gray-900"
                            >
                              {benefit.title}
                            </motion.h3>
                          </div>
                          <motion.p 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                            className="text-gray-600"
                          >
                            {benefit.description}
                          </motion.p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </article>

              {/* Comparison Table Section */}
              <article id="comparison" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
                <div className="p-8">
                  <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                    השוואת שיטות לאיתור נזילות
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="p-4 text-right border-b-2 border-gray-200">קריטריון</th>
                          <th className="p-4 text-center border-b-2 border-gray-200">מצלמה תרמית</th>
                          <th className="p-4 text-center border-b-2 border-gray-200">גלאי אלקטרוני</th>
                          <th className="p-4 text-center border-b-2 border-gray-200">בדיקה ויזואלית</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-4 border-b border-gray-100 font-medium">דיוק באיתור</td>
                          <td className="p-4 border-b border-gray-100 text-center bg-blue-50">
                            <span className="text-blue-600 font-bold">גבוה מאוד (98%)</span>
                          </td>
                          <td className="p-4 border-b border-gray-100 text-center">בינוני (75%)</td>
                          <td className="p-4 border-b border-gray-100 text-center">נמוך (40%)</td>
                        </tr>
                        <tr>
                          <td className="p-4 border-b border-gray-100 font-medium">זמן איתור ממוצע</td>
                          <td className="p-4 border-b border-gray-100 text-center bg-blue-50">
                            <span className="text-blue-600 font-bold">30-60 דקות</span>
                          </td>
                          <td className="p-4 border-b border-gray-100 text-center">2-3 שעות</td>
                          <td className="p-4 border-b border-gray-100 text-center">4+ שעות</td>
                        </tr>
                        <tr>
                          <td className="p-4 border-b border-gray-100 font-medium">צורך בהרס</td>
                          <td className="p-4 border-b border-gray-100 text-center bg-blue-50">
                            <span className="text-blue-600 font-bold">ללא הרס כלל</span>
                          </td>
                          <td className="p-4 border-b border-gray-100 text-center">הרס מינימלי</td>
                          <td className="p-4 border-b border-gray-100 text-center">הרס משמעותי</td>
                        </tr>
                        <tr>
                          <td className="p-4 border-b border-gray-100 font-medium">יכולת איתור מוקדם</td>
                          <td className="p-4 border-b border-gray-100 text-center bg-blue-50">
                            <span className="text-blue-600 font-bold">גבוהה מאוד</span>
                          </td>
                          <td className="p-4 border-b border-gray-100 text-center">בינונית</td>
                          <td className="p-4 border-b border-gray-100 text-center">נמוכה</td>
                        </tr>
                        <tr>
                          <td className="p-4 border-b border-gray-100 font-medium">עלות ממוצעת</td>
                          <td className="p-4 border-b border-gray-100 text-center bg-blue-50">
                            <span className="text-blue-600 font-bold">משתלמת ביחס לתוצאות</span>
                          </td>
                          <td className="p-4 border-b border-gray-100 text-center">בינונית</td>
                          <td className="p-4 border-b border-gray-100 text-center">נמוכה + עלויות תיקון</td>
                        </tr>
                        <tr>
                          <td className="p-4 border-b border-gray-100 font-medium">תיעוד ודוחות</td>
                          <td className="p-4 border-b border-gray-100 text-center bg-blue-50">
                            <span className="text-blue-600 font-bold">מפורט כולל תמונות תרמיות</span>
                          </td>
                          <td className="p-4 border-b border-gray-100 text-center">בסיסי</td>
                          <td className="p-4 border-b border-gray-100 text-center">מינימלי</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </article>

              {/* Warranty Section */}
              <article id="warranty" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden mb-8">
                <div className="p-8">
                  <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                    אחריות ושירות
                  </h2>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <div className="bg-blue-50 rounded-xl p-6 mb-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">אחריות מקיפה</h3>
                        <ul className="space-y-3">
                          {[
                            {
                              title: "אחריות על הבדיקה",
                              description: "6 חודשים על דיוק האיתור והממצאים"
                            },
                            {
                              title: "בדיקה חוזרת חינם",
                              description: "במקרה של אי דיוק או ספק בממצאים"
                            },
                            {
                              title: "דוח מפורט",
                              description: "כולל תמונות תרמיות והסברים מקיפים"
                            }
                          ].map((item, index) => (
                            <motion.li 
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              className="flex items-start gap-3"
                            >
                              <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className="flex-shrink-0"
                              >
                                <svg className="w-5 h-5 text-blue-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </motion.div>
                              <div>
                                <span className="font-bold">{item.title}:</span>
                                <p className="text-gray-600">{item.description}</p>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <div className="bg-green-50 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">תנאי השירות</h3>
                        <ul className="space-y-3">
                          {[
                            {
                              title: "זמינות 24/7",
                              description: "שירות חירום זמין בכל שעות היממה"
                            },
                            {
                              title: "זמן הגעה מובטח",
                              description: "תוך 30-60 דקות באזור הצפון והמרכז"
                            },
                            {
                              title: "ליווי מקצועי",
                              description: "ייעוץ והכוונה לאורך כל התהליך"
                            }
                          ].map((item, index) => (
                            <motion.li 
                              key={index}
                              initial={{ opacity: 0, x: 20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.4 + (index * 0.1) }}
                              className="flex items-start gap-3"
                            >
                              <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                                className="flex-shrink-0"
                              >
                                <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </motion.div>
                              <div>
                                <span className="font-bold">{item.title}:</span>
                                <p className="text-gray-600">{item.description}</p>
                              </div>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-yellow-50 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">חשוב לדעת</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-500 font-bold">•</span>
                        <p className="text-gray-600">האחריות תקפה בתנאי שלא בוצעו שינויים במבנה לאחר הבדיקה</p>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-500 font-bold">•</span>
                        <p className="text-gray-600">הבדיקה החוזרת חינם תקפה עד 14 יום מיום הבדיקה המקורית</p>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-yellow-500 font-bold">•</span>
                        <p className="text-gray-600">כל הבדיקות מתועדות ונשמרות במערכת לצורך מעקב ובקרה</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </article>

              {/* Price Section */}
              <article id="pricing">
                <PriceSection />
              </article>

              {/* FAQ Section */}
              <article id="faq" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-8">
                  <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                    שאלות נפוצות
                  </h2>
                  <div className="space-y-4">
                    {[
                      {
                        q: "האם המצלמה התרמית יכולה לאתר כל סוג של נזילה?",
                        a: "המצלמה התרמית יעילה במיוחד באיתור נזילות בקירות, רצפות ותקרות. היא מזהה הבדלי טמפרטורה הנגרמים מנוכחות מים, מה שמאפשר איתור של רוב סוגי הנזילות, כולל נזילות מוסתרות שלא ניתן לראות בעין."
                      },
                      {
                        q: "כמה זמן אורכת בדיקה במצלמה תרמית?",
                        a: "בדיקה סטנדרטית לאיתור נזילות במצלמה תרמית אורכת בין 30-60 דקות, תלוי בגודל השטח הנבדק. התוצאות מתקבלות באופן מיידי, מה שמאפשר טיפול מהיר בבעיה."
                      },
                      {
                        q: "האם חברות הביטוח מכירות בבדיקת מצלמה תרמית?",
                        a: "כן, רוב חברות הביטוח מכירות בבדיקת מצלמה תרמית כשיטה מקצועית ומהימנה לאיתור נזילות. הן מכסות את עלות הבדיקה במסגרת הפוליסה, כיוון שהשיטה מונעת נזקים מיותרים ומצמצמת עלויות תיקון."
                      },
                      {
                        q: "האם איתור נזילות במצלמה תרמית גורם נזק למבנה?",
                        a: "לא, זו אחת השיטות היחידות שמאפשרת איתור נזילות ללא הרס כלל. המצלמה התרמית מזהה את הנזילה באופן לא פולשני, ללא צורך בפתיחת קירות או רצפות לצורך האבחון."
                      },
                      {
                        q: "מה היתרונות של איתור נזילות במצלמה תרמית לעומת שיטות אחרות?",
                        a: "איתור נזילות במצלמה תרמית מציע דיוק גבוה במיוחד (98%), ללא צורך בהרס, תוצאות מיידיות, וחיסכון משמעותי בעלויות תיקון. השיטה מאפשרת זיהוי נזילות בשלב מוקדם, לפני שנגרם נזק משמעותי למבנה."
                      }
                    ].map((faq, index) => (
                      <div key={index} className="bg-gray-50 rounded-xl p-6">
                        <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                        <p className="text-gray-600">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>

              {/* Service Areas Section */}
              <article id="service-areas">
                <ServiceAreasSection />
              </article>

              {/* Services Section */}
              <article id="services">
                <ServicesSection />
              </article>
            </div>                             
            
            {/* Sidebar */}
            <Sidebar />
          </div>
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