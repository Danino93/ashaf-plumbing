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
  'שירותי אינסטלציה': string[];
  'שירותי ביוב': string[];
  'התקנות': string[];
  'תיקונים': string[];
}

interface PlumberServicesSectionProps {
  services?: Service[];
  serviceCategories?: ServiceCategories;
  className?: string;
}

// הגדרת קטגוריות שירות ברירת מחדל
export const defaultServiceCategories: ServiceCategories = {
  'שירותי אינסטלציה': [
    "תיקון צנרת מים",
    "תיקון צנרת ביוב",
    "שיפוץ חדר מקלחת",
    "הגברת לחץ מים",
    "התקנת אינטרפוץ",
    "חידוש אמבטיה",
    "החלפת ברזים",
    "החלפת צנרת SP",
    "התקנת אסלה",
    "התקנת סנן מים",
    "חנוכיית מים",
    "יועץ אינסטלציה",
    "תיקון ניאגרה סמויה",
    "איטום גגות ומרפסות"
  ],
  'שירותי ביוב': [
    "פתיחת סתימה באמבטיה",
    "פתיחת סתימה בשירותים",
    "פתיחת סתימה בכיור",
    "פתיחת סתימה בביוב",
    "פתיחת סתימת שורשים",
    "פתיחת סתימה במקלחת",
    "טיפול בריחות"
  ],
  'התקנות': [
    "התקנת דוד שמש",
    "התקנת דוד חשמל",
    "מפסק חכם לדוד",
    "התקנת אינטרפוץ",
    "התקנת אסלה",
    "התקנת סנן מים",
    "התקנת חנוכיית מים"
  ],
  'תיקונים': [
    "תיקון דודים",
    "החלפת פלאנץ",
    "גוף חימום לדוד",
    "מאיץ חום לדוד",
    "פורק לחץ בדוד",
    "טרמוסטט לדוד",
    "תיקון ניאגרה סמויה",
    "תיקון נזילות",
    "לחץ מים נמוך",
    "ברז מטפטף",
    "ריח רע בשירותים",
    "ריח רע בכיור",
    "חשבון מים גבוה",
    "ריח של ביוב במקלחת",
    "נזילה בברז",
    "נזילה בסיפון",
    "פיצוץ צינור"
  ]
};

// הגדרת שירותים ברירת מחדל
export const defaultServices: Service[] = [
  {
    title: "תיקון צנרת מים",
    description: "תיקון והחלפת צנרת מים ישנה, טיפול בנזילות ובעיות בצנרת המים. שימוש בחומרים איכותיים ועמידים.",
    href: "/plumbing/water-pipes",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["אחריות מלאה", "חומרים איכותיים", "עבודה מקצועית", "מחירים הוגנים"],
    price: 500,
    duration: "2-3 שעות",
    isPopular: true
  },
  {
    title: "פתיחת סתימות",
    description: "פתיחת סתימות בכיורים, אסלות וביוב באמצעות ציוד מקצועי מתקדם.",
    href: "/services/blockages",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["שירות מהיר", "ציוד מתקדם", "פתרון יסודי", "ניקוי מקיף"],
    price: 250,
    duration: "כשעה",
    isPopular: true
  },
  {
    title: "התקנת דוד שמש",
    description: "התקנת דודי שמש וחשמל, כולל אחריות יצרן ואחריות על ההתקנה.",
    href: "/water-heaters/solar-installation",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: ["אחריות יצרן", "התקנה מקצועית", "שירות מהיר", "מחיר הוגן"],
    price: 2500,
    duration: "4-5 שעות",
    isPopular: true
  },
  {
    title: "שיפוץ חדר מקלחת",
    description: "שיפוץ מקצועי של חדר המקלחת כולל החלפת אביזרים, ריצוף ואיטום.",
    href: "/plumbing/shower-renovation",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
      </svg>
    ),
    features: ["תכנון מקצועי", "חומרים איכותיים", "איטום מושלם", "עיצוב מודרני"],
    price: 15000,
    duration: "שבוע עבודה"
  },
  {
    title: "הגברת לחץ מים",
    description: "התקנת משאבות ופתרונות להגברת לחץ המים בבית.",
    href: "/plumbing/water-pressure",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["פתרון מקצועי", "ציוד איכותי", "התקנה מהירה", "שירות אמין"],
    price: 2000,
    duration: "3-4 שעות"
  },
  {
    title: "התקנת אינטרפוץ",
    description: "התקנת ברז אינטרפוץ חדש או החלפת ישן, כולל אחריות.",
    href: "/plumbing/interputz",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    ),
    features: ["התקנה מקצועית", "אחריות מלאה", "מחיר הוגן", "שירות מהיר"],
    price: 1200,
    duration: "2-3 שעות",
    isPopular: true
  },
  {
    title: "תיקון דודים",
    description: "תיקון כל סוגי הדודים: שמש, חשמל וגז. החלפת חלקים ושדרוג מערכות.",
    href: "/water-heaters/repair",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: ["אחריות מלאה", "חלקים מקוריים", "שירות מהיר", "מחיר הוגן"],
    price: 400,
    duration: "1-2 שעות",
    isPopular: true
  },
  {
    title: "התקנת סנן מים",
    description: "התקנת מערכות סינון מים ביתיות לשיפור איכות מי השתייה.",
    href: "/plumbing/Water-filter",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["מים נקיים", "התקנה מקצועית", "אחריות יצרן", "תחזוקה קלה"],
    price: 1500,
    duration: "2-3 שעות"
  },
  {
    title: "איטום גגות ומרפסות",
    description: "איטום מקצועי של גגות ומרפסות למניעת חדירת מים ורטיבות.",
    href: "/plumbing/roof-sealing",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10M9 21h6" />
      </svg>
    ),
    features: ["חומרים איכותיים", "עבודה מקצועית", "אחריות ארוכה", "מחיר הוגן"],
    price: 3000,
    duration: "2-3 ימים"
  },
  {
    title: "חידוש אמבטיה",
    description: "חידוש וציפוי אמבטיות, כולל תיקוני סדקים ונזקים. שיפוץ מקצועי ואיכותי.",
    href: "/plumbing/bathroom-renovation",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10M9 21h6" />
      </svg>
    ),
    features: ["חומרים איכותיים", "עבודה מקצועית", "אחריות מלאה", "מחיר הוגן"],
    price: 1800,
    duration: "יום עבודה"
  },
  {
    title: "החלפת ברזים",
    description: "החלפת ברזים ישנים בחדשים, תיקון נזילות וטיפול בבעיות לחץ מים.",
    href: "/plumbing/faucets",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    features: ["ברזים איכותיים", "התקנה מקצועית", "אחריות יצרן", "שירות מהיר"],
    price: 300,
    duration: "כשעה"
  },
  {
    title: "החלפת צנרת SP",
    description: "החלפת צנרת ישנה בצנרת SP חדשה ואיכותית, כולל אחריות מלאה.",
    href: "/plumbing/faucets",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["צנרת איכותית", "התקנה מקצועית", "אחריות מלאה", "מחיר הוגן"],
    price: 2500,
    duration: "2-3 ימים",
    isPopular: true
  },
  {
    title: "התקנת אסלה",
    description: "התקנת אסלות חדשות או החלפת ישנות, כולל חיבור לצנרת וביוב.",
    href: "/plumbing/toilet",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["התקנה מקצועית", "אחריות מלאה", "חומרים איכותיים", "שירות מהיר"],
    price: 800,
    duration: "2-3 שעות"
  },
  {
    title: "חנוכיית מים",
    description: "התקנת חנוכיית מים חדשה או החלפת ישנה, כולל חיבור לצנרת.",
    href: "/plumbing/water-manifold",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["התקנה מקצועית", "אחריות מלאה", "חומרים איכותיים", "שירות מהיר"],
    price: 1200,
    duration: "2-3 שעות"
  },
  {
    title: "יועץ אינסטלציה",
    description: "ייעוץ מקצועי בנושאי אינסטלציה, תכנון מערכות ופתרון בעיות.",
    href: "/plumbing/Plumbing-consultant",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    features: ["ייעוץ מקצועי", "ניסיון רב", "פתרונות מותאמים", "שירות אמין"],
    price: 500,
    duration: "שעת ייעוץ"
  },
  {
    title: "תיקון ניאגרה סמויה",
    description: "תיקון והחלפת ניאגרות סמויות, טיפול בנזילות ובעיות הדחה.",
    href: "/plumbing/concealed-tank",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    features: ["תיקון מקצועי", "חלקים מקוריים", "אחריות מלאה", "שירות מהיר"],
    price: 600,
    duration: "2-3 שעות"
  },
  {
    title: "התקנת דוד חשמל",
    description: "התקנת דודי חשמל חדשים או החלפת ישנים, כולל חיבור לחשמל ומים.",
    href: "/water-heaters/electric-installation",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["התקנה מקצועית", "אחריות יצרן", "חומרים איכותיים", "שירות מהיר"],
    price: 2000,
    duration: "4-5 שעות",
    isPopular: true
  },
  {
    title: "מפסק חכם לדוד",
    description: "התקנת מפסק חכם לשליטה ובקרה על דוד החשמל מהטלפון.",
    href: "/water-heaters/smart-switch",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    features: ["שליטה מהנייד", "חיסכון בחשמל", "התקנה קלה", "אפליקציה חינמית"],
    price: 400,
    duration: "כשעה"
  },
  {
    title: "החלפת פלאנץ",
    description: "החלפת פלאנץ בדוד שמש או חשמל, כולל אטמים וברגים חדשים.",
    href: "/water-heaters/flange-replacement",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    features: ["חלקים מקוריים", "אחריות מלאה", "תיקון מהיר", "מחיר הוגן"],
    price: 350,
    duration: "1-2 שעות"
  },
  {
    title: "גוף חימום לדוד",
    description: "החלפת גוף חימום בדוד חשמל, כולל בדיקת תקינות ואחריות.",
    href: "/water-heaters/heating-element",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: ["חלקים מקוריים", "אחריות יצרן", "התקנה מקצועית", "בדיקת תקינות"],
    price: 450,
    duration: "1-2 שעות"
  },
  {
    title: "מאיץ חום לדוד",
    description: "התקנת מאיץ חום לשיפור יעילות דוד השמש בימים קרים.",
    href: "/water-heaters/heat-accelerator",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["חיסכון באנרגיה", "התקנה מקצועית", "אחריות יצרן", "יעילות מוכחת"],
    price: 600,
    duration: "2-3 שעות"
  },
  {
    title: "פורק לחץ בדוד",
    description: "התקנה או החלפה של פורק לחץ בדוד שמש למניעת נזקים.",
    href: "/water-heaters/pressure-relief",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    features: ["בטיחות מרבית", "חלקים מקוריים", "התקנה מקצועית", "אחריות"],
    price: 250,
    duration: "כשעה"
  },
  {
    title: "טרמוסטט לדוד",
    description: "החלפת טרמוסטט בדוד חשמל לשליטה מדויקת בטמפרטורה.",
    href: "/water-heaters/thermostat",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: ["דיוק בטמפרטורה", "חיסכון בחשמל", "התקנה מקצועית", "אחריות"],
    price: 300,
    duration: "כשעה"
  },
  {
    title: "דוד שמש חכם",
    description: "שדרוג דוד השמש למערכת חכמה עם שליטה מהטלפון וחיסכון באנרגיה.",
    href: "/water-heaters/smart-solar",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    features: ["שליטה מהנייד", "חיסכון באנרגיה", "מעקב צריכה", "התראות חכמות"],
    price: 2500,
    duration: "4-5 שעות",
    isPopular: true
  },
  {
    title: "שעון לדוד חשמל",
    description: "התקנת שעון דיגיטלי לדוד חשמל לתזמון חימום המים וחיסכון בחשמל.",
    href: "/water-heaters/electric-timer",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["תכנות פשוט", "חיסכון בחשמל", "התקנה מקצועית", "אחריות"],
    price: 350,
    duration: "כשעה"
  },
  {
    title: "חמם מהיר לדוד",
    description: "התקנת מערכת חימום מהיר למים חמים מיידיים ללא המתנה.",
    href: "/water-heaters/quick-heater",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["חימום מהיר", "חיסכון באנרגיה", "התקנה מקצועית", "אחריות יצרן"],
    price: 1500,
    duration: "2-3 שעות"
  },
  {
    title: "קולט שמש",
    description: "התקנה או החלפה של קולט שמש לדוד, כולל חיבור וכיוון.",
    href: "/water-heaters/solar-collector",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    features: ["קולט איכותי", "התקנה מקצועית", "אחריות יצרן", "כיוון מדויק"],
    price: 1800,
    duration: "3-4 שעות"
  },
  {
    title: "פתיחת סתימה באמבטיה",
    description: "פתיחת סתימות באמבטיה באמצעות ציוד מקצועי מתקדם, כולל ניקוי יסודי של הצנרת.",
    href: "/plumbing/blockages/bath",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["שירות מהיר", "ציוד מתקדם", "ניקוי יסודי", "אחריות מלאה"],
    price: 250,
    duration: "כשעה",
    isPopular: true
  },
  {
    title: "פתיחת סתימה בשירותים",
    description: "פתיחת סתימות בשירותים וטיפול בבעיות ביוב, כולל ניקוי מקיף של הצנרת.",
    href: "/plumbing/blockages/toilet",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["טיפול מהיר", "ציוד מקצועי", "ניקוי יסודי", "מחיר הוגן"],
    price: 300,
    duration: "1-2 שעות",
    isPopular: true
  },
  {
    title: "פתיחת סתימה בכיור",
    description: "פתיחת סתימות בכיור המטבח או האמבטיה, כולל ניקוי הסיפון וצנרת הניקוז.",
    href: "/plumbing/blockages/sink",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["שירות מהיר", "ניקוי יסודי", "מחיר הוגן", "אחריות"],
    price: 200,
    duration: "כשעה"
  },
  {
    title: "פתיחת סתימה בביוב",
    description: "פתיחת סתימות בקווי הביוב הראשיים באמצעות ציוד מקצועי וטכנולוגיה מתקדמת.",
    href: "/plumbing/blockages/sewage",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["ציוד מתקדם", "טיפול שורש", "ניקוי יסודי", "שירות מקצועי"],
    price: 500,
    duration: "2-3 שעות",
    isPopular: true
  },
  {
    title: "פתיחת סתימת שורשים",
    description: "איתור וטיפול במקור הריחות הרעים ממערכת הביוב, כולל ניקוי וחיטוי.",
    href: "/plumbing/blockages/blockage-Roots",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    features: ["איתור מקור", "טיפול יסודי", "חיטוי מקיף", "פתרון קבוע"],
    price: 400,
    duration: "2-3 שעות"
  },
  {
    title: "פתיחת סתימה במקלחת",
    description: "פתיחת סתימות במקלחת וניקוי יסודי של נקודות הניקוז ומחסומי הריח.",
    href: "/plumbing/blockages/shower",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["טיפול מהיר", "ניקוי יסודי", "מחיר הוגן", "אחריות"],
    price: 250,
    duration: "כשעה"
  },
  {
    title: "טיפול בריחות",
    description: "איתור וטיפול במקור הריחות הרעים ממערכת הביוב, כולל ניקוי וחיטוי.",
    href: "/plumbing/plumbing-problems/sink-smell",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    features: ["איתור מקור", "טיפול יסודי", "חיטוי מקיף", "פתרון קבוע"],
    price: 400,
    duration: "2-3 שעות"
  },
  {
    title: "לחץ מים נמוך",
    description: "טיפול בבעיות לחץ מים נמוך, איתור הגורם לבעיה ופתרון מקצועי.",
    href: "/plumbing/plumbing-problems/low-water-pressure",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: ["איתור מקור הבעיה", "פתרון מקצועי", "שיפור לחץ המים", "בדיקה מקיפה"],
    price: 300,
    duration: "1-2 שעות"
  },
  {
    title: "ברז מטפטף",
    description: "תיקון ברזים מטפטפים והחלפת חלקים פגומים למניעת בזבוז מים.",
    href: "/plumbing/plumbing-problems/dripping-faucet",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["תיקון מהיר", "חלקים מקוריים", "חיסכון במים", "אחריות"],
    price: 200,
    duration: "כשעה"
  },
  {
    title: "ריח רע בשירותים",
    description: "איתור וטיפול במקור הריחות הרעים בשירותים, כולל ניקוי וחיטוי.",
    href: "/plumbing/plumbing-problems/toilet-smell",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    features: ["איתור מקור", "ניקוי יסודי", "חיטוי מקיף", "פתרון קבוע"],
    price: 350,
    duration: "1-2 שעות"
  },
  {
    title: "חשבון מים גבוה",
    description: "איתור נזילות סמויות וגורמים לצריכת מים גבוהה, כולל פתרונות לחיסכון.",
    href: "/plumbing/plumbing-problems/high-water-bill",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    features: ["איתור נזילות", "בדיקת מערכות", "פתרונות חיסכון", "דוח מפורט"],
    price: 400,
    duration: "2-3 שעות"
  },
  {
    title: "ריח של ביוב במקלחת",
    description: "טיפול בריחות ביוב במקלחת, איתור וטיפול בבעיות אוורור וניקוז.",
    href: "/plumbing/plumbing-problems/shower-sewage-smell",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    features: ["איתור מקור", "ניקוי מקיף", "תיקון אוורור", "חיטוי יסודי"],
    price: 350,
    duration: "1-2 שעות"
  },
  {
    title: "נזילה בברז",
    description: "תיקון נזילות בברזים, החלפת אטמים וחלקים פגומים.",
    href: "/plumbing/plumbing-problems/faucet-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["תיקון מהיר", "חלקים מקוריים", "אחריות מלאה", "מחיר הוגן"],
    price: 200,
    duration: "כשעה"
  },
  {
    title: "נזילה בסיפון",
    description: "תיקון נזילות בסיפון הכיור, החלפת חלקים פגומים ואיטום מחדש.",
    href: "/plumbing/plumbing-problems/siphon-leak",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    features: ["תיקון מקצועי", "חלקים איכותיים", "איטום מושלם", "אחריות"],
    price: 250,
    duration: "כשעה"
  },
  {
    title: "פיצוץ צינור",
    description: "טיפול מיידי בפיצוצי צנרת, תיקון או החלפת הצינור הפגום.",
    href: "/plumbing/plumbing-problems/pipe-burst",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    features: ["טיפול מיידי", "תיקון מקצועי", "צנרת איכותית", "אחריות מלאה"],
    price: 800,
    duration: "2-4 שעות",
    isPopular: true
  }
];

export default function PlumberServicesSection({ services = defaultServices, serviceCategories = defaultServiceCategories, className = '' }: PlumberServicesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('שירותי אינסטלציה');
  const [sortBy, setSortBy] = useState<'default' | 'az' | 'za'>('default');

  // סינון ומיון שירותים
  const filteredServices = useMemo(() => {
    let filtered = services.filter(service => {
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (selectedCategory === 'הכל') {
        return matchesSearch;
      }

      return matchesSearch && serviceCategories[selectedCategory as keyof ServiceCategories]?.includes(service.title);
    });

    // מיון שירותים
    if (sortBy === 'az') {
      filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'za') {
      filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title));
    }

    return filtered;
  }, [services, searchQuery, selectedCategory, serviceCategories, sortBy]);

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-blue-50/30"></div>
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>
      <div className="container mx-auto px-4 max-w-7xl relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-4">
            שירותי אינסטלציה
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            פתרונות אינסטלציה מקצועיים לכל צורך, בליווי צוות מומחים מנוסה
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
            initial={{ opacity: 0, y: 20 }}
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
                  hidden: { opacity: 0, y: 20 },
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
                      initial={{ opacity: 0, scale: 0, rotate: -45 }}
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
