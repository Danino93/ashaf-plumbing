"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Header from '@/app/components/Header';
import ChatBot from '@/app/components/ChatBot';
import BotAndCall from '@/app/components/BotAndCall';
import Footer from '@/app/components/Footer';
// Define types
interface Service {
  title: string;
  description: string;
  href: string;
  icon: React.JSX.Element;
  features: string[];
}

interface ServiceCategories {
  'איתור נזילות': string[];
  'צילום וסקירה': string[];
  'בדיקות מקצועיות': string[];
  'טיפול ותיקון': string[];
}

export default function LeakDetectionPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedTab, setSelectedTab] = useState('signs');
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('הכל');
  const [scrollProgress, setScrollProgress] = useState(0);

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

  // Define services array
  const services: Service[] = [
    {
      title: "דו\"ח בתי משפט",
      description: "הכנת דוחות מקצועיים לבתי משפט בנושאי נזילות",
      href: "/leak-detection/court-report",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      features: ["תיעוד מקצועי", "צילומים והוכחות", "חוות דעת מומחה"]
    },
    {
      title: "איתור נזילות במצלמה טרמית",
      description: "שימוש בטכנולוגיה מתקדמת לאיתור מדויק של נזילות",
      href: "/leak-detection/thermal-camera",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      features: ["איתור מדויק", "ללא הרס", "תיעוד מצולם"]
    },
    {
      title: "צילום קווי ב��וב",
      description: "בדיקה מקיפה של מערכת הביוב באמצעות מצלמת צנרת",
      href: "/leak-detection/sewer-inspection",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
        </svg>
      ),
      features: ["איתור סתימות", "מיפוי מערכת", "זיהוי שברים"]
    },
    {
      title: "איתור נזילות בגז",
      description: "איתור וטיפול בדליפות גז מסוכנות",
      href: "/leak-detection/gas-leak",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      features: ["איתור מדויק", "טיפול מיידי", "בטיחות מרבית"]
    },
    {
      title: "איתור נזילות ללא הרס",
      description: "איתור נזילות בשיטות מת��דמות ללא צורך בהרס",
      href: "/leak-detection/non-destructive",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      features: ["שמירה על המבנה", "איתור מדויק", "חיסכון בעלויות"]
    },
    {
      title: "איתור רטיבות",
      description: "זיהוי מקורות רטיבות וטיפול בבעיות איטום",
      href: "/leak-detection/moisture",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      features: ["בדיקה מקיפה", "איתור מקור", "פתרונות איטום"]
    },
    {
      title: "מחירון איתור נזילות",
      description: "מחירון שקוף ומפורט לכל שירותי איתור הנזילות",
      href: "/leak-detection/Leakage-price",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      features: ["מחירים שקופים", "אחריות מלאה", "תשלום הוגן"]
    },
    {
      title: "סקירה טרמוגרפית",
      description: "בדיקה מקיפה באמצעות מצלמה תרמית מתקדמת",
      href: "/leak-detection/thermographic",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      features: ["מיפוי תרמי", "זיהוי נקודות", "דוח מפורט"]
    },
    {
      title: "ייבוש תת רצפי",
      description: "טיפול בנזילות מתחת לריצוף וייבוש מקצועי",
      href: "/leak-detection/underfloor-drying",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      features: ["ייבוש מקצועי", "מניעת עובש", "שיקום רצפה"]
    },
    {
      title: "איתור נזילות מים בצנרת",
      description: "איתור וטיפול בנזילות בצנרת המים",
      href: "/leak-detection/water-pipe",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      features: ["איתור מדויק", "תיקון מהיר", "מניעת נזקים"]
    },
    {
      title: "איתור נזילות בחצר",
      description: "איתור נזילות בצנרת תת קרקעית וגינות",
      href: "/leak-detection/yard-leak",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      features: ["איתור תת קרקעי", "מיפוי צנרת", "תיקון ממוקד"]
    },
    {
      title: "איתור תוואי צנרות",
      description: "מיפוי מדויק של מערכת הצנרת במבנה",
      href: "/leak-detection/pipe-route",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
      features: ["מיפוי מדויק", "תיעוד דיגיטלי", "זיהוי מכשום"]
    },
    {
      title: "איתור נזילות איטום",
      description: "איתור וטיפול בבעיות איטום במבנה",
      href: "/leak-detection/sealing-leak",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      features: ["בדיקת איטום", "איתור נקודות כשל", "פתרונות איטום"]
    },
    {
      title: "איתור חדירת מי גשמים",
      description: "איתור וטיפול בחדירת מי גשמים למבנה",
      href: "/leak-detection/rain-leak",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      features: ["איתור נקודות חדירה", "פתרונות איטום", "מניעת נזקי גשם"]
    },
    {
      title: "בדיקת צנרת לפני קנייה",
      description: "בדיקה מקיפה של מערכת הצנרת לפני רכישת נכס",
      href: "/leak-detection/pre-purchase",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      features: ["בדיקה מקיפה", "דוח מפורט", "המלצות לתיקונים"]
    },
    {
      title: "איתור נזילות סיב אופטי",
      description: "איתור נזילות באמצעות טכנולוגיית סיב אופטי מתקדמת",
      href: "/leak-detection/fiber-optic",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      features: ["טכנולוגיה מתקדמת", "איתור מדויק", "ניטור רציף"]
    },
    {
      title: "מומחה איתור רטיבות בקיר",
      description: "איתור וטיפול בבעיות רטיבות בקירות",
      href: "/leak-detection/wall-leak",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      features: ["איתור מקור", "טיפול בעובש", "ייבוש מקצועי"]
    },
    {
      title: "מאתר נזילות מוסמך",
      description: "שירות מקצועי על ידי מאתר נזילות מוסמך ומנוסה",
      href: "/leak-detection/Liquidity-certified",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      features: ["הסמכה מקצועית", "ניסיון רב", "שירות אמין"]
    },
    {
      title: "איתור נזילה סמויה",
      description: "איתור נזילות נסתרות באמצעות טכנולוגיה מתקדמת",
      href: "/leak-detection/Hidden-leak",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      features: ["איתור מדויק", "ללא הרס", "פתרון מהיר"]
    },
    {
      title: "איתור נזילות מתחת לריצוף",
      description: "איתור וטיפול בנזילות תת רצפתיות",
      href: "/leak-detection/floor-leak",
      icon: (
        <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      features: ["איתור ללא הרס", "ייבוש מקצועי", "תיקון ממוקד"]
    }
  ];

  // Define serviceCategories as a typed constant
  const serviceCategories: ServiceCategories = {
    'איתור נזילות': [
      'איתור נזילה סמויה',
      'איתור נזילות מים בצנרת',
      'איתור נזילות בחצר',
      'איתור נזילות בגז',
      'איתור נזילות ללא הרס',
      'איתור נזילות איטום',
      'איתור חדירת מי גשמים',
      'איתור נזילות מתחת לריצוף'
    ],
    'צילום וסקירה': [
      'צילום קווי ביוב',
      'סקירה טרמוגרפית',
      'איתור נזילות במצלמה טרמית',
      'איתור נזילות סיב או��טי',
      'איתור תוואי צנרות'
    ],
    'בדיקות מקצועיות': [
      'דו"ח בתי משפט',
      'בדיקת צנרת לפני קנייה',
      'מומחה איתור רטיבות בקיר',
      'מאתר נזילות מוסמך'
    ],
    'טיפול ותיקון': [
      'ייבוש תת רצפי',
      'איתור רטיבות',
      'מחירון איתור נזילות'
    ]
  };

  // Filter services based on search and category
  const filteredServices = useMemo(() => {
    return services.filter(service => {
      const matchesSearch = searchQuery === '' ||
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.features.some(feature => feature.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory = selectedCategory === 'הכל' ||
        serviceCategories[selectedCategory as keyof ServiceCategories]?.includes(service.title);

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, services]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      <Header isScrolled={isScrolled} />
      <ChatBot />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-900 to-blue-800 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ duration: 2 }}
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234A90E2' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2V6h4V4H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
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
                    <div className="text-blue-100">דיוק ��איתור נזילות</div>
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
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    המומחים המובילים לאיתור נזילות בים בצפון והמרכז
                  </h2>
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      אנו מתמחים באיתור נזילות מים בצפון והמרכז, עם דגש מיוחד על שימוש במכשיר לאיתור נזילה ומצלמה תרמית מתקדמת. הצוות המקצועי שלנו מספק שירות מהיר ואמין הכולל איתור נזילות בקירות ואיתור נזילות מתחת לריצוף.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      כחברה מובילה בתחום, אנו מציעים מגוון שירותים מקצועיים כולל בדיקת נזילות מים מקיפה, איתור נזילות במצלמה תרמית, ואיתור נזילות בצנרת. השירות שלנו מתאפיין במקצועיות, זמינות 24/7, ומחירים הוגנים.
                    </p>
                  </div>
                </motion.div>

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
      <div className="sticky top-20 bg-white/80 backdrop-blur-md z-30 border-b border-gray-100 shadow-lg">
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
        <div className="container mx-auto px-4">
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
                    אנו מתמחים באיתור נזילות מקצועי בצפון והמרכז, תם דגש מיוחד על שימוש במצלמה תרמית מתקדמת לאיתור מדויק של כל סוגי הנזילות. הצוות המקצועי שלנו, עם ניסיון של למעלה מ-20 שנה, מספק שירות מהיר ואמין הכולל איתור נזילות ללא הרס, איתור נזילות בקירות, ואיתור נזילות מתחת לריצוף.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    כחברה מובילה בתחום איתור הנזילות, אנו מציעים פתרונות מקיפים הכוללים איתור נזילות במצלמה תרמית, איתור נזילות גז, ואיתור נזילות בצנרת תת קרקעית. השירות שלנו מתאפיין במקצועיות, זמינות 24/7, ומחירים הוגנים.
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
                      כמובילים בתחום איתור נזילות בצפון והמרכז, אנו מציעים שירות מקצועי ואמין הכולל שימוש בטכנולוגיה המתקדמת ביותר. הצוות שלנו מצויד במצלמה תרמית FLIR מתקדמת, המאפשרת איתור מדויק של נזילות ללא צורך בהרס. אנו מספקים פתרונות מקיפים לכל סוגי הנזילות, מנזילות מים ועד דליפות גז, תוך שמירה על סטנדרטים מקצועיים גבוהים ומתן שירות מהיר ואדיב.
                    </p>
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
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                      איך מזהים נזילה סמויה?
                    </h2>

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
                    <div className="bg-blue-900 text-white rounded-xl p-8">
                      <h3 className="text-2xl font-bold mb-6">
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
                            <div className="text-3xl font-bold mb-2">
                              {stat.value}
                              <span className="text-blue-300 text-xl">{stat.unit}</span>
                            </div>
                            <p className="text-blue-100 text-sm">{stat.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>

                {/* תהליך העבודה */}
                <article id="process" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                      תהליך איתור נזילות מקצועי
                    </h2>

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
                <article id="prices" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                      מחירון איתור נזילות 2024
                    </h2>
                    
                    <div className="grid gap-8">
                      {/* Price Packages */}
                      <div className="grid md:grid-cols-3 gap-6">
                        {[
                          {
                            title: "בדיקה בסיסית",
                            price: "1,200",
                            includes: [
                              "בדיקה במצלמה תרמית",
                              "דוח בסיסי",
                              "איתור נזילה בודדת",
                              "חריות ל-6 חודשים"
                            ]
                          },
                          {
                            title: "בדיקה מקיפה",
                            price: "1,800",
                            isPopular: true,
                            includes: [
                              "בדיקה משולבת - תרמית ואקוסטית",
                              "דוח מפורט כולל תמונות",
                              "איתור מספר נזילות",
                              "מיפוי מלא של הנזילות",
                              "אחריות לשנה",
                              "ייעוץ מקצועי לתיקון"
                            ]
                          },
                          {
                            title: "חבילת פרימיום",
                            price: "2,400",
                            includes: [
                              "בדיקה מקיפה בכל הטכנולוגיות",
                              "מיפוי תלת מימדי",
                              "דוח פרימיום מפורט",
                              "איתור נזילות ללא הגבלה",
                              "אחריות מורחבת לשנתיים",
                              "ליווי מקצועי לתיקון",
                              "בדיקה חוזרת חינם"
                            ]
                          }
                        ].map((plan, index) => (
                          <div 
                            key={index}
                            className={`relative bg-white rounded-xl p-6 border ${
                              plan.isPopular ? 'border-blue-500 shadow-lg' : 'border-gray-200'
                            }`}
                          >
                            {plan.isPopular && (
                              <div className="absolute -top-4 right-1/2 transform translate-x-1/2">
                                <div className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                                  מומלץ
                                </div>
                              </div>
                            )}
                            <div className="text-center mb-6">
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.title}</h3>
                              <div className="text-3xl font-bold">
                                ₪{plan.price}
                                <span className="text-sm font-normal text-gray-500">+ מע"מ</span>
                              </div>
                            </div>
                            <ul className="space-y-3 mb-6">
                              {plan.includes.map((feature, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-gray-700">
                                  <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                            <button
                              className={`w-full py-3 rounded-xl font-bold transition-colors ${
                                plan.isPopular
                                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                              }`}
                            >
                              הזמן עכשיו
                            </button>
                          </div>
                        ))}
                      </div>
{/* Interactive Cost Calculator - NEW */}
                <section className="py-16 bg-white">
                  <div className="container mx-auto px-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      viewport={{ once: true }}
                      className="text-center mb-12"
                    >
                      <h2 className="text-4xl font-bold text-gray-900 mb-4">מחשבון עלויות</h2>
                      <p className="text-xl text-gray-600">קבלו הערכת מחיר מיידית לשירות איתור נזילות</p>
                    </motion.div>

                    <div className="max-w-4xl mx-auto">
                      <div className="bg-blue-50 rounded-2xl p-8 shadow-lg">
                        <div className="grid md:grid-cols-2 gap-8">
                          {/* Calculator Form */}
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">פרטי הנזילה</h3>
                            <div className="space-y-4">
                              <div>
                                <label className="block text-gray-700 font-medium mb-2">סוג הנזילה</label>
                                <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                  <option value="wall">נזילה בקיר</option>
                                  <option value="floor">נזילה ברצפה</option>
                                  <option value="ceiling">נזילה בתקרה</option>
                                  <option value="pipe">נזילה בצנרת</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-gray-700 font-medium mb-2">גודל הדירה</label>
                                <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                  <option value="small">עד 80 מ"ר</option>
                                  <option value="medium">80-120 מ"ר</option>
                                  <option value="large">120-200 מ"ר</option>
                                  <option value="xlarge">מעל 200 מ"ר</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-gray-700 font-medium mb-2">דחיפות</label>
                                <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                  <option value="normal">רגיל</option>
                                  <option value="urgent">דחוף</option>
                                  <option value="emergency">חירום</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-gray-700 font-medium mb-2">שעת הקריאה</label>
                                <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                  <option value="day">שעות היום (8:00-20:00)</option>
                                  <option value="night">שעות הלילה (20:00-8:00)</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          {/* Price Estimate */}
                          <div className="bg-white rounded-xl p-6 shadow-lg">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">הערכת מחיר</h3>
                            <div className="space-y-4">
                              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                                <span className="text-gray-600">מחיר בסיסי</span>
                                <span className="text-xl font-bold text-gray-900">₪1,200</span>
                              </div>
                              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                                <span className="text-gray-600">תוספת גודל</span>
                                <span className="text-xl font-bold text-blue-500">₪200</span>
                              </div>
                              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                                <span className="text-gray-600">תוספת דחיפות</span>
                                <span className="text-xl font-bold text-blue-500">₪300</span>
                              </div>
                              <div className="flex justify-between items-center pb-4">
                                <span className="text-gray-600">סה"כ מוערך</span>
                                <span className="text-3xl font-bold text-blue-600">₪1,700</span>
                              </div>
                              <div className="text-sm text-gray-500 mt-4">
                                * המחיר הסופי עשוי להשתנות בהתאם לממצאים בשטח
                              </div>
                            </div>
                            <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-bold mt-6 hover:bg-blue-600 transition-colors">
                              הזמן בדיקה
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                      {/* Additional Services */}
                      <div className="mt-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">
                          אל תגידו שלא אמרנו
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                          {[
                            {
                              service: "בדיקת תקינות צנרת",
                              price: "800",
                              description: "בדיקה מקיפה של מערכת הצנרת בבית"
                            },
                            {
                              service: "איתור נזילה בגינה",
                              price: "1,200",
                              description: "איתור נזילות בצנרת תת קרקעית"
                            },
                            {
                              service: "דוח מקצועי לביטוח",
                              price: "400",
                              description: "דוח מפורט עבור חברת הביטוח"
                            },
                            {
                              service: "ייעוץ מקצועי",
                              price: "350",
                              description: "ייעוץ והכוונה לפתרון בעיות רטיבות"
                            }
                          ].map((service, index) => (
                            <div key={index} className="bg-gray-50 rounded-xl p-6">
                              <div className="flex justify-between items-start mb-4">
                                <div>
                                  <h4 className="font-bold text-gray-900 mb-1">{service.service}</h4>
                                  <p className="text-gray-600 text-sm">{service.description}</p>
                                </div>
                                <div className="text-xl font-bold text-blue-500">₪{service.price}</div>
                              </div>
                              <button className="w-full py-2 border border-blue-500 text-blue-500 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                                הזמן שירות
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Price Notes */}
                      <div className="bg-yellow-50 border-r-4 border-yellow-500 p-6 rounded-lg">
                        <h4 className="font-bold text-yellow-900 mb-2">הערות חשובות:</h4>
                        <ul className="space-y-2 text-yellow-800">
                          <li>• המחירים אינם כוללים מע"מ</li>
                          <li>• תיתכן תוספת נסיעה לאזורים מרוחקים</li>
                          <li>• בקריאות חירום בין השעות 20:00-07:00 תחול תוספת של 25%</li>
                          <li>• התשלום מתבצע בסיו העבודה</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>

                {/* אזורי שירות */}
                <article id="areas" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                      אזורי שירות
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        {
                          area: "חיפה",
                          time: "30 דקות",
                          neighborhoods: ["הדר", "נווה שאנן", "כרמל", "קריית אליעזר"]
                        },
                        {
                          area: "קריות",
                          time: "30 דקות",
                          neighborhoods: ["קריית חיים", "קריית ים", "קריית מוצקין", "קריית ביאליק"]
                        },
                        {
                          area: "נשר וטירת הכרמל",
                          time: "35 דקות",
                          neighborhoods: ["נשר", "טירת הכרמל", "בן דור", "רמת טבעון"]
                        },
                        {
                          area: "עכו ונהריה",
                          time: "40 דקות",
                          neighborhoods: ["עכו", "נהריה", "כפר ורדים", "מעלות"]
                        }
                      ].map((area, index) => (
                        <div key={index} className="bg-blue-50 rounded-xl p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-900">{area.area}</h3>
                              <div className="text-sm text-blue-600">זמן הגעה: {area.time}</div>
                            </div>
                          </div>
                          <ul className="space-y-2">
                            {area.neighborhoods.map((neighborhood, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-gray-700">
                                <span className="text-blue-500">•</span>
                                {neighborhood}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>

                {/* שאלות נפוצות */}
                <article id="faq" className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden scroll-mt-32">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                      שאלות נפוצות
                    </h2>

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
                </article>

        

                

                

                {/* Enhanced Services Section - NEW */}
                <section id="services" className="py-16 bg-gradient-to-b from-blue-50 to-white scroll-mt-32">
                  <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                      <h2 className="text-4xl font-bold text-gray-900 mb-4">השירותים שלנו</h2>
                      <p className="text-xl text-gray-600 mb-8">פתרונות מקצועיים לכל סוגי הנזילות</p>
                      
                      {/* Search and Filter */}
                      <div className="max-w-3xl mx-auto mb-12">
                        <div className="flex gap-4 mb-6">
                          <div className="relative flex-1">
                            <input
                              type="text"
                              placeholder="חיפוש שירות..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-12"
                            />
                            <svg 
                              className="w-6 h-6 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2} 
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {['הכל', 'איתור נזילות', 'צילום וסקירה', 'בדיקות מקצועיות', 'טיפול ותיקון'].map((category) => (
                            <button
                              key={category}
                              onClick={() => setSelectedCategory(category)}
                              className={`px-4 py-2 rounded-full border transition-colors text-sm font-medium ${
                                selectedCategory === category
                                  ? 'bg-blue-500 text-white border-blue-500'
                                  : 'border-blue-200 text-blue-600 hover:bg-blue-50'
                              }`}
                            >
                              {category}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Categories */}
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {[
                          {
                            title: 'איתור נזילות',
                            count: serviceCategories['איתור נזילות'].length,
                          icon: (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            )
                          },
                          {
                            title: 'צילום וסקירה',
                            count: serviceCategories['צילום וסקירה'].length,
                          icon: (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            )
                          },
                          {
                            title: 'בדיקות מקצועיות',
                            count: serviceCategories['בדיקות מקצועיות'].length,
                          icon: (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            )
                          },
                          {
                            title: 'טיפול ותיקון',
                            count: serviceCategories['טיפול ותיקון'].length,
                          icon: (
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                            </svg>
                            )
                          }
                        ].map((category) => (
                          <button
                            key={category.title}
                            onClick={() => setSelectedCategory(category.title)}
                            className={`bg-white rounded-xl p-6 border transition-colors cursor-pointer group ${
                              selectedCategory === category.title
                                ? 'border-blue-500 shadow-lg'
                                : 'border-gray-100 hover:border-blue-200'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-blue-500 transition-colors ${
                                selectedCategory === category.title
                                  ? 'bg-blue-100'
                                  : 'bg-blue-50 group-hover:bg-blue-100'
                              }`}>
                                {category.icon}
                              </div>
                              <div>
                                <h3 className={`font-bold transition-colors ${
                                  selectedCategory === category.title
                                    ? 'text-blue-600'
                                    : 'text-gray-900 group-hover:text-blue-600'
                                }`}>{category.title}</h3>
                                <p className="text-sm text-gray-500">{category.count} שירותים</p>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredServices.map((service, index) => (
                        <Link
                          key={index}
                          href={service.href}
                          className="group bg-gradient-to-br from-white to-blue-50/50 rounded-xl p-5 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
                          aria-label={`קרא עוד על ${service.title}`}
                        >
                          {/* Popular Badge */}
                          {index < 3 && (
                            <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                              פופולרי
                          </div>
                          )}
                          
                          <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-3 group-hover:bg-blue-100 transition-colors">
                            {React.cloneElement(service.icon, {
                              'aria-hidden': true,
                              role: 'presentation'
                            })}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-1.5 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                          <p className="text-gray-600 mb-3 text-sm line-clamp-2">{service.description}</p>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            {service.features.map((feature, idx) => (
                              <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-600">
                                {feature}
                              </span>
                            ))}
                          </div>
                          
                          {/* Estimated Price and Time */}
                          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                            <span className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              החל מ-₪500
                            </span>
                            <span className="flex items-center gap-1">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              כ-60 דקות
                            </span>
                          </div>

                          <div className="mt-3 text-blue-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                            קרא עוד
                            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Contact Form */}
                <div id="contact" className="bg-white rounded-xl shadow-lg overflow-hidden scroll-mt-32">
                  <div className="bg-blue-500 px-6 py-4">
                    <h3 className="text-xl font-bold text-white">
                      צריכים עזרה מקצועית?
                    </h3>
                  </div>
                  <div className="p-6">
                    <form className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          שם מלא
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          טלפון
                        </label>
                        <input
                          type="tel"
                          className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        /></div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            כתובת
                          </label>
                          <input
                            type="text"
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            פרטי הבעיה
                          </label>
                          <textarea
                            rows={4}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full bg-blue-500 text-white py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors"
                        >
                          שלח בקשה
                        </button>
                      </form>
                    </div>
                  </div>
  
                  {/* Emergency Contact */}
                  <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                    <h3 className="text-xl font-bold text-red-900 mb-4">
                      קריאת חירום 24/7
                    </h3>
                    <p className="text-red-800 mb-4">
                      יש לכם נזילה דחופה? אנחנו כאן 24 שעות ביממה, 7 ימים בשבוע
                    </p>
                    <a
                      href="tel:052-4516082"
                      className="bg-red-500 text-white w-full py-3 rounded-lg font-bold text-center block hover:bg-red-600 transition-colors"
                    >
                      ייגו עכשיו: 052-4516082
                    </a>
                  </div>
  
                  {/* Why Choose Us */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">למה לבחור בנו?</h3>
                    <ul className="space-y-4">
                      {[
                        {
                          title: "ניסיון מוכח",
                          text: "מל 20 שנות ניסיון באיתור נזילות"
                        },
                        {
                          title: "טכנולוגיה מתקדמת",
                          text: "שימוש בציוד המתקדם ביותר בשוק"
                        },
                        {
                          title: "שירות מהיר",
                          text: "הגעה תוך 30 דקות במקרי חירום"
                        },
                        {
                          title: "אחריות מלאה",
                          text: "אחריות על כל בודה שאנחנו מבצעים"
                        }
                      ].map((item, index) => (
                        <li key={index} className="flex gap-3">
                          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900">{item.title}</h4>
                            <p className="text-gray-600 text-sm">{item.text}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
  
                  {/* Customer Reviews */}
                  <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">המלצות לקוחות</h3>
                    <div className="space-y-4">
                      {[
                        {
                          name: "יוסי כהן",
                          location: "חיפה",
                          rating: 5,
                          text: "מקצועיים ביותר! הגיעו תוך חצי שעה, איתרו את הנזילה ללא הרס וחסכו לי המון כסף."
                        },
                        {
                          name: "שרה וי",
                          location: "קריית מוצקין",
                          rating: 5,
                          text: "שירות מעולה, מקצועי ואדיב. מומלץ בחום!"
                        },
                        {
                          name: "דוד ישראלי",
                          location: "קריות",
                          rating: 5,
                          text: "הצוות המקצועי הטוב ביותר שיצא לי לעבוד איתו. איתרו נזילה מורכבת שאחרים לא הצליחו למצוא."
                        }
                      ].map((review, index) => (
                        <div key={index} className="pb-4 border-b border-gray-100 last:border-0">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <div className="font-bold text-gray-900">{review.name}</div>
                              <div className="text-sm text-gray-500">{review.location}</div>
                            </div>
                            <div className="flex items-center">
                              {[...Array(review.rating)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-600">{review.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories Section - NEW */}
      <section id="success-stories" className="py-16 bg-gradient-to-b from-white to-blue-50 scroll-mt-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">סיפורי הצלחה</h2>
            <p className="text-xl text-gray-600">לקוחות מספרים על החוויה שלהם איתנו</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "הצלת דירה מנזקי רטיבות",
                location: "חיפה",
                description: "איתרנו נזילה סמויה שגרמה לנזק של עשרות אלפי שקלים",
                saving: "50,000",
                time: "30",
                image: "/images/success-1.jpg"
              },
              {
                title: "מניעת נזק בבניין משותף",
                location: "קריות",
                description: "איתור מהיר של נזילה בצנרת ראשית מנע נזק לכל הדיירים",
                saving: "75,000",
                time: "45",
                image: "/images/success-2.jpg"
              },
              {
                title: "הצלת עסק מהצפה",
                location: "נשר",
                description: "איתור נזילה תת קרקעית שאיימה על המשך פעילות העסק",
                saving: "100,000",
                time: "60",
                image: "/images/success-3.jpg"
              }
            ].map((story, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <div className="relative h-48">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-1">{story.title}</h3>
                    <p className="text-blue-200">{story.location}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4">{story.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-blue-600">₪{story.saving}</div>
                      <div className="text-sm text-gray-600">חיסכון כספי</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-green-600">{story.time} דקות</div>
                      <div className="text-sm text-gray-600">זמן הגעה</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  
        {/* Call to Action */}
        <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              חוששים שיש לכם נזילה? אל תחכו!
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              איתור נזילה בשלב מוקדם יכול לחסוך לכם אלפי שקלים בנזקים.
              אנחנו כאן 24/7 לכל קריאה.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="tel:052-4516082"
                className="bg-white text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                התקשרו עכשיו
              </a>
              <a 
                href="#contact"
                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors"
              >
                השאירו פרטים
              </a>
            </div>
          </div>
        </section>
  
        
        {/* Image Gallery Section - NEW */}
        <section id="gallery" className="py-16 bg-white scroll-mt-32">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">גלריית עבודות</h2>
              <p className="text-xl text-gray-600">תיעוד מקצועי של תהליך איתור וטיפול בנזילות</p>
            </motion.div>

            {/* Before/After Gallery */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {[
                {
                  title: "איתור נזילה בקיר חדר רחצה",
                  description: "נזילה סמויה שהתגלתה באמצעות מצלמה תרמית",
                  before: "https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg",
                  after: "https://images.pexels.com/photos/5691623/pexels-photo-5691623.jpeg",
                  saving: "15,000"
                },
                {
                  title: "טיפול בנזילה תת רצפתית",
                  description: "איתור מדויק של נזילה מתחת לריצוף ללא הרס מיותר",
                  before: "https://images.pexels.com/photos/5691624/pexels-photo-5691624.jpeg",
                  after: "https://images.pexels.com/photos/5691625/pexels-photo-5691625.jpeg",
                  saving: "25,000"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <div className="text-blue-600 font-bold mb-4">
                      חיסכון מוערך: ₪{item.saving}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 p-2">
                    <div className="relative aspect-square">
                      <Image
                        src={item.before}
                        alt={`לפני - ${item.title}`}
                        fill
                        className="object-cover rounded-lg"
                      />
                      <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        לפני
                      </div>
                    </div>
                    <div className="relative aspect-square">
                      <Image
                        src={item.after}
                        alt={`אחרי - ${item.title}`}
                        fill
                        className="object-cover rounded-lg"
                      />
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                        אחרי
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Thermal Imaging Gallery */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">צילומים תרמיים</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "איתור נזילה בקיר",
                    image: "https://images.pexels.com/photos/5473957/pexels-photo-5473957.jpeg",
                    description: "זיהוי נזילה סמויה באמצעות מצלמה תרמית"
                  },
                  {
                    title: "בדיקת רטיבות ברצפה",
                    image: "https://images.pexels.com/photos/5473956/pexels-photo-5473956.jpeg",
                    description: "מיפוי פיזור המים מתחת לריצוף"
                  },
                  {
                    title: "איתור נזילה בתקרה",
                    image: "https://images.pexels.com/photos/5473955/pexels-photo-5473955.jpeg",
                    description: "זיהוי מוקד רטיבות בתקרת הבית"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden"
                  >
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Equipment Gallery */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">הציוד המתקדם שלנו</h3>
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  {
                    title: "מצלמה תרמית FLIR E96",
                    image: "https://images.pexels.com/photos/8486972/pexels-photo-8486972.jpeg",
                    description: "דיוק של 0.05°C בזיהוי הבדלי טמפרטורה"
                  },
                  {
                    title: "מערכת גז חנקן",
                    image: "https://images.pexels.com/photos/8486973/pexels-photo-8486973.jpeg",
                    description: "לאיתור נזילות בצנרת תת קרקעית"
                  },
                  {
                    title: "מצלמת צנרת",
                    image: "https://images.pexels.com/photos/8486974/pexels-photo-8486974.jpeg",
                    description: "לצילום פנים צנרת וזיהוי סדקים"
                  },
                  {
                    title: "ציוד אקוסטי",
                    image: "https://images.pexels.com/photos/8486975/pexels-photo-8486975.jpeg",
                    description: "לזיהוי נזילות באמצעות גלי קול"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.8 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden"
                  >
                    <div className="relative aspect-square">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Add BotAndCall Component */}
        <BotAndCall />
        <Footer />
      </div>
    );
  }