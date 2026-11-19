// app/components/plumberlayout.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Header from '@/app/components/Header';
import Sidebar from '@/app/components/Sidebar';
import ErrorBoundary from '@/app/components/ErrorBoundary';
import { JsonLd, breadcrumbSchema } from '@/app/components/JsonLd';

// Below-fold sections — code-split into separate chunks. ssr: true keeps SEO content in SSR HTML.
const Footer = dynamic(() => import('@/app/components/Footer'), { loading: () => null });
const PlumberGallery = dynamic(() => import('@/app/components/plumbergallery'), { loading: () => null });
const PlumberPrice = dynamic(() => import('@/app/components/plumberprice'), { loading: () => null });
const PlumberAreas = dynamic(() => import('@/app/components/plumberareas'), { loading: () => null });
const PlumberServices = dynamic(() => import('@/app/components/plumberservices'), { loading: () => null });
import { PageMetadata, SchemaOrgService } from '@/lib/metadata/types';

interface PlumberLayoutProps {
  // SEO Props
  seoData: PageMetadata & {
    title: string;
    description: string;
    openGraph?: {
      title: string;
      description: string;
      url: string;
      type?: string;
      locale?: string;
      site_name?: string;
      images?: {
        url: string;
        width?: number;
        height?: number;
        alt?: string;
      }[];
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
    features: string[];
    benefits: string[];
  };

  // Navigation Props
  navigationData: Array<{
    id: string;
    label: string;
    href: string;
  }>;

  // Main Content Props
  children?: React.ReactNode;

  // New Props for Main Title Section
  mainTitleData: {
    title: string;
    subtitle: string;
    description: string;
  };

  // Reviews Props
  reviews?: Array<{
    name: string;
    location: string;
    rating: number;
    text: string;
  }>;
}

export default function LeakDetectionPageTemplate({
  seoData,
  heroData,
  expertData,
  navigationData,
  children,
  mainTitleData,
  reviews
}: PlumberLayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedTab, setSelectedTab] = useState(navigationData[0]?.id || '');
  const [isClient, setIsClient] = useState(false);

  // יצירת מערך קבוע של נקודות עם מיקומים
  const particles = useRef(
    Array.from({ length: 10 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 3 + Math.random() * 2,
      delay: Math.random() * 2
    }))
  );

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
    if (typeof window !== 'undefined') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
        setScrollProgress(
          (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  useEffect(() => {
    // Set a small delay to ensure smooth animation
    const timer = setTimeout(() => {
      setIsClient(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  // חילוץ שם העיר מה-title (פורמט: "אינסטלטור ב{עיר} | ...")
  const cityNameHebrew = (() => {
    const firstPart = seoData.title.split(' | ')[0] || '';
    const match = firstPart.match(/אינסטלטור ב(.+)/);
    return match ? match[1].trim() : '';
  })();

  // SEO Optimization
  useEffect(() => {
    document.title = seoData.title || 'אשף האינסטלציה';

    // FAQ Schema דינמי לפי עיר — אינסטלציה
    document.head.querySelector('script[data-schema="faq"]')?.remove();
    const cityLabel = cityNameHebrew || 'האזור';
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `כמה עולה אינסטלטור ב${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `עלות קריאת שירות של אינסטלטור ב${cityLabel} נעה בין 150 ל-350 ש"ח, ועבודות כגון פתיחת סתימות בין 200 ל-500 ש"ח. המחיר הסופי ניתן לפני תחילת העבודה ללא הפתעות.`,
          },
        },
        {
          '@type': 'Question',
          name: `האם יש שירות אינסטלציה חירום 24/7 ב${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `כן, אנו מספקים שירות אינסטלציה חירום 24 שעות ביממה, 7 ימים בשבוע ב${cityLabel} וסביבתה, כולל שישי-שבת וחגים. הגעה תוך 30 דקות מהשיחה.`,
          },
        },
        {
          '@type': 'Question',
          name: `מה ההבדל בין אינסטלטור למאתר נזילות?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'אינסטלטור מטפל בתיקוני צנרת, פתיחת סתימות, התקנת ברזים ואסלות. מאתר נזילות הוא מומחה עם ציוד תרמי ואקוסטי לאיתור נזילות סמויות ללא הרס. לעיתים נדרשים שניהם.',
          },
        },
        {
          '@type': 'Question',
          name: `כמה זמן לוקח תיקון נזילה ב${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `תיקון נזילה פשוטה ב${cityLabel} לוקח בין 30 דקות לשעה. עבודות מורכבות יותר כגון החלפת צנרת עשויות להימשך מספר שעות. תמיד נודיע מראש על משך הזמן הצפוי.`,
          },
        },
        {
          '@type': 'Question',
          name: `האם אתם מגיעים לכל שכונות ${cityLabel}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `כן, אנו מכסים את כל שכונות ${cityLabel} וערי הסביבה. לאחר קבלת הפנייה נאשר זמן הגעה מדויק בהתאם לכתובתכם.`,
          },
        },
        {
          '@type': 'Question',
          name: `האם יש אחריות על עבודות האינסטלציה?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'כן, כל עבודות האינסטלציה מגיעות עם אחריות מלאה. אנו מתחייבים לתיקון ללא עלות נוספת אם הבעיה חוזרת בתוך תקופת האחריות.',
          },
        },
      ],
    };
    const faqScript = document.createElement('script');
    faqScript.type = 'application/ld+json';
    faqScript.setAttribute('data-schema', 'faq');
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    const metaTags = [
      { name: 'description', content: seoData.description },
      { name: 'keywords', content: Array.isArray(seoData.keywords) ? seoData.keywords.join(', ') : seoData.keywords },
      { property: 'og:title', content: seoData.openGraph?.title || seoData.title },
      { property: 'og:description', content: seoData.openGraph?.description || seoData.description },
      { property: 'og:type', content: seoData.openGraph?.type || 'website' },
      { property: 'og:locale', content: seoData.openGraph?.locale || 'he_IL' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'author', content: 'אשף האינסטלציה' },
      { name: 'geo.region', content: 'IL' },
      { name: 'geo.placename', content: 'Haifa' },
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#1E40AF' },
      { property: 'og:site_name', content: seoData.openGraph?.site_name || 'אשף האינסטלציה' },
      { property: 'og:image', content: 'https://ashaf-d.com/images/eliran-danino.jpg' },
      { property: 'og:image:width', content: '600' },
      { property: 'og:image:height', content: '600' },
      { property: 'og:image:alt', content: 'אלירן דנינו - מומחה איתור נזילות ואינסטלציה' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: seoData.title },
      { name: 'twitter:description', content: seoData.description }
    ];

    // ניקוי meta tags קודמים
    document.head.querySelectorAll('meta').forEach(tag => {
      if (tag.getAttribute('data-dynamic') === 'true') {
        tag.remove();
      }
    });

    // הוספת meta tags חדשים
    metaTags.forEach(tag => {
      let meta = document.createElement('meta');
      Object.entries(tag).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          meta.setAttribute(key, value.toString());
        }
      });
      meta.setAttribute('data-dynamic', 'true');
      document.head.appendChild(meta);
    });

    // Schema.org JSON-LD for this page only. Do not remove global site schema.
    const existingScript = document.head.querySelector('script[data-schema="plumber-page"]');
    if (existingScript) {
      existingScript.remove();
    }

    // רק ה-schema של העמוד (לא כל seoData), בלי aggregateRating/review: הדירוג (4.87 מ-782)
    // נמצא פעם אחת על הישות הגלובלית ב-app/layout.tsx. עותק נוסף עם אותו @id גרם ב-GSC
    // ל"לביקורת יש כמה דירוגים מצטברים".
    const stripRatings = (node: unknown): unknown => {
      if (Array.isArray(node)) return node.map(stripRatings);
      if (node && typeof node === 'object') {
        return Object.fromEntries(
          Object.entries(node as Record<string, unknown>)
            .filter(([key]) => key !== 'aggregateRating' && key !== 'review')
            .map(([key, value]) => [key, stripRatings(value)])
        );
      }
      return node;
    };
    const pageSchema = (seoData as { schema?: unknown }).schema;
    if (pageSchema && typeof pageSchema === 'object') {
      const scriptTag = document.createElement('script');
      scriptTag.type = 'application/ld+json';
      scriptTag.setAttribute('data-schema', 'plumber-page');
      scriptTag.text = JSON.stringify(stripRatings(pageSchema));
      document.head.appendChild(scriptTag);
    }

    // Canonical Tag
    const canonicalUrl = (seoData as { other?: { canonicalUrl?: string } }).other?.canonicalUrl;
    const existingCanonical = document.head.querySelector('link[rel="canonical"]');
    if (existingCanonical) existingCanonical.remove();
    if (canonicalUrl) {
      const canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      canonicalLink.href = canonicalUrl;
      document.head.appendChild(canonicalLink);
    }

    return () => {
      // ניקוי בעת unmount
      document.head.querySelectorAll('meta[data-dynamic="true"]').forEach(tag => tag.remove());
      document.head.querySelector('script[data-schema="plumber-page"]')?.remove();
      document.head.querySelector('script[data-schema="faq"]')?.remove();
      document.head.querySelector('link[rel="canonical"]')?.remove();
    };
  }, [seoData, cityNameHebrew]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 md:overflow-x-visible overflow-x-hidden">
        <Header isScrolled={isScrolled} />

        {/* Hero Section */}
        <section className="pt-20 md:pt-32 pb-8 md:pb-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900" />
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
            {/* BreadcrumbList Schema (Rich Snippets) */}
            {heroData.breadcrumbs && heroData.breadcrumbs.length > 0 && (
              <JsonLd
                data={breadcrumbSchema(
                  heroData.breadcrumbs.map((c) => ({
                    name: c.label,
                    url: `https://ashaf-d.com${c.href}`,
                  }))
                )}
              />
            )}
            {/* Breadcrumbs */}
            <nav className="flex text-sm mb-4 md:mb-8 overflow-x-auto">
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

            <div className="max-w-4xl mx-auto px-4 md:px-0">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="w-full lg:w-1/2 text-center lg:text-right">
                  <motion.div
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium text-white mb-4 md:mb-6 cursor-pointer"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="inline-block w-2 h-2 bg-green-500 rounded-full"
                      />
                      {heroData.subtitle}
                    </motion.div>

                    {/* H1 is the LCP element — render plain so it's painted on first frame */}
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
                      {heroData.title}
                    </h1>

                    <p className="text-lg md:text-xl text-blue-100 mb-20 md:mb-32 leading-relaxed">
                      {heroData.description}
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="tel:+972524516082"
                        className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold transition-all inline-flex items-center gap-2 hover:bg-white/10"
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
                        צור קשר
                      </motion.a>

                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#technology"
                        className="bg-transparent text-white/50 px-8 py-4 rounded-xl font-bold transition-all border-2 border-white/50 hover:text-white/80 hover:border-white/80"
                      >
                        למידע נוסף
                      </motion.a>
                    </div>
                  </motion.div>
                </div>

                {/* Hero Image */}
                <motion.div
                  initial={{ opacity: 1, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2 px-4 lg:pl-8"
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
                        initial={{ opacity: 1 }}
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
        <section className="relative -mt-8 md:-mt-16 z-20 pb-8 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-8 lg:p-12">
              {/* Floating Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 -mt-12 md:-mt-24 mb-8 md:mb-12">
                {/* 24/7 Card */}
                <motion.div
                  initial={false}
                  animate={isClient ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.5 }
                  } : { 
                    opacity: 1, 
                    y: 20 
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="relative h-[200px] group"
                >
                  {/* Water Wave Effect Background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-900 to-blue-950 rounded-2xl overflow-hidden">
                    <div className="absolute inset-0 opacity-20">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute inset-x-0 h-[20%]"
                          style={{ 
                            top: `${i * 20}%`,
                            background: `linear-gradient(90deg, transparent, rgba(56, 189, 248, ${0.1 + (i * 0.05)}) 50%, transparent)`,
                            transform: 'translateX(-100%)'
                          }}
                          animate={{
                            x: ['0%', '200%']
                          }}
                          transition={{
                            duration: 3 + i,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: i * 0.2
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full p-4 flex flex-col items-center justify-between">
                    {/* Icon Container */}
                    <div className="relative">
                      <motion.div
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400/20 to-blue-600/20 backdrop-blur-xl flex items-center justify-center"
                        animate={{
                          boxShadow: [
                            '0 0 15px rgba(59, 130, 246, 0.5)',
                            '0 0 25px rgba(59, 130, 246, 0.3)',
                            '0 0 15px rgba(59, 130, 246, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <div className="relative">
                          <motion.div
                            className="text-3xl"
                            animate={{ rotateY: 360 }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                          >
                            🔧
                          </motion.div>
                        </div>
                      </motion.div>
                    </div>

                    {/* Text Content */}
                    <div className="text-center">
                      <motion.h3
                        className="text-3xl font-bold text-white mb-1"
                        animate={{ 
                          textShadow: [
                            '0 0 8px rgba(59, 130, 246, 0.5)',
                            '0 0 16px rgba(59, 130, 246, 0.3)',
                            '0 0 8px rgba(59, 130, 246, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        24/7
                      </motion.h3>
                      <p className="text-blue-200 text-base font-medium">זמינות מלאה</p>
                    </div>

                    {/* Bottom Wave */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                      animate={{
                        scaleX: [0.5, 1.2, 0.5],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                  </div>
                </motion.div>

                {/* Fast Response Card */}
                <motion.div
                  initial={false}
                  animate={isClient ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.5, delay: 0.2 }
                  } : { 
                    opacity: 1, 
                    y: 20 
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="relative h-[200px] group"
                >
                  {/* Pipe Background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-cyan-900 to-cyan-950 rounded-2xl overflow-hidden">
                    <div className="absolute inset-0">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute h-1.5 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
                          style={{ 
                            top: `${15 + (i * 15)}%`,
                            left: 0,
                            right: 0,
                            transform: `rotate(${i % 2 ? 2 : -2}deg)`
                          }}
                          animate={{
                            x: ['-100%', '100%']
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: 'linear',
                            delay: i * 0.3
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative h-full p-4 flex flex-col items-center justify-between">
                    {/* Icon Container */}
                    <div className="relative">
                      <motion.div
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 backdrop-blur-xl flex items-center justify-center"
                        animate={{
                          boxShadow: [
                            '0 0 15px rgba(34, 211, 238, 0.5)',
                            '0 0 25px rgba(34, 211, 238, 0.3)',
                            '0 0 15px rgba(34, 211, 238, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <motion.div
                          className="text-3xl"
                          animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, -10, 10, 0]
                          }}
                          transition={{ 
                            duration: 1.5,
                            repeat: Infinity
                          }}
                        >
                          ⚡
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Text Content */}
                    <div className="text-center">
                      <motion.h3
                        className="text-3xl font-bold text-white mb-1"
                        animate={{ 
                          textShadow: [
                            '0 0 8px rgba(34, 211, 238, 0.5)',
                            '0 0 16px rgba(34, 211, 238, 0.3)',
                            '0 0 8px rgba(34, 211, 238, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        30 דקות
                      </motion.h3>
                      <p className="text-cyan-200 text-base font-medium">זמן הגעה מהיר</p>
                    </div>

                    {/* Bottom Flow */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgb(34 211 238), transparent)'
                      }}
                      animate={{
                        x: ['-100%', '100%']
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear'
                      }}
                    />
                  </div>
                </motion.div>

                {/* Satisfaction Card */}
                <motion.div
                  initial={false}
                  animate={isClient ? { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.5, delay: 0.4 }
                  } : { 
                    opacity: 1, 
                    y: 20 
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="relative h-[200px] group"
                >
                  {/* Bubble Background */}
                  <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 to-indigo-950 rounded-2xl overflow-hidden">
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-3 h-3 rounded-full bg-indigo-400/20"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: '100%'
                        }}
                        animate={{
                          y: [0, `-${100 + Math.random() * 50}%`],
                          x: [0, (Math.random() - 0.5) * 30],
                          scale: [1, 0.5],
                          opacity: [0.8, 0]
                        }}
                        transition={{
                          duration: 2 + Math.random() * 2,
                          repeat: Infinity,
                          ease: 'easeOut',
                          delay: i * 0.2
                        }}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="relative h-full p-4 flex flex-col items-center justify-between">
                    {/* Icon Container */}
                    <div className="relative">
                      <motion.div
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400/20 to-indigo-600/20 backdrop-blur-xl flex items-center justify-center"
                        animate={{
                          boxShadow: [
                            '0 0 15px rgba(129, 140, 248, 0.5)',
                            '0 0 25px rgba(129, 140, 248, 0.3)',
                            '0 0 15px rgba(129, 140, 248, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <motion.div
                          className="text-3xl"
                          animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, 360]
                          }}
                          transition={{ 
                            scale: { duration: 2, repeat: Infinity },
                            rotate: { duration: 8, repeat: Infinity }
                          }}
                        >
                          ⭐
                        </motion.div>
                      </motion.div>
                    </div>

                    {/* Text Content */}
                    <div className="text-center">
                      <motion.h3
                        className="text-3xl font-bold text-white mb-1"
                        animate={{ 
                          textShadow: [
                            '0 0 8px rgba(129, 140, 248, 0.5)',
                            '0 0 16px rgba(129, 140, 248, 0.3)',
                            '0 0 8px rgba(129, 140, 248, 0.5)'
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        100%
                      </motion.h3>
                      <p className="text-indigo-200 text-base font-medium">שביעות רצון</p>
                    </div>

                    {/* Bottom Sparkle */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
                        animate={{
                          x: ['-100%', '100%']
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'linear'
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Main Content */}
              <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
                {/* Main Title Section */}
                <div className="space-y-4 md:space-y-6">
                  <motion.div
                    initial={{ opacity: 1, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center lg:text-right max-w-3xl mx-auto mb-6 md:mb-8"
                  >
                    <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-bold mb-4 md:mb-6 relative">
                      {/* Tool Animation */}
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
                      {mainTitleData.subtitle}
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4 md:mb-6">
                      {mainTitleData.title}
                    </h2>
                    <p className="text-base md:text-xl text-gray-600 mt-4 md:mt-8">
                      {mainTitleData.description}
                    </p>
                  </motion.div>

                  {/* Interactive Feature List */}
                  <div className="grid sm:grid-cols-2 gap-3 md:gap-4 mt-6 md:mt-8">
                    {[
                      {
                        title: "פתיחת סתימות",
                        description: "פתיחת סתימות מקצועית בכל הבית",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                          </svg>
                        )
                      },
                      {
                        title: "תיקון נזילות",
                        description: "איתור ותיקון נזילות בכל מערכת האינסטלציה",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        )
                      },
                      {
                        title: "החלפת צנרת",
                        description: "החלפה והתקנת צנרת חדשה",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        )
                      },
                      {
                        title: "שירותי ביוב",
                        description: "טיפול בבעיות ביוב ותשתיות",
                        icon: (
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                          </svg>
                        )
                      }
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 1, y: 20 }}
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
                  initial={{ opacity: 1, x: 50 }}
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
        <div className="sticky top-16 md:top-28 bg-white/80 backdrop-blur-md z-30 border-b border-gray-100 shadow-lg">
          <div className="container mx-auto px-4">
            <div className="flex overflow-x-auto gap-1 p-2 -mx-4 md:mx-0">
              {navigationData.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setSelectedTab(tab.id);
                    if (typeof window !== 'undefined') {
                      const element = document.getElementById(tab.id);
                      if (element) {
                        const offset = window.innerWidth < 768 ? 100 : 160;
                        const elementPosition = element.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - offset;
                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }
                  }}
                  className={`px-4 md:px-6 py-2 md:py-3 rounded-lg text-sm md:text-base font-medium whitespace-nowrap transition-all ${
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
        <section className="py-8 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
              {/* Main Content Column */}
              <div className="lg:col-span-2 w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-0 md:px-4">
                {children}

                {/* Price Section */}
                <article id="pricing" className="w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-4 md:px-0">
                  <PlumberPrice />
                </article>

                {/* Service Areas Section */}
                <article id="service-areas" className="w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-4 md:px-0">
                  <PlumberAreas />
                </article>

                {/* Services Section */}
                <article id="services" className="w-full max-w-[100vw] md:max-w-none overflow-x-hidden md:overflow-x-visible px-4 md:px-0">
                  <PlumberServices />
                </article>
              </div>

              {/* Sidebar */}
              <Sidebar />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-16 bg-white" dir="rtl">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-10">
              <span className="inline-block bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold mb-3">שאלות נפוצות</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                שאלות נפוצות על אינסטלטור{cityNameHebrew ? ` ב${cityNameHebrew}` : ''}
              </h2>
              <p className="text-gray-500 text-lg">כל מה שרצית לדעת לפני שמזמינים שירות</p>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: `כמה עולה אינסטלטור${cityNameHebrew ? ` ב${cityNameHebrew}` : ''}?`,
                  a: `קריאת שירות נעה בין 150–350 ש"ח, פתיחת סתימות 200–500 ש"ח, תיקון נזילות 300–800 ש"ח. המחיר הסופי ניתן לפני תחילת העבודה, ללא הפתעות.`,
                },
                {
                  q: `האם יש שירות חירום 24/7${cityNameHebrew ? ` ב${cityNameHebrew}` : ''}?`,
                  a: `כן — 24 שעות ביממה, 7 ימים בשבוע כולל שישי, שבת וחגים. הגעה תוך 30 דקות מהשיחה.`,
                },
                {
                  q: `כמה זמן לוקח תיקון נזילה?`,
                  a: `תיקון פשוט לוקח 30–60 דקות. עבודות מורכבות כגון החלפת צנרת עשויות להימשך מספר שעות. תמיד נודיע מראש.`,
                },
                {
                  q: `האם יש אחריות על העבודה?`,
                  a: `כן — כל עבודה מגיעה עם אחריות מלאה. אם הבעיה חוזרת בתוך תקופת האחריות — מתקנים ללא עלות נוספת.`,
                },
                {
                  q: `מה ההבדל בין אינסטלטור למאתר נזילות?`,
                  a: `אינסטלטור מטפל בצנרת, סתימות, ברזים ואסלות. מאתר נזילות הוא מומחה עם ציוד תרמי ואקוסטי לנזילות סמויות ללא הרס. לעיתים נדרשים שניהם.`,
                },
                {
                  q: `האם מגיעים לכל שכונות${cityNameHebrew ? ` ${cityNameHebrew}` : ' העיר'}?`,
                  a: `כן, מכסים את כל השכונות והיישובים בסביבה. לאחר הפנייה נאשר זמן הגעה מדויק בהתאם לכתובת.`,
                },
              ].map((item, i) => (
                <details key={i} className="group bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
                  <summary className="flex justify-between items-center p-5 cursor-pointer font-semibold text-gray-800 text-lg list-none hover:bg-blue-50 transition-colors">
                    <span>{item.q}</span>
                    <span className="text-blue-500 text-2xl font-light group-open:rotate-45 transition-transform duration-200">+</span>
                  </summary>
                  <div className="px-5 pb-5 pt-1 text-gray-600 leading-relaxed border-t border-gray-200">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Reviews Section */}
        {reviews && reviews.length > 0 && (
          <section className="py-14 bg-gradient-to-br from-blue-50 to-white" dir="rtl">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">לקוחות מרוצים מספרים</h2>
              <p className="text-center text-gray-500 mb-10">ביקורות אמיתיות מלקוחות שקיבלו שירות אינסטלציה</p>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {reviews.map((review, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-md p-6 flex flex-col gap-3 border border-blue-50 hover:shadow-lg transition-shadow">
                    <div className="flex gap-0.5 text-yellow-400 text-xl">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed flex-1">"{review.text}"</p>
                    <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                      <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-base shrink-0">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 text-sm">{review.name}</div>
                        <div className="text-gray-400 text-xs">{review.location}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Success Stories Section */}
        <PlumberGallery />
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
