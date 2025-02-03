"use client";

import React from 'react';
import LeakDetectionLayout from '@/app/components/LeakDetectionLayout';
import { motion } from 'framer-motion';
import { createServiceSchema } from '@/lib/metadata/schemas';
import { ServiceInfo, CityInfo } from '@/lib/metadata/types';

const serviceInfo: ServiceInfo = {
  id: 'leak-detection',
  name: 'איתור נזילות',
  description: 'שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית וציוד מתקדם.',
  shortDescription: 'שירות מקצועי לאיתור נזילות בכפר סבא עם מצלמה תרמית וציוד מתקדם',
  features: [
    'מצלמה תרמית FLIR מתקדמת',
    'ציוד מתקדם לאיתור נזילות',
    'צוות מקצועי ומיומן',
    'שירות 24/7',
    'הגעה מהירה תוך 30 דקות'
  ],
  benefits: [
    'איתור מדויק של נזילות',
    'מניעת נזקי רטיבות',
    'חיסכון בעלויות תיקון',
    'שירות מקצועי ואמין',
    'אחריות על העבודה'
  ],
  images: [
    {
      url: '/images/leak-detection-kfar-saba.jpg',
      width: 1200,
      height: 630,
      alt: 'איתור נזילות בכפר סבא'
    },
    {
      url: '/images/leak-detection-expert-kfar-saba.jpg',
      width: 800,
      height: 600,
      alt: 'מומחה איתור נזילות בכפר סבא'
    }
  ],
  priceRange: '₪₪₪'
};

const cityInfo: CityInfo = {
  id: 'kfar-saba',
  name: 'כפר סבא',
  nameInEnglish: 'Kfar Saba',
  region: 'השרון',
  description: 'כפר סבא היא עיר במחוז המרכז, ישראל. העיר ממוקמת באזור השרון ומהווה מרכז עירוני חשוב באזור.',
  coordinates: {
    latitude: 32.175,
    longitude: 34.907
  }
};

export default function KfarSabaLeakDetection() {
  const seoData = {
    title: 'איתור נזילות בכפר סבא | מומחים לאיתור נזילות מים 24/7',
    description: 'שירות מקצועי לאיתור נזילות בכפר סבא והסביבה 📱 זמינים 24/7 ⭐ מצלמה תרמית מתקדמת ⭐ מכשור מתקדם לגילוי נזילות ⭐ מחירים הוגנים ⭐ הגעה תוך 30 דקות',
    keywords: [
      'איתור נזילות בכפר סבא',
      'איתור נזילות מים בכפר סבא',
      'גילוי נזילות בכפר סבא',
      'בדיקת נזילות בכפר סבא',
      'מכשיר לאיתור נזילה בכפר סבא',
      'חברה לאיתור נזילות בכפר סבא',
      'מאתר נזילות בכפר סבא'
    ],
    openGraph: {
      title: 'איתור נזילות בכפר סבא | שירות מקצועי 24/7',
      description: 'שירות מקצועי לאיתור נזילות בכפר סבא. צוות מומחים עם מצלמה תרמית וציוד מתקדם לאיתור נזילות מים. הגעה מהירה ומחירים הוגנים.',
      url: 'https://ashaf-d.com/leak-detection/service-areas/kfar-saba',
      images: [
        {
          url: '/images/leak-detection-kfar-saba.jpg',
          alt: 'איתור נזילות בכפר סבא'
        }
      ]
    },
    other: {
      canonicalUrl: 'https://ashaf-d.com/leak-detection/service-areas/kfar-saba'
    },
    schema: createServiceSchema(serviceInfo, cityInfo)
  };

  const mainTitleData = {
    title: 'איתור נזילות מקצועי בכפר סבא',
    subtitle: 'המומחים לאיתור נזילה בכפר סבא',
    description: 'שירות מקצועי לאיתור נזילות בכפר סבא עם מצלמה תרמית וציוד מתקדם. צוות מומחים עם 20+ שנות ניסיון, הגעה מהירה תוך 30 דקות ומחירים הוגנים.'
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "אשף האינסטלציה - איתור נזילות בכפר סבא",
    "description": "שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. צוות מומחים עם ציוד מתקדם לגילוי נזילות מים, ביוב וגז.",
    "url": "https://ashaf-d.com/leak-detection/service-areas/kfar-saba",
    "telephone": "052-4516082",
    "priceRange": "₪₪₪",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "כפר סבא",
      "addressRegion": "השרון",
      "addressCountry": "IL"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 32.175,
      "longitude": 34.907
    },
    "areaServed": {
      "@type": "City",
      "name": "כפר סבא",
      "sameAs": "https://he.wikipedia.org/wiki/כפר_סבא"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "שירותי איתור נזילות",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "איתור נזילות מים",
            "description": "שירות מקצועי לאיתור נזילות מים בכפר סבא עם ציוד מתקדם"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "גילוי נזילות בקירות",
            "description": "איתור נזילות בקירות ללא הרס עם מצלמה טרמית"
          }
        }
      ]
    },
    "review": {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": "דני כהן"
      },
      "reviewBody": "שירות מעולה ומקצועי. הגיעו במהירות ופתרו את הבעיה. ממליץ בחום!"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "120",
      "bestRating": "5",
      "worstRating": "1"
    }
  };

  const heroData = {
    title: "איתור נזילות בכפר סבא",
    subtitle: "שירות מקצועי 24/7",
    description: "צוות המומחים שלנו מספק שירות מקצועי לאיתור נזילות בכפר סבא והסביבה. אנו משתמשים בטכנולוגיה המתקדמת ביותר כולל מצלמה טרמית וציוד מתקדם לאיתור מדויק של נזילות.",
    mainImage: {
      src: "/images/leak-detection-hero.jpg",
      alt: "איתור נזילות בכפר סבא - צוות מקצועי"
    },
    breadcrumbs: [
      {
        label: "דף הבית",
        href: "/"
      },
      {
        label: "איתור נזילות",
        href: "/leak-detection"
      },
      {
        label: "כפר סבא",
        href: "/leak-detection/service-areas/kfar-saba"
      }
    ]
  };

  const expertData = {
    title: "המומחים לאיתור נזילות בכפר סבא",
    subtitle: "טכנולוגיה מתקדמת",
    description: "אנו מתמחים באיתור נזילות בכפר סבא תוך שימוש בציוד המתקדם ביותר בשוק. הצוות שלנו מצויד במצלמה טרמית, גלאי רטיבות, מכשור אקוסטי וציוד נוסף המאפשר איתור מדויק של נזילות ללא הרס.",
    image: {
      src: "/images/leak-detection-expert.jpg",
      alt: "צוות מומחה לאיתור נזילות"
    },
    features: [
      'מצלמה תרמית FLIR מתקדמת',
      'ציוד אקוסטי לגילוי נזילות',
      'צוות מקצועי עם ניסיון רב',
      'שירות 24/7 בכל אזור כפר סבא'
    ],
    benefits: [
      'איתור מדויק של נזילות ללא הרס',
      'חיסכון בזמן ובעלויות תיקון',
      'מניעת נזקים עתידיים',
      'שירות מקצועי ואמין'
    ]
  };

  const navigationData = [
    {
      id: "about",
      label: "אודות",
      href: "#about"
    },
    {
      id: "services",
      label: "שירותים",
      href: "#services"
    },
    {
      id: "process",
      label: "תהליך העבודה",
      href: "#process"
    },
    {
      id: "benefits",
      label: "יתרונות",
      href: "#benefits"
    },
    {
      id: "problems",
      label: "בעיות נפוצות",
      href: "#problems"
    },
    {
      id: "technology",
      label: "טכנולוגיה",
      href: "#technology"
    },
    {
      id: "faq",
      label: "שאלות נפוצות",
      href: "#faq"
    },
    {
      id: "areas",
      label: "אזורי שירות",
      href: "#areas"
    },
    {
      id: "seasonal-guide",
      label: "מדריך עונתי",
      href: "#seasonal-guide"
    },
    {
      id: "technology-comparison",
      label: "השוואת טכנולוגיות",
      href: "#technology-comparison"
    },
    {
      id: "qa-forum",
      label: "פורום שאלות",
      href: "#qa-forum"
    },
    {
      id: "maintenance-guide",
      label: "מדריך תחזוקה",
      href: "#maintenance-guide"
    },
    {
      id: "insurance-guide",
      label: "מדריך ביטוח",
      href: "#insurance-guide"
    },
    {
      id: "emergency",
      label: "מדריך חירום",
      href: "#emergency"
    }
  ];

  const fadeInUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const listItemVariants = {
    hidden: { x: -10, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <LeakDetectionLayout
      seoData={seoData}
      mainTitleData={mainTitleData}
      heroData={heroData}
      expertData={expertData}
      navigationData={navigationData}
    >
      {/* Custom Content */}
    </LeakDetectionLayout>
  );
}
