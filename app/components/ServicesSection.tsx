"use client";

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Service {
  title: string;
  description: string;
  href: string;
  icon: React.JSX.Element;
  features: string[];
  price?: number;
  duration?: string;
  isPopular?: boolean;
}

interface ServiceCategories {
  'איתור נזילות': string[];
  'צילום וסקירה': string[];
  'בדיקות מקצועיות': string[];
  'טיפול ותיקון': string[];
}

interface ServicesSectionProps {
  services?: Service[];
  serviceCategories?: ServiceCategories;
  className?: string;
  compact?: boolean;
}

// Define default service categories
export const defaultServiceCategories: ServiceCategories = {
  'איתור נזילות': [
    "איתור נזילות במצלמה טרמית",
    "איתור נזילות בגז",
    "איתור נזילות ללא הרס",
    "איתור נזילות מים בצנרת",
    "איתור נזילות בחצר",
    "איתור נזילות איטום",
    "איתור נזילות סיב אופטי"
  ],
  'צילום וסקירה': [
    "צילום קווי ביוב",
    "סקירה טרמוגרפית",
    "איתור תוואי צנרות"
  ],
  'בדיקות מקצועיות': [
    "דו\"ח בתי משפט",
    "בדיקת צנרת לפני קנייה",
    "מאתר נזילות מוסמך"
  ],
  'טיפול ותיקון': [
    "איתור רטיבות",
    "ייבוש תת רצפי",
    "מומחה איתור רטיבות בקיר",
    "איתור חדירת מי גשמים"
  ]
};

// הוספת אובייקטי השירות
export const defaultServices: Service[] = [
  {
    title: "איתור נזילות במצלמה טרמית",
    description: "שימוש בטכנולוגיה מתקדמת לאיתור נזילות מים נסתרות באמצעות מצלמה תרמית, ללא צורך בהרס.",
    href: "/leak-detection/thermal-camera",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    features: ["איתור מדויק", "ללא הרס", "תוצאות מיידיות", "דוח מפורט"],
    price: 450,
    duration: "כשעה",
    isPopular: true
  },
  {
    title: "איתור נזילות בגז",
    description: "איתור נזילות מים באמצעות גז מיוחד שאינו מזיק לסביבה, מאפשר איתור מדויק של נקודת הנזילה.",
    href: "/leak-detection/gas-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    features: ["בטוח לשימוש", "מדויק במיוחד", "ללא נזק לתשתיות", "מתאים לכל סוגי הצנרת"],
    price: 550,
    duration: "כשעתיים"
  },
  {
    title: "איתור נזילות ללא הרס",
    description: "שיטה מתקדמת לאיתור נזילות מים תוך שמירה על שלמות המבנה והתשתיות.",
    href: "/leak-detection/non-destructive",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    features: ["שמירה על המבנה", "איתור מדויק", "חיסכון בעלויות", "פתרון מהיר"],
    price: 400,
    duration: "כשעה וחצי",
    isPopular: true
  },
  {
    title: "איתור נזילות מים בצנרת",
    description: "איתור מדויק של נזילות בצנרת המים באמצעות ציוד מתקדם וטכנולוגיות חדישות.",
    href: "/leak-detection/water-pipe",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    features: ["איתור מדויק", "טיפול מהיר", "מניעת נזקים", "חיסכון במים"],
    price: 500,
    duration: "כשעתיים"
  },
  {
    title: "איתור נזילות בקירות",
    description: "איתור נזילות בקירות באמצעות טכנולוגיה מתקדמת ללא צורך בהרס.",
    href: "/leak-detection/wall-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    features: ["ללא הרס", "איתור מדויק", "טיפול מהיר", "מניעת נזקים"],
    price: 600,
    duration: "כשעתיים"
  },
  {
    title: "איתור נזילות מתחת לריצוף",
    description: "איתור נזילות מתחת לריצוף באמצעות ציוד מתקדם וטכנולוגיות חדישות.",
    href: "/leak-detection/floor-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["איתור מדויק", "ללא הרס", "טיפול מהיר", "מניעת נזקים"],
    price: 700,
    duration: "3-4 שעות"
  },
  {
    title: "איתור נזילות בגג",
    description: "איתור נזילות בגג באמצעות ציוד מתקדם וטכנולוגיות חדישות.",
    href: "/leak-detection/rain-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10M9 21h6" />
      </svg>
    ),
    features: ["איתור מדויק", "טיפול מהיר", "מניעת נזקים", "איטום מקצועי"],
    price: 800,
    duration: "3-4 שעות"
  },
  {
    title: "איתור נזילות איטום",
    description: "איתור נזילות באיטום באמצעות ציוד מתקדם וטכנולוגיות חדישות.",
    href: "/leak-detection/sealing-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["איתור מדויק", "טיפול מהיר", "מניעת נזקים", "איטום מקצועי"],
    price: 900,
    duration: "4-5 שעות"
  },
  {
    title: "איתור נזילות סיב אופטי",
    description: "איתור נזילות באמצעות טכנולוגיית סיב אופטי מתקדמת.",
    href: "/leak-detection/fiber-optic",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["טכנולוגיה מתקדמת", "דיוק מרבי", "ללא הרס", "פתרון מהיר"],
    price: 1000,
    duration: "2-3 שעות",
    isPopular: true
  },
  {
    title: "צילום קווי ביוב",
    description: "צילום מקצועי של קווי ביוב באמצעות מצלמת אינספקציה מתקדמת לאיתור סתימות ובעיות.",
    href: "/leak-detection/sewer-inspection",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    features: ["צילום HD", "דוח מפורט", "איתור סתימות", "המלצות לטיפול"],
    price: 600,
    duration: "עד 3 שעות",
    isPopular: true
  },
  {
    title: "סקירה טרמוגרפית",
    description: "סקירה מקיפה באמצעות מצלמה תרמית לאיתור נזילות ובעיות איטום.",
    href: "/leak-detection/thermographic",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    features: ["סקירה מקיפה", "דוח מפורט", "איתור בעיות", "המלצות לטיפול"],
    price: 800,
    duration: "2-3 שעות"
  },
  {
    title: "בדיקת צנרת לפני קנייה",
    description: "בדיקה מקיפה של מערכת הצנרת בנכס לפני רכישה למניעת הפתעות לא נעימות.",
    href: "/leak-detection/pre-purchase",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
      </svg>
    ),
    features: ["בדיקה מקיפה", "דוח מפורט", "צילום וידאו", "המלצות לתיקונים"],
    price: 800,
    duration: "3-4 שעות",
    isPopular: true
  },
  {
    title: "דו\"ח בתי משפט",
    description: "הכנת דוח מקצועי ומפורט לבתי משפט הכולל ממצאים, תמונות והמלצות לטיפול.",
    href: "/leak-detection/court-report",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    features: ["דוח מפורט", "תיעוד מצולם", "חוות דעת מומחה", "המלצות לתיקון"],
    price: 1200,
    duration: "3-5 ימי עבודה",
    isPopular: true
  },
  {
    title: "מאתר נזילות מוסמך",
    description: "שירותי איתור נזילות על ידי מומחה מוסמך עם ניסיון רב.",
    href: "/leak-detection/liquidity-certified",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    features: ["מומחה מוסמך", "ניסיון רב", "שירות מקצועי", "אחריות מלאה"],
    price: 1000,
    duration: "לפי הצורך"
  },
  {
    title: "איתור נזילות בחצר",
    description: "איתור נזילות בחצר ובגינה באמצעות ציוד מתקדם.",
    href: "/leak-detection/yard-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    features: ["איתור מדויק", "ללא חפירה מיותרת", "טיפול מהיר", "מניעת נזקים"],
    price: 700,
    duration: "2-3 שעות"
  },
  {
    title: "איתור רטיבות",
    description: "איתור מקורות רטיבות וטיפול בבעיות לחות.",
    href: "/leak-detection/moisture",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: ["איתור מקצועי", "טיפול שורש", "מניעת עובש", "פתרונות יעילים"],
    price: 500,
    duration: "2-3 שעות"
  },
  {
    title: "ייבוש תת רצפי",
    description: "ייבוש מקצועי של אזורים תת רצפתיים לאחר נזילות.",
    href: "/leak-detection/underfloor-drying",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: ["ייבוש מקצועי", "מניעת נזקים", "טיפול מהיר", "תוצאות מובטחות"],
    price: 1500,
    duration: "מספר ימים"
  },
  {
    title: "מומחה איתור רטיבות בקיר",
    description: "איתור מקצועי של רטיבות בקירות וטיפול בבעיה.",
    href: "/leak-detection/wall-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    features: ["איתור מקצועי", "טיפול שורש", "מניעת עובש", "פתרונות יעילים"],
    price: 600,
    duration: "2-3 שעות"
  },
  {
    title: "איתור חדירת מי גשמים",
    description: "איתור וטיפול בחדירת מי גשמים לבית.",
    href: "/leak-detection/rain-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    features: ["איתור מקצועי", "טיפול מהיר", "מניעת נזקים", "פתרונות יעילים"],
    price: 700,
    duration: "2-3 שעות"
  },
  {
    title: "איתור תוואי צנרות",
    description: "איתור וסימון תוואי צנרת מים וביוב.",
    href: "/leak-detection/pipe-route",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.276A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    features: ["מיפוי מדויק", "סימון ברור", "תיעוד מפורט", "המלצות לתחזוקה"],
    price: 800,
    duration: "3-4 שעות"
  }
];

export default function ServicesSection({ services = defaultServices, serviceCategories = defaultServiceCategories, className = '', compact = false }: ServicesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('איתור נזילות');
  const [sortBy, setSortBy] = useState<'default' | 'az' | 'za'>('default');

  // Filter and sort services
  const filteredServices = useMemo(() => {
    let filtered = services.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (selectedCategory === 'הכל') {
        return matchesSearch;
      }

      return matchesSearch && serviceCategories[selectedCategory as keyof ServiceCategories]?.includes(service.title);
    });

    // Sort services
    if (sortBy === 'az') {
      filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'za') {
      filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title));
    }

    return filtered;
  }, [services, searchQuery, selectedCategory, serviceCategories, sortBy]);

  if (compact) {
    return (
      <section className={`py-12 ${className}`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">כל שירותי איתור הנזילות</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {services.filter((s, i, arr) => arr.findIndex((x) => x.href === s.href) === i).map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="px-4 py-2 bg-white border border-blue-100 rounded-full text-blue-700 hover:bg-blue-50 hover:border-blue-300 transition-colors"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-blue-50/30"></div>
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>
      <div className="container mx-auto px-4 max-w-7xl relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
            השירותים שלנו
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            מגוון פתרונות מקצועיים המותאמים לצרכים שלך
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between mb-16">
          <div className="w-full md:w-auto mb-8 md:mb-0">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setSelectedCategory('הכל')}
                className={`group px-8 py-4 rounded-2xl font-medium relative overflow-hidden ${
                  selectedCategory === 'הכל'
                    ? 'text-white shadow-2xl shadow-blue-500/20'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <div className={`absolute inset-0 transition-all duration-300 ${
                  selectedCategory === 'הכל'
                    ? 'opacity-100 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 background-animate'
                    : 'opacity-0 bg-white'
                }`}></div>
                <div className={`absolute inset-0 transition-opacity duration-300 ${
                  selectedCategory === 'הכל'
                    ? 'opacity-0'
                    : 'opacity-100 bg-white border-2 border-gray-100 group-hover:border-blue-200'
                }`}></div>
                <span className="relative">הכל</span>
                {selectedCategory === 'הכל' && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 animate-pulse"></div>
                )}
              </button>
              {Object.keys(serviceCategories).map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`group px-8 py-4 rounded-2xl font-medium relative overflow-hidden ${
                    selectedCategory === category
                      ? 'text-white shadow-2xl shadow-blue-500/20'
                      : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  <div className={`absolute inset-0 transition-all duration-300 ${
                    selectedCategory === category
                      ? 'opacity-100 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 background-animate'
                      : 'opacity-0 bg-white'
                  }`}></div>
                  <div className={`absolute inset-0 transition-opacity duration-300 ${
                    selectedCategory === category
                      ? 'opacity-0'
                      : 'opacity-100 bg-white border-2 border-gray-100 group-hover:border-blue-200'
                  }`}></div>
                  <span className="relative">{category}</span>
                  {selectedCategory === category && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 animate-pulse"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full md:w-auto flex gap-4 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'default' | 'az' | 'za')}
                className="appearance-none w-48 px-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 text-lg transition-all duration-300 bg-white/90 backdrop-blur-xl shadow-xl shadow-blue-500/5 cursor-pointer"
              >
                <option value="default">מיון לפי</option>
                <option value="az">א-ת</option>
                <option value="za">ת-א</option>
              </select>
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
              <input
                type="text"
                placeholder="חיפוש שירות..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-80 px-8 py-4 rounded-2xl border-2 border-gray-100 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/20 text-lg transition-all duration-300 placeholder:text-gray-400 bg-white/90 backdrop-blur-xl shadow-xl shadow-blue-500/5"
              />
              <svg 
                className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-blue-500 transition-transform duration-300 group-hover:scale-110"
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
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute left-16 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="text-gray-500 text-xl">
              לא נמצאו תוצאות עבור "{searchQuery}"
            </div>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-4 px-6 py-3 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-300"
            >
              נקה חיפוש
            </button>
          </motion.div>
        ) : (
          <motion.div 
            className={`grid md:grid-cols-3 lg:grid-cols-3 gap-6 ${className}`}
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            {filteredServices.map((service, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 1, y: 20 },
                  show: { 
                    opacity: 1, 
                    y: 0,
                    transition: {
                      type: "spring",
                      bounce: 0.3
                    }
                  }
                }}
                whileHover={{ 
                  scale: 1.03,
                  y: -5
                }}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[20px] blur opacity-0 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-white rounded-[16px] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-gray-100/80 overflow-hidden">
                  {service.isPopular && (
                    <motion.div 
                      initial={{ opacity: 1, scale: 1, rotate: -45 }}
                      whileInView={{ 
                        opacity: 1, 
                        scale: 1, 
                        rotate: -12,
                        transition: {
                          type: "spring",
                          bounce: 0.5,
                          duration: 0.6,
                          delay: 0.2
                        }
                      }}
                      viewport={{ once: true, margin: "-100px" }}
                      className="absolute -top-1 left-0 z-10 transform translate-x-4">
                      <div className="relative">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-30"></div>
                        <div className="relative px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-medium rounded-full shadow-lg shadow-blue-500/20 border border-white/20">
                          פופולרי 🔥
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-500"></div>
                  </div>
                  <Link href={service.href} className="block relative h-full">
                    <div className="flex flex-col h-full">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="flex-shrink-0 relative">
                          <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur-md opacity-0 group-hover:opacity-30 transition duration-500"></div>
                          <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-2 rounded-lg group-hover:scale-110 transition-transform duration-500">
                            <div className="text-blue-600 transform group-hover:rotate-6 transition-transform duration-300">
                              {React.cloneElement(service.icon, { className: 'w-6 h-6' })}
                            </div>
                          </div>
                        </div>
                        <h3 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 group-hover:from-blue-600 group-hover:via-blue-500 group-hover:to-indigo-600 transition-all duration-300">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed line-clamp-2">
                        {service.description}
                      </p>
                      
                      <div className="flex items-center gap-4 mb-4 text-sm">
                        {service.price && (
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-gray-500">החל מ-</span>
                            <span className="font-bold text-blue-600">₪{service.price}</span>
                          </div>
                        )}
                        {service.duration && (
                          <div className="flex items-center gap-1 text-gray-600">
                            <svg 
                              className="w-4 h-4 text-blue-500" 
                              fill="none" 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path 
                                strokeLinecap="round" 
                                strokeLinejoin="round" 
                                strokeWidth={2} 
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                              />
                            </svg>
                            <span className="text-xs">{service.duration}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.features.map((feature, idx) => (
                          <div 
                            key={idx} 
                            className="group/item relative inline-flex items-center gap-1 px-2 py-1 bg-gradient-to-br from-gray-50 to-blue-50/50 hover:from-blue-50 hover:to-indigo-50/50 rounded-lg transition-all duration-300 border border-gray-100 hover:border-blue-200 w-[calc(50%-0.25rem)]"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 to-blue-400/0 group-hover/item:from-blue-400/5 group-hover/item:to-indigo-400/5 rounded-lg transition-all duration-500"></div>
                            <div className="relative flex items-center gap-1 w-full">
                              <div className="flex-shrink-0 w-4 h-4 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100/50 flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                                <svg 
                                  className="w-2 h-2 text-blue-500 transform group-hover/item:rotate-6 transition-all duration-300" 
                                  fill="none" 
                                  stroke="currentColor" 
                                  viewBox="0 0 24 24"
                                >
                                  <path 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    strokeWidth={2.5} 
                                    d="M5 13l4 4L19 7" 
                                  />
                                </svg>
                              </div>
                              <span className="text-xs font-medium text-gray-700 group-hover/item:text-blue-600 transition-colors duration-300 truncate">
                                {feature}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="relative mt-auto">
                        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent group-hover:opacity-0 transition-opacity duration-300"></div>
                        <div className="flex items-center justify-between">
                          <div className="relative overflow-hidden">
                            <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-1 text-blue-600 hover:text-blue-700">
                              <span className="text-sm font-medium">קרא עוד</span>
                              <svg 
                                className="w-4 h-4 transform rotate-180" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path 
                                  strokeLinecap="round" 
                                  strokeLinejoin="round" 
                                  strokeWidth={2} 
                                  d="M15 19l-7-7 7-7" 
                                />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
} 