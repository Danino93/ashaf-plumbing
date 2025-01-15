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

export default function SewerInspectionPage() {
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
    { icon: "🚰", size: "text-3xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🏠", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "📹", size: "text-3xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "⚡", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🛠️", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🔎", size: "text-3xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🌊", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 },
    { icon: "🚽", size: "text-2xl", top: Math.random() * 100, left: Math.random() * 100, duration: 5 + Math.random() * 2 }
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
    document.title = 'צילום קווי ביוב | שירות מקצועי לצילום וניקוי ביוב | אשף האינסטלציה';
    
    const metaTags = [
      { name: 'description', content: 'שירות מקצועי לצילום קווי ביוב עם מצלמה מתקדמת. מומחים בצילום ואיתור סתימות בביוב, בדיקת תקינות צנרת ✓ מחירים הוגנים ✓ שירות מהיר ✓ זמינות 24/7' },
      { name: 'keywords', content: 'צילום קווי ביוב, צילום צנרת ביוב, בדיקת קווי ביוב, צילום ביוב במצלמה, שירות צילום ביוב, צילום מערכת ביוב, איתור נזילות בביוב, צילום צנרת ביוב במצלמה, בדיקת תקינות ביוב, שטיפת קווי ביוב' },
      { property: 'og:title', content: 'צילום קווי ביוב | שירות מקצועי | אשף האינסטלציה' },
      { property: 'og:description', content: 'שירות מקצועי לצילום קווי ביוב עם מצלמה מתקדמת. איתור מדויק של סתימות ובעיות בצנרת הביוב. הגעה מהירה 24/7 לכל אזור בצפון והמרכז.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'he_IL' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'author', content: 'אשף האינסטלציה' },
      { name: 'geo.region', content: 'IL' },
      { name: 'geo.placename', content: 'Haifa' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#1E40AF' },
      { property: 'og:site_name', content: 'אשף האינסטלציה' },
      { property: 'og:image', content: 'https://ashaf-insta.co.il/images/sewer-inspection-og.jpg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'צילום קווי ביוב | שירות מקצועי ומהיר' },
      { name: 'twitter:description', content: 'שירות צילום קווי ביוב מקצועי עם מצלמה מתקדמת. איתור מדויק של בעיות בצנרת הביוב עם תוצאות מיידיות.' }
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
      'name': 'צילום קווי ביוב',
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
      'description': 'שירות מקצועי לצילום קווי ביוב באמצעות מצלמה מתקדמת, המאפשר איתור מדויק של סתימות ובעיות בצנרת.',
      'areaServed': 'IL',
      'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'שירותי צילום קווי ביוב',
        'itemListElement': [
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'צילום צנרת ביוב',
              'description': 'צילום מקצועי של צנרת ביוב לאיתור סתימות ובעיות'
            }
          },
          {
            '@type': 'Offer',
            'itemOffered': {
              '@type': 'Service',
              'name': 'בדיקת תקינות מערכת ביוב',
              'description': 'בדיקה מקיפה של מערכת הביוב באמצעות מצלמה מתקדמת'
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
                <span className="text-blue-600">צילום קווי ביוב</span>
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
                    טכנולוגיה מתקדמת לצילום קווי ביוב
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
                  >
                    צילום קווי ביוב מקצועי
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
                    שימוש מקצועי במצלמת צילום קווי ביוב מתקדמת. 
                    מומחים באיתור סתימות בביוב, בדיקת תקינות צנרת ואיתור נזילות, עם דיוק מרבי וללא צורך בהרס.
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
                      src="/images/sewer-camera-hero.jpg"
                      alt="מצלמת צילום קווי ביוב"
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
                      מצלמת צילום קווי ביוב מתקדמת
                    </h3>
                    <p className="text-blue-200 text-sm">
                      טכנולוגיה מתקדמת לאיתור סתימות בדיוק של 99%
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
                      <div className="text-3xl font-bold mb-1">4K</div>
                      <div className="text-blue-100">רזולוציית צילום</div>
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
                      <div className="text-3xl font-bold mb-1">99%</div>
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
                      מפרט טכני מתקדם - מצלמת צילום קווי ביוב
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
                    המומחים שלך לצילום קווי ביוב מקצועי - עם טכנולוגיה מתקדמת ודיוק מרבי
                  </p>
                </motion.div>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    אנו מתמחים בצילום קווי ביוב באמצעות מצלמה מתקדמת ברזולוציית 4K, המאפשרת זיהוי מדויק של בעיות בצנרת הביוב. הטכנולוגיה המתקדמת מאפשרת לנו לאתר סדקים, שברים, חסימות ובעיות נוספות בדיוק מרבי.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    המצלמה המתקדמת שלנו מאפשרת צילום מדויק של קווי ביוב בכל קוטר, איתור מהיר של בעיות וסתימות, ומתן פתרון מקצועי ויעיל. השירות כולל דוח מפורט עם תיעוד מלא של מצב הצנרת.
                  </p>
                </div>
              </div>

              {/* Right Column - Interactive Elements */}
              <div className="relative">
                {/* Main Image with Overlay */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="aspect-[4/3] relative">
                    <Image
                      src="/images/sewer-camera-demo.jpg"
                      alt="הדגמת צילום קווי ביוב"
                      fill
                      className="object-cover"
                    />
                    {/* Overlay Effect */}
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
                      <p className="text-sm text-gray-600">מצלמת 4K - המילה האחרונה</p>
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
        <div className="px-4 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Content */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl shadow-lg p-8 mb-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-4xl">📹</span>
                  </div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 text-transparent bg-clip-text">צילום קווי ביוב מקצועי</h2>
                </div>

                <div className="prose max-w-none">
                  <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6">
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                      אנו מתמחים בצילום מקצועי של קווי ביוב באמצעות טכנולוגיה מתקדמת ומצלמות HD. השירות שלנו מאפשר איתור מדויק של כל בעיה במערכת הביוב שלכם, חוסך זמן יקר ומונע נזקים עתידיים.
                    </p>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                          <span className="text-2xl">🎯</span>
                          השירות שלנו כולל
                        </h3>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <span className="text-gray-700">צילום מקצועי של כל מערכת הביוב</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <span className="text-gray-700">איתור מדויק של סתימות ונזילות</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <span className="text-gray-700">בדיקת תקינות חיבורי הצנרת</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <span className="text-gray-700">דוח מפורט עם צילומים והמלצות</span>
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                          <span className="text-2xl">💡</span>
                          למה חשוב לבצע צילום קווי ביוב?
                        </h3>
                        <ul className="space-y-3">
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-gray-700">מניעת נזקים חמורים ויקרים</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-gray-700">איתור בעיות לפני שהן מחמירות</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-gray-700">חיסכון משמעותי בעלויות תיקון</span>
                          </li>
                          <li className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-gray-700">שמירה על בריאות הדיירים</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technology Section */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">טכנולוגיה מתקדמת לצילום קווי ביוב</h2>
                <div className="prose max-w-none">
                  <p className="text-lg text-gray-700 mb-6">
                    אנו משתמשים במצלמת צילום צנרת מתקדמת מסוג RIDGID SeeSnake, המובילה בתחום צילום קווי ביוב. המצלמה מאפשרת לנו לבצע בדיקה מקיפה של מערכת הביוב שלכם ולאתר בעיות כגון:
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-blue-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">בעיות נפוצות שאנו מאתרים</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>סדקים וסימני שבר בצנרת</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>חסימות וסתימות בקווי הביוב</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>שורשים שחדרו לצנרת</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>שקיעות והזזות בצנרת</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-green-50 p-6 rounded-xl">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות הטכנולוגיה</h3>
                      <ul className="space-y-3">
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>צילום באיכות HD לזיהוי מדויק</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>איתור מיקום מדויק של הבעיה</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>תיעוד מלא של מצב הצנרת</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>חיסכון בזמן ובעלויות תיקון</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl text-white">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">⚡</span>
                        <h3 className="text-xl font-bold">שירות מהיר</h3>
                      </div>
                      <p className="text-blue-50">הגעה מהירה תוך שעה בכל מקרה חירום, 24/7</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-xl text-white">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">💎</span>
                        <h3 className="text-xl font-bold">ציוד מתקדם</h3>
                      </div>
                      <p className="text-green-50">שימוש במצלמות HD ובטכנולוגיה החדישה ביותר</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl text-white">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">🎯</span>
                        <h3 className="text-xl font-bold">דיוק מרבי</h3>
                      </div>
                      <p className="text-purple-50">איתור מדויק של כל בעיה במערכת הביוב</p>
                    </div>
                  </div>

                  <div className="bg-blue-500 text-white p-6 rounded-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold mb-2">זקוקים לצילום קווי ביוב?</h3>
                        <p className="text-blue-100">צוות המומחים שלנו זמין 24/7 לכל קריאה</p>
                      </div>
                      <a 
                        href="tel:052-4516082"
                        className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-colors"
                      >
                        חייגו עכשיו
                        <span className="mr-2">📞</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* סוגי בדיקות וצילומי ביוב */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">סוגי בדיקות וצילומי ביוב</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "צילום קווי ביוב ראשיים",
                      description: "בדיקה מקיפה של קווי הביוב הראשיים בבניין, כולל חיבור לביוב העירוני",
                      features: [
                        "איתור חיבורים לא תקינים",
                        "בדיקת שיפועים ותקינות הזרימה",
                        "זיהוי חדירות שורשים",
                        "בדיקת מצב החיבור לשוחות"
                      ],
                      icon: "🏢"
                    },
                    {
                      title: "צילום קווי ביוב דירתיים",
                      description: "בדיקת מערכת הביוב הפנימית בדירה, כולל כל החיבורים והנקודות",
                      features: [
                        "בדיקת חיבורי כלים סניטריים",
                        "איתור נזילות נסתרות",
                        "בדיקת אטימות הצנרת",
                        "זיהוי סתימות מקומיות"
                      ],
                      icon: "🏠"
                    },
                    {
                      title: "צילום תשתיות ביוב חיצוניות",
                      description: "בדיקת קווי ביוב בחצרות, גינות ושטחים פתוחים",
                      features: [
                        "מיפוי תוואי הצנרת",
                        "איתור שברים ושקיעות",
                        "בדיקת חיבורים לבורות ספיגה",
                        "זיהוי בעיות ניקוז"
                      ],
                      icon: "🌳"
                    },
                    {
                      title: "צילום מונע לפני שיפוץ",
                      description: "בדיקה מקדימה של מערכת הביוב לפני תחילת עבודות שיפוץ",
                      features: [
                        "תכנון מדויק של השיפוץ",
                        "מניעת הפתעות במהלך העבודה",
                        "חיסכון בעלויות עתידיות",
                        "המלצות לשדרוג המערכת"
                      ],
                      icon: "🔨"
                    }
                  ].map((type, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl">{type.icon}</span>
                        <h3 className="text-xl font-bold text-gray-900">{type.title}</h3>
                      </div>
                      <p className="text-gray-600 mb-4">{type.description}</p>
                      <ul className="space-y-2">
                        {type.features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center gap-2 text-gray-700">
                            <svg className="w-5 h-5 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* מקרים מיוחדים וסיטואציות מורכבות */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">מקרים מיוחדים וסיטואציות מורכבות</h2>
                <div className="space-y-6">
                  {[
                    {
                      title: "בעיות חוזרות בקווי הביוב",
                      content: "במקרים של סתימות חוזרות ונשנות, אנו מבצעים צילום מעמיק של המערכת לאיתור הבעיה השורשית. לעיתים קרובות מתגלות בעיות מבניות בצנרת שדורשות טיפול יסודי.",
                      icon: "🔄"
                    },
                    {
                      title: "הצפות וריחות חריגים",
                      content: "במקרים של הצפות ביוב או ריחות חריגים, הצילום מאפשר לנו לאתר את מקור הבעיה במדויק. אנו מזהים חסימות, שברים או בעיות אוורור במערכת.",
                      icon: "💧"
                    },
                    {
                      title: "בדיקות לפני רכישת נכס",
                      content: "לפני רכישת דירה או בית, אנו ממליצים לבצע צילום מקיף של מערכת הביוב. הבדיקה חוסכת הפתעות לא נעימות ועלויות גבוהות בעתיד.",
                      icon: "🏡"
                    },
                    {
                      title: "טיפול בנזקי שורשים",
                      content: "שורשי עצים יכולים לחדור לצנרת ולגרום לנזקים משמעותיים. באמצעות הצילום אנו מאתרים את נקודות החדירה ומציעים פתרונות מתאימים.",
                      icon: "🌱"
                    }
                  ].map((case_, index) => (
                    <div key={index} className="bg-blue-50 p-6 rounded-xl">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl">{case_.icon}</span>
                        <h3 className="text-xl font-bold text-gray-900">{case_.title}</h3>
                      </div>
                      <p className="text-gray-600">{case_.content}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* המלצות לתחזוקה שוטפת */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">המלצות לתחזוקה שוטפת</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">תדירות בדיקות מומלצת</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>בדיקה שנתית למבנים פרטיים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>בדיקה חצי שנתית לבנייני מגורים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>בדיקה רבעונית למבני מסחר ותעשייה</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-red-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">סימנים לבעיות בביוב</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>זרימה איטית במערכת הניקוז</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>ריחות רעים מהביוב</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>רעשים חריגים מהצנרת</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">טיפים למניעת בעיות</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>הימנעות מהשלכת פסולת לאסלה</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>שטיפה תקופתית של הצנרת</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>טיפול מיידי בנזילות קטנות</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות התחזוקה השוטפת</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>חיסכון משמעותי בעלויות</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>מניעת נזקים בלתי הפיכים</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-purple-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>הארכת חיי מערכת הביוב</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Work Process Section */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">תהליך צילום קווי ביוב מקצועי</h2>
                <div className="space-y-8">
                  {[
                    {
                      step: "1",
                      title: "אבחון ראשוני",
                      content: "ביצוע הערכה ראשונית של מערכת הביוב ואיסוף מידע על הבעיות הקיימות",
                      icon: "🔍"
                    },
                    {
                      step: "2",
                      title: "הכנת הצנרת לצילום",
                      content: "שטיפה וניקוי של קווי הביוב לקבלת תמונה ברורה ומדויקת",
                      icon: "🚿"
                    },
                    {
                      step: "3",
                      title: "צילום מקצועי",
                      content: "שימוש במצלמת RIDGID SeeSnake לצילום מקיף של כל מערכת הביוב",
                      icon: "📹"
                    },
                    {
                      step: "4",
                      title: "איתור וסימון בעיות",
                      content: "זיהוי מדויק של כל הבעיות בצנרת וסימון המיקום המדויק שלהן",
                      icon: "📍"
                    },
                    {
                      step: "5",
                      title: "דוח מפורט והמלצות",
                      content: "הכנת דוח מקיף עם צילומים, ממצאים והמלצות לטיפול",
                      icon: "📝"
                    }
                  ].map((phase, index) => (
                    <div key={index} className="flex gap-6">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {phase.step}
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{phase.icon}</span>
                          <h3 className="text-xl font-bold text-gray-900">{phase.title}</h3>
                        </div>
                        <p className="text-gray-600">{phase.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">יתרונות התהליך המקצועי שלנו</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>איתור מדויק של כל בעיה בצנרת</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>חיסכון בזמן ובעלויות תיקון</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>מניעת נזקים עתידיים</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>תיעוד מלא של מצב הצנרת</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">שאלות נפוצות על צילום קווי ביוב</h2>
                <div className="space-y-6">
                  {[
                    {
                      q: "כמה זמן לוקח צילום קווי ביוב?",
                      a: "תהליך צילום קווי ביוב אורך בממוצע בין שעה לשעתיים, תלוי בגודל המערכת ומורכבותה. התהליך כולל את שטיפת הקווים, הצילום עצמו והכנת דוח מפורט."
                    },
                    {
                      q: "האם צריך להכין משהו לפני צילום קווי הביוב?",
                      a: "מומלץ להימנע משימוש במים ובביוב כשעה לפני הצילום. אנחנו נבצע שטיפה של הקווים לפני הצילום כדי לקבל תמונה ברורה ומדויקת."
                    },
                    {
                      q: "האם חברת הביטוח מכסה את עלות הצילום?",
                      a: "ברוב המקרים, חברות הביטוח מכסות את עלות צילום קווי הביוב במסגרת ביטוח הדירה. אנחנו מספקים דוח מפורט שמתאים לדרישות חברות הביטוח."
                    },
                    {
                      q: "מה כולל הדוח שמקבלים בסוף הצילום?",
                      a: "הדוח כולל צילומים מפורטים של מערכת הביוב, מיפוי של כל הבעיות שאותרו, המלצות לטיפול ואומדן עלויות התיקון הנדרש."
                    },
                    {
                      q: "האם אתם מבצעים גם את התיקונים הנדרשים?",
                      a: "כן, אנחנו מספקים שירות מקיף הכולל גם את ביצוע התיקונים הנדרשים. לאחר הצילום נוכל להציע הצעת מחיר מדויקת לתיקון הבעיות שאותרו."
                    }
                  ].map((faq, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-6">
                      <h3 className="font-bold text-gray-900 text-lg mb-2 flex items-center gap-2">
                        <span className="text-blue-500">❓</span>
                        {faq.q}
                      </h3>
                      <p className="text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-500 text-white rounded-xl">
                  <h3 className="text-xl font-bold mb-4">יש לכם שאלות נוספות?</h3>
                  <p className="mb-4">
                    צוות המומחים שלנו ישמח לענות על כל שאלה ולתת ייעוץ מקצועי חינם
                  </p>
                  <div className="flex justify-center">
                    <a 
                      href="tel:052-4516082"
                      className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-colors"
                    >
                      התקשרו עכשיו לייעוץ חינם
                      <span className="mr-2">📞</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Additional Sections */}
              <PriceSection />
              <ServiceAreasSection />
              <ServicesSection />
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-48">
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section - Full Width */}
      <div className="w-full">
        <LeakDetectionGallery />
      </div>

      <BotAndCall />
      <Footer />
    </div>
  );
}
