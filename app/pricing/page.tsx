'use client';

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import Header from '../components/Header';
import Image from "next/image";
import BotAndCall from '../components/BotAndCall';
import Footer from '../components/Footer';
import BlogPage from "../components/blog/BlogPage";
// יצירת מערך קבוע של ערכים לאנימציות
const particlePositions = Array.from({ length: 40 }, (_, i) => ({
  x: ((i * 17) % 100),  // פיזור אחיד על פני הציר האופקי
  y: ((i * 23) % 100),  // פיזור אחיד על פני הציר האנכי
  duration: 5 + (i % 5)  // משך אנימציה בין 5 ל-10 שניות
}));

const pricingPlans = [
  {
    name: "חידוש אינסטלציה בדירה",
    description: "שדרוג מלא של מערכת האינסטלציה בדירה",
    price: "הצעת מחיר מותאמת",
    features: [
      "החלפת צנרת מים חמים וקרים",
      "שדרוג מערכת הביוב",
      "החלפת אביזרי אינסטלציה",
      "בדיקת לחצים ואיטום",
      "תכנון מערכת חדשה",
      "אחריות מורחבת",
      "ליווי מקצועי לאורך כל ��דרך",
    ],
    recommended: false,
    icon: "🏠",
    color: "from-sky-400 to-blue-500",
  },
  {
    name: "חידוש שוחות בניין",
    description: "שיקום ושדרוג מערכת הביוב המרכזית",
    price: "הצעת מחיר מותאמת",
    features: [
      "שיקום שוחות ביוב",
      "החלפת צנרת ראשית",
      "טיפול בסתימות כרוניות",
      "מיפוי וצילום מערכת הביוב",
      "שדרוג מערכת האיטום",
      "פתרונות לבעיות רטיבות",
      "תיעוד ומיפוי דיגיטלי",
    ],
    recommended: false,
    icon: "🏢",
    color: "from-blue-600 to-indigo-600",
  },
  {
    name: "פרויקטים מיוחדים",
    description: "לשיפוצים ופרויקטים גדולים",
    price: "הצעת מחיר מותאמת",
    features: [
      "תכנון מערכת אינסטלציה",
      "שיפוץ חדרי אמבטיה",
      "החלפת צנרת מלאה",
      "ליווי מקצועי צמוד",
      "אחריות לשנה",
      "תיעוד ומיפוי מערכות",
      "פיקוח הנדסי",
    ],
    recommended: false,
    icon: "🏗️",
    color: "from-indigo-600 to-purple-600",
  },
];

const priceCategories = [
  { id: "all", label: "הכל", icon: "🔍" },
  { id: "plumbing", label: "אינסטלציה", icon: "🔧" },
  { id: "leaks", label: "איתור נזילות", icon: "💧" },
  { id: "boilers", label: "דודי שמש וחשמל", icon: "☀️" },
  { id: "sealing", label: "איטום", icon: "🏠" },
  { id: "renovation", label: "שיפוצים", icon: "🏗️" },
];

// Add type for price range
type PriceRangeKey = 'low' | 'medium' | 'high' | 'custom';

const priceRanges: Record<PriceRangeKey, {
  label: string;
  icon: string;
  emoji: string;
  description: string;
  color: string;
}> = {
  low: { 
    label: "עד 500 ₪", 
    icon: "₪",
    emoji: "💰",
    description: "שירותים בסיסיים",
    color: "from-green-400 to-green-500" 
  },
  medium: { 
    label: "500-1500 ₪", 
    icon: "₪₪",
    emoji: "💎",
    description: "שירותים מורכבים",
    color: "from-blue-400 to-blue-500" 
  },
  high: { 
    label: "מעל 1500 ₪", 
    icon: "₪₪₪",
    emoji: "👑",
    description: "פרויקטים גדולים",
    color: "from-purple-400 to-purple-500" 
  },
  custom: { 
    label: "הצעת מחיר", 
    icon: "💬",
    emoji: "🤝",
    description: "מחיר מותאם אישית",
    color: "from-gray-400 to-gray-500" 
  },
};

// Update interface for items
interface PriceItem {
  id: number;
  name: string;
  description: string;
  price: string;
  priceRange: PriceRangeKey;
  estimatedTime: string;
  category: string;
  isPopular: boolean;
}

const fullPriceList: PriceItem[] = [
  {
    id: 1,
    name: "ביקור אינסטלטור",
    description: "ביקור בשעות העבודה המקובלות (ימים א'-ה', 07:00-19:00). בשעות הלילה, בשבת או בחג, עלות הביקור עשוייה להתייקר בשיעור של 150%-200%",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 2,
    name: "פתיחת סתימה באסלה",
    description: "פתיחת סתימה בסיסית בגישה נוחה. המחיר אינו כולל פתיחת סתימה בקו הביוב הראשי או פירוק אסלה",
    price: "350 ₪ - 500 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 3,
    name: "פתיחת סתימה בכיור",
    description: "פתיחת סתימה בסיסית בגישה נוחה ואינו כולל פתיחת סתימה בקו הביוב הראשי",
    price: "350 ₪ - 550 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 4,
    name: "פתיחת סתימה באמבטיה",
    description: "פתיחת סתימה בסיסית ואינו כולל פתיחת סתימה בקו הביוב הראשי",
    price: "350 ₪ - 450 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 5,
    name: "פתיחת סתימה בתעלת הניקוז",
    description: "פת��חת סתימה בסיסית שהגישה אליה נוחה. המחיר אינו כולל פתיחת סתימה בקו הביוב הראשי",
    price: "380 ₪ - 450 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 6,
    name: "פתיחת סתימה במרזב",
    description: "המחיר אינו כולל הזמנת ביובית לפתיחת סתימות בלחץ מים",
    price: "400 ₪ - 585 ₪",
    priceRange: "low",
    estimatedTime: "1-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 7,
    name: "איתור נזילה במצלמה תרמית",
    description: "המחיר מתייחס לאיתור של מקור נזילה בודד ואינו כולל סריקה בכל הדירה. במקרים של איתור שני מוקדי נזילה, התייחסו לטווח הגבוה של המחיר. איתור כל מוקד נוסף (3 מוקדים ומעלה) תייקר את עלות העבודה בכ- 40%",
    price: "1,170 ₪ - 1,755 ₪",
    priceRange: "high",
    estimatedTime: "2-3 שעות",
    category: "leaks",
    isPopular: true,
  },
  {
    id: 8,
    name: "החלפת ברז",
    description: "החלפת ברז פגום בברז חדש. המחיר אינו כולל את עלות הברז החדש",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 9,
    name: "תיקון נזילה בברז",
    description: "תיקון נזילה בברז קיים. המחיר אינו כולל החלפת חלקים",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 10,
    name: "החלפת סיפון",
    description: "החלפת סיפון פגום בסיפון חדש. המחיר כולל את עלות הסיפון החדש",
    price: "280 ₪ - 450 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 11,
    name: "התקנת כיור",
    description: "התקנת כיור חדש. המחיר אינו כולל את עלות הכיור",
    price: "450 ₪ - 750 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 12,
    name: "התקנת אסלה",
    description: "התקנת אסלה חדשה. המחיר אינו כולל את עלות האסלה",
    price: "450 ₪ - 750 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 13,
    name: "החלפת מושב אסלה",
    description: "החלפת מושב אסלה פגום במושב חדש. המחיר כולל את עלות המושב החדש",
    price: "200 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "30-60 דקות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 14,
    name: "התקנת ניאגרה רגילה (פלסטיק או מונובלוק)",
    description: "המחיר מתייחס להתקנת ניאגרה סטנדרטית או מנונובלוק (לא סמויה), ואינו כולל את עלות הניאגרה או האסלה.",
    price: "450 ₪ - 650 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 15,
    name: "החלפת צינור גמיש",
    description: "החלפת צינור גמיש פגום בצינור חדש. המחיר כולל את עלות הצינור החדש",
    price: "180 ₪ - 250 ₪",
    priceRange: "low",
    estimatedTime: "30-60 דקות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 16,
    name: "התקנת ניאגרה סמויה",
    description: "התקנת מיכל הדחה סמוי. המחיר אינו כולל את עלות הניאגרה",
    price: "1,200 ₪ - 2,000 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 17,
    name: "התקנת מקלחון",
    description: "התקנת מקלחון חדש. המחיר אינו כולל את עלות המקלחון",
    price: "800 ₪ - 1,500 ₪",
    priceRange: "medium",
    estimatedTime: "3-4 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 18,
    name: "התקנת אמבטיה",
    description: "התקנת אמבטיה חדשה. המחיר אינו כולל את עלות האמבטיה",
    price: "1,000 ₪ - 2,000 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 19,
    name: "החלפת צנרת מים בדירה",
    description: "החלפת צנרת המים בדירה. המחיר למטר צנרת, לא כולל חציבות וסגירות",
    price: "200 ₪ - 300 ₪ למטר",
    priceRange: "custom",
    estimatedTime: "תלוי בהיקף העבודה",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 20,
    name: "החלפת צנרת ביוב",
    description: "החלפת צנרת ביוב. המחיר למטר צנרת, לא כולל חציבות וסגירות",
    price: "250 ₪ - 350 ₪ למטר",
    priceRange: "custom",
    estimatedTime: "תלוי בהיקף העבודה",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 21,
    name: "שטיפת קווי ביוב",
    description: "שטיפת קווי ביוב בלחץ מים גבוה. המחיר אינו כולל שימוש בביובית",
    price: "400 ₪ - 800 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 22,
    name: "צילום קווי ביוב",
    description: "צילום וידאו של קווי ביוב לאיתור תקלות ומיפוי המערכת",
    price: "800 ₪ - 1,500 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 23,
    name: "התקנת משאבת מים",
    description: "התקנת משאבת מים חדשה. המחיר אינו כולל את עלות המשאבה",
    price: "800 ₪ - 1,500 ₪",
    priceRange: "medium",
    estimatedTime: "3-4 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 24,
    name: "תיקון משאבת מים",
    description: "תיקון משאבת מים קיימת. המחיר אינו כולל חלקי חילוף",
    price: "350 ₪ - 600 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 25,
    name: "התקנת מסנן מים",
    description: "התקנת מסנן מים חדש. המחיר אינו כולל את עלות המסנן",
    price: "350 ₪ - 500 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 26,
    name: "החלפת מסנן מים",
    description: "החלפת מסנן מים קיים. המחיר כולל את עלות המסנן",
    price: "200 ₪ - 400 ₪",
    priceRange: "low",
    estimatedTime: "30-60 דקות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 27,
    name: "התקנת מרכך מים",
    description: "התקנת מערכת ריכוך מים. המחיר אינו כולל את עלות המערכת",
    price: "800 ₪ - 1,500 ₪",
    priceRange: "medium",
    estimatedTime: "3-4 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 28,
    name: "שטיפת מערכת מים",
    description: "ניקוי וחיטוי של מערכת המים בדירה או בבניין",
    price: "800 ₪ - 2,000 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 29,
    name: "בדיקת לחץ מים",
    description: "בדיקת לחץ מים במערכת האינסטלציה וכיול הלחץ",
    price: "350 ₪ - 500 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 30,
    name: "התקנת מז״ח (מונע זרימה חוזרת)",
    description: "התקנת מז״ח חדש. המחיר אינו כולל את עלות המז״ח",
    price: "800 ₪ - 1,500 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 31,
    name: "איתור נזילה",
    description: "איתור נזילות מים נסתרות ללא הרס",
    price: "החל מ-400 ₪",
    priceRange: "low",
    estimatedTime: "2-3 שעות",
    category: "leaks",
    isPopular: true,
  },
  {
    id: 32,
    name: "התקנת דוד שמש",
    description: "התקנת דוד שמש כולל אחריות",
    price: "החל מ-2500 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 33,
    name: "איטום גג",
    description: "איטום גג נגד חדירת מים",
    price: "החל מ-1500 ₪",
    priceRange: "medium",
    estimatedTime: "יום עבודה",
    category: "sealing",
    isPopular: true,
  },
  {
    id: 34,
    name: "שיפוץ חדר אמבטיה",
    description: "שיפוץ מקיף ����ולל החלפת ��נרת",
    price: "לפי הצעת מחיר",
    priceRange: "custom",
    estimatedTime: "5-7 ימים",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 35,
    name: "התקנת אסלה תלויה",
    description: "התקנת אסלה תלויה כולל מיכל הדחה סמוי. המחיר אינו כולל את עלות האסלה",
    price: "1,500 ₪ - 2,500 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 36,
    name: "התקנת טוחן אשפה",
    description: "המחיר מתייחס להתקנת טוחן אשפה סטנדרטי ולא כולל הטוחן עצמו.טוחן",
    price: "400 ₪ - 700 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 37,
    name: "התקנת ברז פרח",
    description: "התקנת ברז פרח חדש. המחיר אינו כולל את עלות הברז",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 38,
    name: "התקנת ברז נשלף",
    description: "התקנת ברז נש��ף חדש. המחיר אינו כולל את עלות הברז",
    price: "300 ₪ - 400 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 39,
    name: "התקנת מונה מים",
    description: "התקנת מונה מים חדש. המחיר אינו כולל את עלות המונה",
    price: "350 ₪ - 500 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 40,
    name: "החלפת אטמים בברז",
    description: "החלפת אטמים בברז קיים. המחיר כולל את עלות האטמים",
    price: "200 ₪ - 300 ₪",
    priceRange: "low",
    estimatedTime: "1 שעה",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 41,
    name: "תיקון נזילה בצנרת",
    description: "תיקון נזילה בצנרת גלויה. המחיר אינו כולל החלפת צנרת",
    price: "350 ₪ - 500 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 42,
    name: "התקנת מערכת סינון מים מרכזית",
    description: "התקנת מערכת סינון מים לכל הבית. המחיר אינו כולל את עלות המערכת",
    price: "1,500 ₪ - 2,500 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 43,
    name: "התקנת מערכת חימום תת רצפתי",
    description: "התקנת מערכת חימום מים תת רצפתית. המחיר אינו כולל את עלות המערכת",
    price: "2,500 ₪ - 5,000 ₪",
    priceRange: "high",
    estimatedTime: "2-3 ימים",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 44,
    name: "התקנת מערכת מים חמים מרכזית",
    description: "התקנת מערכת מים חמים מרכזית לבניין. המחיר אינו כולל את עלות המערכת",
    price: "3,000 ₪ - 6,000 ₪",
    priceRange: "high",
    estimatedTime: "2-3 ימים",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 45,
    name: "בדיקת תקינות צנרת",
    description: "בדיקה מקיפה של מערכת הצנרת כולל דוח מפורט",
    price: "500 ₪ - 1,000 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 46,
    name: "פתיחת סתימה בקו ביוב ראשי",
    description: "פתיחת סתימה בקו הביוב הראשי של הבניין. המחיר אינו כולל הזמנת ביובית",
    price: "450 ₪ - 750 ₪",
    priceRange: "medium",
    estimatedTime: "2-4 שעות",
    category: "plumbing",
    isPopular: true,
  },
  {
    id: 50,
    name: "ביקור טכנאי דודי שמש",
    description: "המחיר מתייחס לביקור בשעות העבודה המקובלות (ימים א'-ה', 07:00-19:00). בשעות הלילה, בשבת או בחג, עלות הביקור עשוייה להתייקר בשיעור של 150%-200%",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "boilers",
    isPopular: true,
  },
  {
    id: 51,
    name: "החלפת פלאנג'",
    description: "המחיר כולל את הפלאנג' עצמו (פלטה, גוף חימום ומאיץ). החלפת פלאנג' של כרומגן יתייקר את המחיר בכ- 20%. המחיר אינו כולל התקנת תרמוסטט חדש",
    price: "600 ₪ - 750 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 52,
    name: "התקנת גוף חימום",
    description: "המחיר כולל את גוף החימום",
    price: "450 ₪ - 650 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 53,
    name: "התקנת תרמוסטט",
    description: "המחיר כולל את התרמוסטט עצמו ואת העבודה. במידה והדוד ממוקם על גג רעפים או שהגישה אליו לא נוחה, צפו לתוספת של כ-20% במחיר",
    price: "300 ₪ - 400 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 54,
    name: "החלפת צינור בין הדוד לקולט",
    description: "המחיר מתייחס להתקנת צינור תקני באורך של עד 2 מטר וכולל את הצינור עצמו",
    price: "350 ₪ - 500 ₪",
    priceRange: "low",
    estimatedTime: "2-3 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 55,
    name: "התקנת שסתום אל חוזר",
    description: "המחיר כולל את השסתום עצמו. במידה והדוד ממוקם על גג רעפים או שהגישה אליו לא נוחה, צפו לתוספת של כ- 20% במחיר",
    price: "300 ₪ - 400 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 57,
    name: "החלפת מערבל מים",
    description: "המחיר כולל את מערבל המים",
    price: "500 ₪ - 600 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 58,
    name: "התקנת דוד שמש",
    description: "המחיר כולל את הדוד, הקולט והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
    price: "4,500 ₪ - 5,850 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "boilers",
    isPopular: true,
  },
  {
    id: 59,
    name: "התקנת דוד חשמל",
    description: "המחיר כולל את הדוד והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
    price: "2,500 ₪ - 3,500 ₪",
    priceRange: "high",
    estimatedTime: "3-4 שעות",
    category: "boilers",
    isPopular: true,
  },
  {
    id: 60,
    name: "החלפת קולט שמש",
    description: "המחיר כולל את הקולט והתקנה מלאה. המחיר מתייחס לקולט בשטח של 2 מ\"ר",
    price: "2,000 ₪ - 2,500 ₪",
    priceRange: "high",
    estimatedTime: "2-3 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 61,
    name: "החלפת דוד שמש",
    description: "המחיר כולל את הדוד והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
    price: "2,500 ₪ - 3,500 ₪",
    priceRange: "high",
    estimatedTime: "3-4 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 62,
    name: "החלפת דוד חשמל",
    description: "המחיר כולל את הדוד והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
    price: "2,000 ₪ - 3,000 ₪",
    priceRange: "high",
    estimatedTime: "2-3 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 63,
    name: "ניקוי אבנית בדוד",
    description: "המחיר כולל ניקוי יסודי של הדוד מאבנית",
    price: "400 ₪ - 600 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "boilers",
    isPopular: false,
  },
  {
    id: 70,
    name: "ביקור קבלן איטום",
    description: "המחיר מתייחס לביקור בשעות העבודה המקובלות",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "sealing",
    isPopular: true,
  },
  {
    id: 71,
    name: "איטום ביריעות ביטומניות 4 מ\"מ",
    description: "המחיר מתייחס לגג בשטח 100 מ\"ר ומעלה ואינו כולל הרמת דוודים, תיקוני בטון ופינוי פסולת",
    price: "95 ₪ - 110 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: true,
  },
  {
    id: 72,
    name: "איטום ביריעות ביטומניות 5 מ\"מ",
    description: "המחיר מתייחס לגג בשטח 100 מ\"ר ומעלה ואינו כולל הרמת דוודים, תיקוני בטון ופינוי פסולת",
    price: "115 ₪ - 150 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: true,
  },
  {
    id: 73,
    name: "איטום במשחה פוליאוריטנית",
    description: "המחיר מתייחס למינימום 30 מ\"ר",
    price: "105 ₪ - 175 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 74,
    name: "איטום במשחה אקרילית",
    description: "המחיר מתייחס לאיטום גג מרוצף באמצעות מריחת חומר משחתי לבן על בסיס מים",
    price: "60 ₪ - 90 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 75,
    name: "זיפות גגות",
    description: "המחיר מתייחס לגג בשטח של בין 100-200 מ\"ר ואינו כולל פירוק דוודים או תיקוני בטון. בגגים גדולים מקובל להפחית כ- 10% מהעלות למ\"ר",
    price: "40 ₪ - 70 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 76,
    name: "תיקון מקומי באיטום הגג",
    description: "המחיר מתייחס לתיקון מקומי באיטום הגג, וכולל את כל התיקון",
    price: "1,500 ₪ - 3,000 ₪",
    priceRange: "high",
    estimatedTime: "4-8 שעות",
    category: "sealing",
    isPopular: true,
  },
  {
    id: 77,
    name: "איטום חדר אמבטיה",
    description: "המחיר מתייחס לאיטום חדר אמבטיה סטנדרטי בגודל 4-6 מ\"ר באמצעות מריחת חומר איטום קר",
    price: "3,000 ₪ - 4,000 ₪",
    priceRange: "high",
    estimatedTime: "יום עבודה",
    category: "sealing",
    isPopular: true,
  },
  {
    id: 78,
    name: "איטום מרפסת מרוצפת",
    description: "המחיר כולל פירוק של הריצוף הישן, איטום המרפסת וריצוף מחדש",
    price: "810 ₪ - 1,150 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: true,
  },
  {
    id: 79,
    name: "איטום קירות חיצוניים",
    description: "המחיר מתייחס לאיטום קירות חיצוניים באמצעות חומרי איטום מקצועיים",
    price: "120 ₪ - 180 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 80,
    name: "איטום קירות מרתף",
    description: "המחיר מתייחס לאיטום קירות מרתף מבפנים או מבחוץ",
    price: "150 ₪ - 250 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 81,
    name: "איטום בריכת שחייה",
    description: "המחיר מתייחס לאיטום בריכת שחייה באמצעות חומרים מקצועיים",
    price: "180 ₪ - 280 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 82,
    name: "איטום מאגר מים",
    description: "המחיר מתייחס לאיטום מאגר מים באמצעות חומרים מקצועיים",
    price: "160 ₪ - 260 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 83,
    name: "איטום יסודות",
    description: "המחיר מתייחס לאיטום יסודות המבנה",
    price: "140 ₪ - 220 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 84,
    name: "איטום מעברי צנרת",
    description: "המחיר מתייחס לאיטום מעברי צנרת בקירות או בגג",
    price: "200 ₪ - 350 ₪ לנקודה",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 85,
    name: "איטום תפרי התפשטות",
    description: "המחיר מתייחס לאיטום תפרי התפשטות בבניין",
    price: "80 ₪ - 150 ₪ למטר אורך",
    priceRange: "custom",
    estimatedTime: "תלוי באורך התפר",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 86,
    name: "איטום סביב חלונות",
    description: "המחיר מתייחס לאיטום סביב חלונות למניעת חדירת מים",
    price: "150 ₪ - 250 ₪ ל��לון",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 87,
    name: "איטום מרזבים",
    description: "המחיר מתייחס לאיטום מרזבים ומניעת נזילות",
    price: "200 ₪ - 400 ₪ למרזב",
    priceRange: "low",
    estimatedTime: "2-3 שעות",
    category: "sealing",
    isPopular: false,
  },
  {
    id: 90,
    name: "פירוק ריצוף",
    description: "המחיר כולל את פינוי הריצוף",
    price: "90 ��� - 110 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 91,
    name: "פירוק קרמיקה",
    description: "המחיר כולל את פינוי הקרמיקה",
    price: "50 ₪ - 80 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 92,
    name: "פירוק קירות גבס",
    description: "המחיר מתייחס לפירוק קיר עד 10 מטר רבוע ואינו כולל מכולה ושרוול",
    price: "95 ₪ - 105 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "2-3 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 93,
    name: "הגברת לחץ מים",
    description: "המחיר מתייחס להגברת לחץ מים קרים מהצינור הראשי עד הדירה באמצעות מעקף צנרת, או להגברת לחץ מים חמים מהדוד לדירה. המחיר אינו כולל שבירת וסגירת מרצפות או התקנת משאבת מים",
    price: "600 ₪ - 1,000 ₪",
    priceRange: "medium",
    estimatedTime: "3-4 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 94,
    name: "פירוק אסלה",
    description: "המחיר מתייחס לפירוק אסלה וניאגרה לא סמויה כחלק מעבודת שיפוץ כוללת",
    price: "150 ₪ - 250 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 95,
    name: "פירוק אמבטיה",
    description: "המחיר מתייחס לפירוק ופינוי של אמבטיה אחת כחלק מעבודת שיפוץ כוללת",
    price: "600 ₪ - 900 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 96,
    name: "פירוק חדר אמבטיה",
    description: "המחיר מתייחס לחדר אמבטיה שלם, כולל פירוק הכלים סניטריים והקרמיקה",
    price: "2,000 ₪ - 3,000 ₪",
    priceRange: "high",
    estimatedTime: "יום עבודה",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 97,
    name: "פירוק חלון",
    description: "המחיר מתייחס לפירוק חלון עץ בגודל סטנדרטי של 2 מ\"ר כחלק מעבודת שיפוץ כוללת. פירוק חלון אלומיניום ייקר את העבודה בכ- 10%",
    price: "150 ₪ - 250 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 98,
    name: "פירוק משקוף",
    description: "המחיר מתייחס לפירוק משקוף סטנדרטי מעץ כחלק מעבודת שיפוץ כוללת",
    price: "150 ₪ - 250 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 99,
    name: "שבירת קיר",
    description: "המחיר מתייחס לשבירת קיר בלוקים פנימי, כחלק מעבודת שיפוץ כוללת ואינו כולל את פינוי הפסולת או השכרת מכולה",
    price: "100 ₪ - 200 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 100,
    name: "ריצוף גרניט פורצלן",
    description: "המחיר מתייחס לריצוף בגודל 60X60 ואינו כולל את עלות האריחים",
    price: "130 ₪ - 180 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 101,
    name: "ריצוף קרמיקה",
    description: "המחיר מתייחס לריצוף בגודל 45X45 ואינו כולל את עלות האריחים",
    price: "120 ₪ - 160 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 102,
    name: "חיפוי קירות בקרמיקה",
    description: "המחיר מתייחס לחיפוי קירות בקרמיקה בגודל 20X50 ואינו כולל את עלות האריחים",
    price: "130 ₪ - 180 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 103,
    name: "הדבקת פנלים",
    description: "המחיר מת��יחס להדבקת פנלים תואמים לריצוף ואינו כולל את עלות הפנלים",
    price: "25 ₪ - 35 ₪ למטר אורך",
    priceRange: "custom",
    estimatedTime: "תלוי באורך",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 104,
    name: "הנחת פרקט למינציה",
    description: "המחיר מתייחס להנחת פרקט למינציה כולל פנלים ואינו כולל את עלות הפרקט",
    price: "45 ₪ - 65 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 105,
    name: "הנחת דק סינטטי",
    description: "המחיר מתייחס להנחת דק סינטטי ואינו כולל את עלות הדק",
    price: "120 ₪ - 180 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 106,
    name: "בניית קיר גבס",
    description: "המחיר מתייחס לקיר גבס דו צדדי עם בידוד אקוסטי",
    price: "180 ₪ - 220 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 107,
    name: "בניית מחיצת גבס",
    description: "המחיר מתייחס למחיצת גבס חד צדדית",
    price: "130 ₪ - 170 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 108,
    name: "תקרת גבס",
    description: "המחיר מתייחס לתקרת גבס רגילה ואינו כולל תאורה שקועה",
    price: "170 ₪ - 220 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 109,
    name: "ינר גבס",
    description: "המחיר מתייחס לסינר גבס ברוחב עד 50 ס\"מ",
    price: "130 ₪ - 180 ₪ למטר אורך",
    priceRange: "custom",
    estimatedTime: "תלוי באורך",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 110,
    name: "הנמכת תקרה דקורטיבית",
    description: "המחיר מתייחס להנמכת תקרה דקורטיבית כולל תאורה נסתרת",
    price: "250 ₪ - 350 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 111,
    name: "צביעת קירות",
    description: "המחיר מתייחס לצביעה בצבע סופרקריל בגוון אחד וכולל תיקוני שפכטל קלים",
    price: "15 ₪ - 25 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 112,
    name: "צביעת תקרה",
    description: "המחיר מתייחס לצביעה בצבע סופרקריל בגוון אחד וכולל תיקוני שפכטל קלים",
    price: "18 ₪ - 28 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 113,
    name: "טיח פנים",
    description: "המחיר מתייחס לטיח פנים רגיל בשכבה אחת",
    price: "65 ₪ - 85 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 114,
    name: "טיח חוץ",
    description: "המחיר מתייחס לטיח חוץ בשתי שכבות",
    price: "85 ₪ - 110 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 115,
    name: "שפכטל",
    description: "המחיר מתייחס לשפכטל בשתי שכבות",
    price: "35 ₪ - 45 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 116,
    name: "הנחת ריצוף",
    description: "המחיר מתייחס להנחת אריחי ריצוף 60x60 ואינו כולל את עלות האריחים",
    price: "120 ₪ - 150 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 117,
    name: "חיפוי קירות",
    description: "המחיר מתייחס לחיפוי קירות באריחי קרמיקה ואינו כולל את עלות האריחים",
    price: "130 ₪ - 160 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 118,
    name: "הנחת פרקט",
    description: "המחיר מתייחס להנחת פרקט למינציה ואינו כולל את עלות הפרקט",
    price: "45 ₪ - 65 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 119,
    name: "פירוק ריצוף",
    description: "המחיר מתייחס לפירוק ריצוף קיים כולל פינוי",
    price: "45 ₪ - 65 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 120,
    name: "פירוק חיפוי קירות",
    description: "המחיר מתייחס לפירוק חיפוי קירות קיים כולל פינוי",
    price: "45 ₪ - 65 ₪ למטר רבוע",
    priceRange: "custom",
    estimatedTime: "תלוי בגודל השטח",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 121,
    name: "התקנת דלת פנים",
    description: "המחיר מתייחס להתקנת דלת פנים סטנדרטית ואינו כולל את עלות הדלת",
    price: "450 ₪ - 650 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 122,
    name: "התקנת משקוף",
    description: "המחיר מתייחס להתקנת משקוף לדלת פנים ואינו כולל את עלות המשקוף",
    price: "350 ₪ - 500 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 123,
    name: "התקנת ארון מטבח",
    description: "המחיר מתייחס להתקנת ארון מטבח תחתון ועליון ואינו כולל את עלות הארון",
    price: "1,500 ₪ - 2,500 ₪",
    priceRange: "high",
    estimatedTime: "יום עבודה",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 124,
    name: "התקנת ארון אמבטיה",
    description: "המחיר מתייחס להתקנת ארון אמבטיה תלוי ואינו כולל את עלות הארון",
    price: "450 ₪ - 750 ₪",
    priceRange: "medium",
    estimatedTime: "3-4 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 125,
    name: "פירוק דלת פנים",
    description: "המחיר מתייחס לפירוק דלת פנים כולל המשקוף",
    price: "150 ₪ - 250 ₪",
    priceRange: "low",
    estimatedTime: "שעה",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 126,
    name: "ביקור חשמלאי",
    description: "המחיר מתייחס לביקור חשמלאי מוסמך לאבחון ותיקון תקלות",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "שעה",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 127,
    name: "התקנת נקודת חשמל",
    description: "המחיר מתייחס להתקנת נקודת חשמל חדשה כולל חציבה וחיווט",
    price: "350 ₪ - 450 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 128,
    name: "התקנת גוף תאורה",
    description: "המחיר מתייחס להתקנת גוף תאורה ואינו כולל את עלות הגוף",
    price: "150 ₪ - 250 ₪",
    priceRange: "low",
    estimatedTime: "שעה",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 130,
    name: "התקנת מזגן",
    description: "המחיר מתייחס להתקנת מזגן עילי סטנדרטי ואינו כולל את עלות המזגן",
    price: "800 ₪ - 1,200 ₪",
    priceRange: "medium",
    estimatedTime: "3-4 שעות",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 131,
    name: "התקנת חלון אלומיניום",
    description: "המחיר מתייחס להתקנת חלון אלומיניום סטנדרטי ואינו כולל את עלות החלון",
    price: "450 ₪ - 750 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 132,
    name: "התקנת תריס גלילה חשמלי",
    description: "המחיר מתייחס להתקנת תריס גלילה חשמלי ואינו כולל את עלות התריס",
    price: "350 ₪ - 550 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 133,
    name: "התקנת דלת הזזה",
    description: "המחיר מתייחס להתקנת דלת הזזה מאלומיניום ואינו כולל את עלות הדלת",
    price: "750 ₪ - 1,200 ₪",
    priceRange: "high",
    estimatedTime: "4-5 שעות",
    category: "renovation",
    isPopular: true,
  },
  {
    id: 134,
    name: "תיקון חלון אלומיניום",
    description: "המחיר מתייחס לתיקון חלון אלומיניום כולל החלפת גלגלים ואטמים",
    price: "250 ₪ - 450 ₪",
    priceRange: "medium",
    estimatedTime: "1-2 שעות",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 135,
    name: "החלפת זכוכית",
    description: "המחיר מתייחס להחלפת זכוכית בחלון אלומיניום ואינו כולל את עלות הזכוכית",
    price: "200 ₪ - 400 ₪",
    priceRange: "medium",
    estimatedTime: "1-2 שעו��",
    category: "renovation",
    isPopular: false,
  },
  {
    id: 140,
    name: "התקנת טוחן אשפה",
    description: "התקנת טוחן אשפה במטבח. המחיר אינו כולל את עלות הטוחן",
    price: "350 ₪ - 500 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 141,
    name: "התקנת אינטרפוץ",
    description: "המחיר מתייחס להתקנת ברז אינטרפוץ, שבירה וסגירה של הקיר. המחיר אינו כולל את עלות הברז והקרמיקה.",
    price: "2200 ₪ - 2700 ₪",
    priceRange: "medium",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 142,
    name: "התקנת סיפון אמריקאי",
    description: "התקנת סיפון אמריקאי בכיור. המחיר  כולל את עלות הסיפון",
    price: "550 ₪ - 600 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 143,
    name: "התקנת אגנית",
    description: "המחיר מתייחס לאגנית סטנדרטית שגודלה נע בין 80X80 ל-90X90 וכולל בתוכו את האגנית.אגנית",
    price: "1300 ₪ - 1800 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 144,
    name: "התקנת ברז ניל",
    description: "המחיר מתייחס להתקנת ברז ניל אחד וכולל את הברז. במידה ומתקינים מספר ברזים, מקובל לתת הנחה מסוימת על הסכום הכולל של העבודה.",
    price: "300 ₪ - 400 ₪",
    priceRange: "low",
    estimatedTime: "1 שעה",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 150,
    name: "תיקון נזילה באסלה",
    description: "המחיר מתייחס לתיקון האיטום של האסלה או להחלפת גומיית אטם",
    price: "350 ₪ - 550 ₪",
    priceRange: "medium",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 151,
    name: "תיקון נזילה בברז",
    description: "המחיר מתייחס להחלפת גומיות אטם או לחיזוק ברז רופף",
    price: "300 ₪ - 450 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 152,
    name: "תיקון נזילה בניאגרה",
    description: "המחיר מתייחס להחלפת גומיות אטם או מצוף ואינו כולל החלפת מנגנון הדחה. במידה ויש לכם ניאגרה סמויה, התייחסו לטווח המחיר הגבוה",
    price: "340 ₪ - 450 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 153,
    name: "תיקון נזילה בסיפון מתחת לכיור",
    description: "המחיר מתייחס להחלפת גומיית אטם בסיפון",
    price: "300 ₪ - 450 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 154,
    name: "החלפת מנגנון הדחה בניאגרה",
    description: "המחיר מתייחס להחלפת מנגנון הדחה בניאגרה סטנדרטית. החלפת מנגנון בניאגרה סמויה תייקר את עלות העבודה ב- 30%",
    price: "400 ₪ - 650 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 155,
    name: "תיקון פיצוץ בצנרת גלויה",
    description: "המחיר מתייחס לתיקון מקומי בלבד בצינור גלוי בקוטר של 1 צול ועשוי להשתנות בהתאם למורכבות העבודה",
    price: "400 ₪ - 1,050 ₪",
    priceRange: "medium",
    estimatedTime: "2-4 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 156,
    name: "תיקון פיצוץ בצנרת לא גלויה",
    description: "המחיר מתייחס לתיקון מקומי בצנרת לא גלויה וכולל פתיחה של הקיר, תיקון וסגירה של הקיר (ללא צביעה או הדבקת אריחים). במידה ויש צורך בהחלפת צנרת, עלות העבודה תתייקר בהתאם לאורך הצינור",
    price: "1,200 ₪ - 2,500 ₪",
    priceRange: "high",
    estimatedTime: "4-8 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 157,
    name: "תיקון צנרת באמצעים מתקדמים",
    description: "המחיר מתייחס לשימוש בסיב אופטי ובתיקון הנזילה באמצעות הטלאה או איטום אפוקסי (פאץ')",
    price: "2,500 ₪ - 5,500 ₪",
    priceRange: "high",
    estimatedTime: "6-12 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 158,
    name: "הגברת לחץ מים",
    description: "המחיר מתייחס להגברת לחץ מים קרים מהצינור הראשי עד הדירה באמצעות מעקף צנרת, או להגברת לחץ מים חמים מהדוד לדירה. המחיר אינו כולל שבירת וסגירת מרצפות או התקנת משאבת מים",
    price: "600 ₪ - 1,000 ₪",
    priceRange: "medium",
    estimatedTime: "3-4 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 159,
    name: "התקנת נקודת מים",
    description: "המחיר מתייחס להתקנת נקודת מים בגישה קלה, לא כולל חציב�� וחיבור לשפכים",
    price: "1,200 ₪ - 1,500 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 160,
    name: "התקנת מרכזיית מים (חנוכיית מים)",
    description: "המחיר מתייחס להתקנת מרכזיית מים חמים / קרים + 8 נקודו�� יציאה (חצי צול, כולל ברזי ניתוק)",
    price: "1,800 ₪ - 2,200 ₪",
    priceRange: "high",
    estimatedTime: "4-6 שעות",
    category: "plumbing",
    isPopular: false,
  },
  {
    id: 170,
    name: "איתור נזילה בחיישן גז",
    description: "המחיר מתייחס לאיתור נזילות בבית סטנדרטי. במקרים של איתור נזילה בשטח גדול כמו משק חקלאי או בתנאי שטח מורכבים, עלות האיתור עשויה להתייקר ב- 50% ואך יותר מזה",
    price: "1,800 ₪ - 2,100 ₪",
    priceRange: "high",
    estimatedTime: "2-4 שעות",
    category: "leaks",
    isPopular: false,
  },
  {
    id: 171,
    name: "איתור נזילה באמצעות בדיקת בלון",
    description: "בדיקת בלון מקצועית לאיתור נזילות",
    price: "800 ₪ - 1,000 ₪",
    priceRange: "medium",
    estimatedTime: "1-2 שעות",
    category: "leaks",
    isPopular: false,
  },
  {
    id: 172,
    name: "איתור נזילה במצלמת סיב אופטי למערכות מי קולחין וביוב",
    description: "איתור נזילות מתקדם באמצעות מצלמת סיב אופטי",
    price: "2,100 ₪ - 2,500 ₪",
    priceRange: "high",
    estimatedTime: "3-4 שעות",
    category: "leaks",
    isPopular: false,
  },
  {
    id: 173,
    name: "איתור נזילה ויזואלית",
    description: "המחיר כולל סריקה מקצועית לצד הידע והניסיון ללא מכשירים מיוחדים",
    price: "250 ₪ - 350 ₪",
    priceRange: "low",
    estimatedTime: "1-2 שעות",
    category: "leaks",
    isPopular: false,
  },
  {
    id: 174,
    name: "איתור נזילה אקוסטי",
    description: "המחיר מתייחס לבדיקה עם מכשיר אקוסטי לשמיעת פיצוצי צנרת וגילוי מדוייק",
    price: "700 ₪ - 1,000 ₪",
    priceRange: "medium",
    estimatedTime: "2-3 שעות",
    category: "leaks",
    isPopular: false,
  },
  {
    id: 175,
    name: "בדיקת לחות תת ריצפתי",
    description: "המחיר היינו כולל לקיחת דגימת חול למעבדה",
    price: "1,000 ₪ - 1,500 ₪",
    priceRange: "high",
    estimatedTime: "2-3 שעות",
    category: "leaks",
    isPopular: false,
  },
  {
    id: 176,
    name: "מד לחות",
    description: "המחיר מתייחס לבדיקה פנימית (מתחת הריצוף/קירות) ללא הרס ושבירות",
    price: "600 ₪ - 800 ₪",
    priceRange: "medium",
    estimatedTime: "1-2 שעות",
    category: "leaks",
    isPopular: false,
  },
];

const additionalServices = [
  {
    name: "פתיחת סתימות",
    price: "350 ₪ - 550 ₪",
  },
  {
    name: "איתור נזילות",
    price: "1,170 ₪ - 1,755 ₪",
    icon: "💧",
    description: "איתור נזילות במצלמה תרמית ללא הרס",
  },
  {
    name: "החלפת ברזים",
    price: "250 ₪ - 350 ₪",
    icon: "🔧",
    description: "התקנת ברזים חדשים עם אחריות יצרן",
  },
  {
    name: "תיקון נזילות",
    price: "250 ₪ - 350 ₪",
    icon: "🛠️",
    description: "תיקון נזילות מקצועי עם חומרים איכותיים",
  },
  {
    name: "שטיפת קווים",
    price: "400 ₪ - 800 ₪",
    icon: "🌊",
    description: "שטיפת קווי ביוב בלחץ מים גבוה",
  },
  {
    name: "ביקור אינסטלטור",
    price: "250 ₪ - 350 ₪",
    icon: "👨‍🔧",
    description: "אבחון מקצועי והצעת פתרונות",
  },
];

const benefits = [
  {
    title: "זמינות 24/7",
    description: "שירות חירום זמין בכל שעה",
    icon: "⏰",
  },
  {
    title: "צוות מקצועי",
    description: "אנשי מקצוע מוכנים ומנוסים",
    icon: "‍🔧",
  },
  {
    title: "ציוד מתקדם",
    description: "שימוש בטכנולוגיה חדישה",
    icon: "🔧",
  },
  {
    title: "אחריות מלאה",
    description: "אחריות על כל העבודות",
    icon: "✅",
  },
];

const subCategories = [
  {
    id: "blockages",
    label: "פתיחת סתימות",
    icon: "🚰",
    items: [1, 2, 3, 4, 5, 6, 46], // IDs from fullPriceList
  },
  {
    id: "installations",
    label: "התקנות וחידושים",
    icon: "🔨",
    items: [11, 12, 35, 17, 18, 16, 8, 9, 10, 13, 14, 15, 140, 141, 142, 143, 144], // הוספת ה-IDs החדשים
  },
  {
    id: "repairs",
    label: "תיקונים והחלפות",
    icon: "🔧",
    items: [150, 151, 152, 153, 154, 155, 156, 157], // Adding the new repair items
  },
  {
    id: "leaks",
    label: "איתור וטיפול בנזילות",
    icon: "💧",
    items: [7, 170, 171, 172, 173, 174, 175, 176], // Updated with new leak detection items
  },
  {
    id: "advanced",
    label: "מערכות מים מתקדמות",
    icon: "⚡",
    items: [42, 43, 44, 27, 30, 158, 159, 160], // הוספת ה-IDs החדשים
  },
  {
    id: "boilers_visit",
    label: "ביקור טכנאי דודי שמש",
    icon: "👨‍🔧",
    items: [50], // ביקור טכנאי דודי שמש
  },
  {
    id: "boilers_repair",
    label: "תיקון דוד שמש",
    icon: "🔧",
    items: [51, 52, 53], // החלפת פלאנג', התקנת גוף חימום, התקנת תרמוסטט
  },
  {
    id: "boilers_parts",
    label: "החלפת חלקים",
    icon: "🔄",
    items: [54, 55, 56, 57], // החלפת צינור, שסתומים, מערבל מים
  },
  {
    id: "boilers_installation",
    label: "התקנת דוד שמש",
    icon: "☀️",
    items: [58, 59], // התקנת דוד שמש, התקנת דוד חשמל
  },
  {
    id: "boilers_replacement",
    label: "החלפת דוד שמש",
    icon: "🔁",
    items: [60, 61, 62], // החלפת קולט, דוד שמש, דוד חשמל
  },
  {
    id: "boilers_maintenance",
    label: "תחזוקת דוד שמש",
    icon: "🧹",
    items: [63], // ניקוי אבנית בדוד
  },
  {
    id: "sealing_visit",
    label: "ביקור קבלן איטום",
    icon: "🏠",
    items: [70], // ביקור קבלן איטום
  },
  {
    id: "sealing_roof",
    label: "איטום גגות",
    icon: "🏠",
    items: [71, 72, 73, 74, 75], // איטום ביריעות ביטומניות, משחות ואיטום גגות
  },
  {
    id: "sealing_repair",
    label: "תיקוני איטום",
    icon: "🔧",
    items: [76], // תיקון מקומי באיטום הגג
  },
  {
    id: "sealing_bathroom",
    label: "איטום חדרים רטובים",
    icon: "🚿",
    items: [77, 78], // איטום חדר אמבטיה ומרפסת
  },
  {
    id: "sealing_walls",
    label: "איטום קירות",
    icon: "🧱",
    items: [79, 80], // איטום קירות חיצוניים ומרתף
  },
  {
    id: "sealing_pools",
    label: "איטום בריכות ומאגרים",
    icon: "💧",
    items: [81, 82], // איטום בריכת שחייה ומאגר מים
  },
  {
    id: "sealing_foundations",
    label: "איטום יסודות",
    icon: "🏗️",
    items: [83], // איטום יסודות
  },
  {
    id: "sealing_details",
    label: "איטום פרטים",
    icon: "🔍",
    items: [84, 85, 86, 87], // איטום מעברי צנרת, תפרים, חלונות ומרזבים
  },
  {
    id: "renovation_demolition",
    label: "פירוק ופינוי",
    icon: "🔨",
    items: [90, 91, 92, 93, 94, 95, 96, 97, 98, 99],
  },
  {
    id: "renovation_flooring",
    label: "ריצוף וחיפוי",
    icon: "🏗️",
    items: [100, 101, 102, 103, 104, 105, 116, 117, 118, 119, 120],
  },
  {
    id: "renovation_drywall",
    label: "קירות גבס",
    icon: "🧱",
    items: [106, 107, 108, 109, 110],
  },
  {
    id: "renovation_paint",
    label: "צבע וטיח",
    icon: "🎨",
    items: [111, 112, 113, 114, 115],
  },
  {
    id: "renovation_carpentry",
    label: "נגרות",
    icon: "🪚",
    items: [121, 122, 123, 124, 125],
  },
  {
    id: "renovation_aluminum",
    label: "אלומיניום",
    icon: "🪟",
    items: [131, 132, 133, 134, 135],
  },
  {
    id: "renovation_electric",
    label: "חשמל",
    icon: "⚡",
    items: [126, 127, 128, 129, 130],
  },
];

const categories = [
  { id: "all", name: "הכל" },
  { id: "plumbing", name: "אינסטלציה" },
  { id: "leaks", name: "איתור נזילות" },
  { id: "renovation", name: "שיפוצים" },
  { id: "solar", name: "דודי שמש" },
];

export default function Pricing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.8]);

  const [selectedCategory, setSelectedCategory] = useState<string | null>("plumbing");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Reset subcategory when main category changes
    setSelectedSubCategory(null);
  }, [selectedCategory]);

  // Filter items based on category, subcategory and search term
  const filteredItems = fullPriceList.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesSubCategory = !selectedSubCategory || 
      subCategories.find(sub => sub.id === selectedSubCategory)?.items.includes(item.id);
    const matchesSearch = searchTerm === "" ||
      item.name.includes(searchTerm) ||
      item.description.includes(searchTerm);

    return matchesCategory && matchesSubCategory && matchesSearch;
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 pricing-page">
      <Header isScrolled={isScrolled} isDarkMode={true} />

      {/* Marketing Banner - Left Side */}
      <motion.div 
        className="absolute left-8 top-32 flex flex-col space-y-6 z-50 max-w-xs"
        style={{ opacity: heroOpacity }}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7 }}
      >
        {/* Main Promotion Card */}
        <motion.div 
          className="relative bg-blue-900/30 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/20"
          whileHover={{ scale: 1.02 }}
        >
          <motion.div
            className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-20"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <div className="relative">
            <div className="flex items-center justify-center mb-4">
              <motion.div
                className="text-4xl"
                animate={{
                  rotateY: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                🚰
              </motion.div>
            </div>
            <h3 className="text-2xl font-bold text-blue-100 text-center mb-3">
              מבצע מיוחד!
            </h3>
            <div className="text-blue-200 text-center mb-4">
              בדיקת נזילות מקצועית
              <div className="text-3xl font-bold text-cyan-400 my-2">
                ב-199 ₪ בלבד
              </div>
              <div className="text-sm text-blue-300/80">
                *בהצגת קופון באתר
              </div>
            </div>
            <motion.div
              className="h-0.5 w-full bg-gradient-to-r from-blue-500/0 via-cyan-500 to-blue-500/0 rounded-full my-4"
              animate={{
                scaleX: [0.5, 1, 0.5],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>

        {/* Decorative Line */}
        <motion.div 
          className="absolute right-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0"
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ delay: 1, duration: 0.5 }}
        />
      </motion.div>

      {/* Custom styles for dropdown menus in pricing page */}
      <style jsx global>{`
        .pricing-page .dropdown-menu,
        .pricing-page .dropdown-menu div[class*="absolute"] {
          background: linear-gradient(to bottom right, rgba(17, 24, 39, 0.95), rgba(30, 58, 138, 0.95)) !important;
          backdrop-filter: blur(16px) !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        .pricing-page .dropdown-menu a,
        .pricing-page .dropdown-menu button,
        .pricing-page .dropdown-menu div[class*="absolute"] a,
        .pricing-page .dropdown-menu div[class*="absolute"] button {
          color: rgba(209, 213, 219) !important;
        }

        .pricing-page .dropdown-menu a:hover,
        .pricing-page .dropdown-menu button:hover,
        .pricing-page .dropdown-menu div[class*="absolute"] a:hover,
        .pricing-page .dropdown-menu div[class*="absolute"] button:hover {
          background: rgba(59, 130, 246, 0.1) !important;
          color: rgba(147, 197, 253) !important;
        }

        .pricing-page .dropdown-menu .gradient-fade,
        .pricing-page .dropdown-menu div[class*="absolute"] .gradient-fade {
          background: linear-gradient(to top, rgba(17, 24, 39, 0.95), rgba(17, 24, 39, 0)) !important;
        }

        .pricing-page .dropdown-menu div[class*="absolute"] .hover\\:bg-blue-50 {
          background: transparent !important;
        }

        .pricing-page .dropdown-menu div[class*="absolute"] .hover\\:bg-blue-50:hover {
          background: rgba(59, 130, 246, 0.1) !important;
        }
      `}</style>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20"
      >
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

        <div className="relative z-10 container mx-auto px-4">
          {/* Title with Glow Effect */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-center mb-8"
          >
            <span className="relative">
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
              <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100">
                מחירון שירותים
              </span>
            </span>
          </motion.h1>

          {/* Category Buttons with Enhanced Animation */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative group px-6 py-3 rounded-xl transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-blue-500/20 text-blue-300"
                    : "bg-gray-900/50 text-gray-400 hover:text-gray-300"
                }`}
              >
                <motion.div
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={selectedCategory === category.id ? {
                    scale: [1, 1.05, 1],
                    opacity: [0.5, 0.8, 0.5]
                  } : {}}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <span className="relative">{category.name}</span>
              </motion.button>
            ))}
        </div>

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
              className="inline-block bg-gradient-to-r from-blue-500 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6 border border-white/10 backdrop-blur-sm"
            >
              המחירים הטובים ביותר באזור
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-6xl font-bold mb-6 text-blue-400"
            >
              מחירון אינסטלציה
            </motion.h1>

            {/* Statistics with Enhanced Glow Effect */}
            <div className="flex flex-wrap justify-center items-center gap-8 mb-12">
              <motion.div
                className="relative inline-flex group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur opacity-70 group-hover:opacity-100 transition"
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
                <div className="relative px-6 py-3 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
                  <span className="flex items-center space-x-3 pl-2">
                    <span className="text-2xl text-gray-100 group-hover:text-cyan-200 transition duration-200">15+</span>
                  </span>
                  <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">שנות ניסיון</span>
                </div>
              </motion.div>

              <motion.div
                className="relative inline-flex group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur opacity-70 group-hover:opacity-100 transition"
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
                <div className="relative px-6 py-3 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
                  <span className="flex items-center space-x-3 pl-2">
                    <span className="text-2xl text-gray-100 group-hover:text-cyan-200 transition duration-200">1000+</span>
                  </span>
                  <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">לקוחות מרוצים</span>
                </div>
              </motion.div>

              <motion.div
                className="relative inline-flex group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div 
                  className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full blur opacity-70 group-hover:opacity-100 transition"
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
                <div className="relative px-6 py-3 bg-gray-900/90 backdrop-blur-sm rounded-full leading-none flex items-center divide-x divide-gray-600">
                  <span className="flex items-center space-x-3 pl-2">
                    <span className="text-yellow-400 text-xl ml-2">★★★★★</span>
                    <span className="text-2xl text-gray-100 group-hover:text-cyan-200 transition duration-200">4.9</span>
                  </span>
                  <span className="text-blue-400 group-hover:text-cyan-300 transition duration-200 pr-4 pl-4">דירוג בגוגל</span>
                </div>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-xl text-gray-300 mb-12"
            >
              המחירים כוללים מע"מ
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-lg text-gray-400 mb-12"
            >
              מחירון המקצוענים לשירותי אינסטלציה מציג את טווח המחירים המומלץ לעבודות הנפוצות בתחום. המחירון מתעדכן באמצעות סטטיסטיקה על אלפי עבודות אמיתיות שנאספו על ידי בקרת השירות שלנו. המחירון מייצג את מחירי השוק בתחום האינסטלציה, משלב פירוט מלא של מרכיבי העבודה וכן את האלמנטים שעשויים להשפיע על המחיר הסופי של השירות.
            </motion.p>
            
            {/* Benefits */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10"
                >
                  <span className="text-3xl mb-4 block">{benefit.icon}</span>
                  <h3 className="text-lg font-bold mb-2 text-blue-400">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Pricing Plans */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block bg-blue-500/10 backdrop-blur-sm px-6 py-2 rounded-full text-blue-400 text-sm font-medium mb-6 border border-white/10"
            >
              התקנות וחידושים
            </motion.div>
            <h2 className="text-4xl font-bold mb-6 text-blue-400">
              התקנות וחידושים
            </h2>
            <p className="text-xl text-gray-400">
              מחירון המקצוענים לשירותי אינסטלציה מציג את טווח המחירים המומלץ לעבודות הנפוצות בתחום. המחירון מתעדכן באמצעות סטטיסטיקה על אלפי עבודות אמיתיות שנאספו על ידי בקרת השירות שלנו.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative bg-gradient-to-br from-gray-900/80 via-blue-900/80 to-gray-900/80 backdrop-blur-lg rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10 overflow-hidden group ${
                  plan.recommended ? "ring-2 ring-blue-400" : ""
                }`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {plan.recommended && (
                  <div className="absolute top-4 right-4">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="bg-gradient-to-r from-blue-500 to-blue-400 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg border border-white/10"
                    >
                      החבילה המומלצת
                    </motion.span>
                  </div>
                )}

                <div className="p-8">
                  <span className="text-4xl mb-4 block">{plan.icon}</span>
                  <h3 className="text-2xl font-bold mb-2 text-blue-400">{plan.name}</h3>
                  <p className="text-gray-400 mb-6">{plan.description}</p>
                  <div className="text-3xl font-bold mb-6 text-blue-400">
                    {plan.price}
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <motion.div
                          whileHover={{ scale: 1.2 }}
                          className="w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 flex items-center justify-center flex-shrink-0 border border-white/10"
                        >
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </motion.div>
                        <span className="text-gray-300">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg ${
                      plan.recommended
                        ? "bg-gradient-to-r from-blue-500 to-blue-400 text-white hover:shadow-blue-500/25 border border-white/10"
                        : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-white/5"
                    }`}
                  >
                    {plan.recommended ? "בחר חבילה זו" : "צור קשר עכשיו"}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Price List Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900/50 via-blue-900/50 to-gray-900/50 backdrop-blur-lg">
        <div className="container mx-auto px-4">
          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
                {priceCategories.map((category) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === category.id
                    ? "bg-gradient-to-r from-blue-500 to-blue-400 text-white shadow-lg border border-white/10"
                    : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-white/5"
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.label}</span>
                  </motion.button>
                ))}
              </div>

          {/* Price Range Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.entries(priceRanges).map(([key, range]) => (
                  <motion.button
                key={key}
                onClick={() => setSelectedPriceRange(key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
                  selectedPriceRange === key
                    ? "bg-gradient-to-r from-blue-500 to-blue-400 text-white shadow-lg border border-white/10"
                    : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-white/5"
                }`}
              >
                <span>{range.emoji}</span>
                <span>{range.label}</span>
                    </motion.button>
                  ))}
            </div>

          {/* Search Box with Enhanced Design */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative group">
                  <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"
                animate={{
                  scale: [1, 1.02, 1],
                  opacity: [0.25, 0.35, 0.25],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="חפש שירות..."
                  className="w-full px-6 py-4 bg-gradient-to-br from-gray-900/90 via-blue-900/90 to-gray-900/90 backdrop-blur-xl rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300"
                />
                <motion.div 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                  animate={{
                    rotate: searchTerm ? [0, 360] : 0,
                  }}
                  transition={{
                    duration: 0.5,
                  }}
                >
                  <svg
                    className="w-6 h-6 text-blue-400"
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
                  </motion.div>
              </div>
              </div>
            </div>

          {/* Price List with Enhanced Design */}
          <motion.div 
            className="bg-gradient-to-br from-gray-900/90 via-blue-900/90 to-gray-900/90 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-white/10 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-h-[600px] overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-blue-500/20 scrollbar-track-blue-900/10">
                <table className="w-full">
                <thead className="sticky top-0 bg-gradient-to-r from-gray-900/95 to-blue-900/95 backdrop-blur-xl z-10">
                  <tr>
                    <th className="px-6 py-4 text-right text-sm font-bold text-blue-400">שירות</th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-blue-400">תיאור</th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-blue-400">מחיר</th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-blue-400">זמן משוער</th>
                    </tr>
                  </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredItems.map((item, index) => (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="group hover:bg-blue-500/10 transition-all duration-300"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {item.isPopular && (
                            <motion.span 
                              className="inline-block px-3 py-1 text-xs font-medium bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full shadow-sm border border-white/10"
                              animate={{
                                scale: [1, 1.05, 1],
                                opacity: [0.9, 1, 0.9],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            >
                                פופולרי
                            </motion.span>
                            )}
                          <span className="font-medium text-gray-300 group-hover:text-blue-300 transition-colors duration-300">
                            {item.name}
                          </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                        <div className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                            {item.description}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                          <motion.div 
                            className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-br from-gray-900/50 via-blue-900/50 to-gray-900/50 shadow-sm border border-white/10"
                            whileHover={{ scale: 1.05 }}
                          >
                            <span className="font-medium text-sm text-blue-400 group-hover:text-blue-300 transition-all duration-300">
                                {item.price}
                              </span>
                          </motion.div>
                          <motion.span 
                            className="text-sm font-medium text-gray-500"
                            animate={{
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: index * 0.1,
                            }}
                          >
                              <span className="text-base opacity-90">{priceRanges[item.priceRange].emoji}</span>
                              {priceRanges[item.priceRange].label}
                          </motion.span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                        <div className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 flex items-center gap-2">
                          <motion.svg 
                            className="w-5 h-5 text-blue-400"
                            animate={{
                              rotate: [0, 360],
                            }}
                            transition={{
                              duration: 8,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </motion.svg>
                            {item.estimatedTime}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
        </div>
      </section>

      <BotAndCall />
      <BlogPage />
      <Footer />
    </div>
  );
}
