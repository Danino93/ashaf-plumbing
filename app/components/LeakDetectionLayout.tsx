// app/components/LeakDetectionPageTemplate.tsx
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
import ErrorBoundary from '@/app/components/ErrorBoundary';

interface LeakDetectionPageTemplateProps {
  // SEO Props
  seoData: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
  };
  
  // Schema.org Props
  schemaData: {
    '@context'?: string;
    '@type'?: string;
    name: string;
    description: string;
    image?: string;
    '@id'?: string;
    url?: string;
    telephone?: string;
    priceRange?: string;
    address?: {
      '@type'?: string;
      streetAddress?: string;
      addressLocality: string;
      addressRegion: string;
      postalCode?: string;
      addressCountry?: string;
    };
    geo?: {
      '@type'?: string;
      latitude?: number;
      longitude?: number;
    };
    areaServed: string | {
      '@type'?: string;
      name: string;
      sameAs?: string;
    };
    openingHoursSpecification?: {
      '@type'?: string;
      dayOfWeek?: string[];
      opens?: string;
      closes?: string;
    };
    hasOfferCatalog?: {
      '@type'?: string;
      name?: string;
      itemListElement?: Array<{
        '@type'?: string;
        itemOffered?: {
          '@type'?: string;
          name: string;
          description: string;
        };
      }>;
    };
    review?: {
      '@type'?: string;
      reviewRating?: {
        '@type'?: string;
        ratingValue: string;
        bestRating: string;
      };
      author?: {
        '@type'?: string;
        name: string;
      };
      reviewBody?: string;
    };
    aggregateRating?: {
      '@type'?: string;
      ratingValue: string;
      reviewCount: string;
      bestRating: string;
      worstRating: string;
    };
  };

  // Hero Section Props
  heroData: {
    title: string;
    subtitle: string;
    description: string;
    mainImage: {
      src: string;
      alt: string;
    };
    breadcrumbs: Array<{
      label: string;
      href: string;
    }>;
  };

  // Expert Section Props
  expertData: {
    title: string;
    subtitle: string;
    description: string;
    image: {
      src: string;
      alt: string;
    };
    stats: Array<{
      value: string;
      label: string;
      icon: string;
    }>;
    features: Array<{
      title: string;
      description: string;
    }>;
  };

  // Navigation Props
  navigationData: Array<{
    id: string;
    label: string;
    href: string;
  }>;

  // Main Content Props
  children?: React.ReactNode;
}

export default function LeakDetectionPageTemplate({
  seoData,
  schemaData,
  heroData,
  expertData,
  navigationData,
  children
}: LeakDetectionPageTemplateProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedTab, setSelectedTab] = useState(navigationData[0]?.id || '');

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
    document.title = seoData.title;
    
    const metaTags = [
      { name: 'description', content: seoData.description },
      { name: 'keywords', content: seoData.keywords },
      { property: 'og:title', content: seoData.ogTitle },
      { property: 'og:description', content: seoData.ogDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'he_IL' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'author', content: 'אשף האינסטלציה' },
      { name: 'geo.region', content: 'IL' },
      { name: 'geo.placename', content: 'Haifa' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#1E40AF' },
      { property: 'og:site_name', content: 'אשף האינסטלציה' },
      { property: 'og:image', content: seoData.ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: seoData.title },
      { name: 'twitter:description', content: seoData.description }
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
      '@context': schemaData['@context'] || 'https://schema.org',
      '@type': schemaData['@type'] || 'Service',
      ...schemaData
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
  }, [seoData, schemaData]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 md:overflow-x-visible overflow-x-hidden">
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
          </div>

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumbs */}
            <nav className="flex text-sm mb-8">
              <ol className="flex items-center gap-2 text-gray-600">
                {heroData.breadcrumbs.map((crumb, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && <span className="mx-1">›</span>}
                    <li>
                      {index === heroData.breadcrumbs.length - 1 ? (
                        <span className="text-blue-600">{crumb.label}</span>
                      ) : (
                        <a href={crumb.href} className="hover:text-blue-600 transition-colors">
                          {crumb.label}
                        </a>
                      )}
                    </li>
                  </React.Fragment>
                ))}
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
                      {heroData.subtitle}
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight"
                    >
                      {heroData.title}
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                      className="text-xl text-blue-100 mb-8 leading-relaxed"
                    >
                      {heroData.description}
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
                        src={heroData.mainImage.src}
                        alt={heroData.mainImage.alt}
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
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Expert Section */}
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
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-3xl mx-auto mb-8"
                  >
                    <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-bold mb-6 relative">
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
                              whileInView={{ x: -120, y: 0, rotate: 360 }}
                              viewport={{ once: false }}
                              transition={{ duration: 1.2, ease: "easeOut" }}
                            >
                              <span className="text-4xl">🔧</span>
                            </motion.div>
                            <motion.div
                              initial={{ x: 0, y: 40, rotate: 0 }}
                              whileInView={{ x: 120, y: 0, rotate: -360 }}
                              viewport={{ once: false }}
                              transition={{ duration: 1.2, ease: "easeOut" }}
                            >
                              <span className="text-4xl">🛠️</span>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                      {expertData.subtitle}
                    </div>
                    <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6">
                      {expertData.title}
                    </h2>
                    <p className="text-xl text-gray-600 mt-8">
                      {expertData.description}
                    </p>
                  </motion.div>

                  {/* Interactive Feature List */}
                  <div className="grid md:grid-cols-2 gap-4 mt-8">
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
                  <div className="flex flex-wrap gap-4 items-center mt-8">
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

                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={expertData.image.src}
                        alt={expertData.image.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="sticky top-28 bg-white/80 backdrop-blur-md z-30 border-b border-gray-100 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex overflow-x-auto gap-1 p-2">
              {navigationData.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setSelectedTab(tab.id);
                    const element = document.getElementById(tab.id);
                    if (element) {
                      const offset = 160;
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
                style={{ width: `${scrollProgress}%` }}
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
                {children}

                {/* Price Section */}
                <article id="pricing">
                  <PriceSection />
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

        {/* Success Stories Section */}
        <LeakDetectionGallery />

        {/* Add BotAndCall Component */}
        <BotAndCall />
        <Footer />
      </div>
    </ErrorBoundary>
  );
}