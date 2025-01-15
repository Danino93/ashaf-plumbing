module.exports = {

"[project]/app/pricing/page.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>PricingPage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$scroll$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/value/use-scroll.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
;
;
// יצירת מערך קבוע של ערכים לאנימציות
const particlePositions = Array.from({
    length: 40
}, (_, i)=>({
        x: i * 17 % 100,
        y: i * 23 % 100,
        duration: 5 + i % 5 // משך אנימציה בין 5 ל-10 שניות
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
            "ליווי מקצועי לאורך כל הדרך"
        ],
        recommended: false,
        icon: "🏠",
        color: "from-sky-400 to-blue-500"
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
            "תיעוד ומיפוי דיגיטלי"
        ],
        recommended: false,
        icon: "🏢",
        color: "from-blue-600 to-indigo-600"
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
            "פיקוח הנדסי"
        ],
        recommended: false,
        icon: "🏗️",
        color: "from-indigo-600 to-purple-600"
    }
];
const priceCategories = [
    {
        id: "all",
        label: "הכל",
        icon: "🔍"
    },
    {
        id: "plumbing",
        label: "אינסטלציה",
        icon: "🔧"
    },
    {
        id: "leaks",
        label: "איתור נזילות",
        icon: "💧"
    },
    {
        id: "boilers",
        label: "דודי שמש וחשמל",
        icon: "☀️"
    },
    {
        id: "sealing",
        label: "איטום",
        icon: "🏠"
    },
    {
        id: "renovation",
        label: "שיפוצים",
        icon: "🏗️"
    }
];
const priceRanges = {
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
    }
};
const fullPriceList = [
    {
        id: 1,
        name: "ביקור אינסטלטור",
        description: "ביקור בשעות העבודה המקובלות (ימים א'-ה', 07:00-19:00). בשעות הלילה, בשבת או בחג, עלות הביקור עשוייה להתייקר בשיעור של 150%-200%",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 2,
        name: "פתיחת סתימה באסלה",
        description: "פתיחת סתימה בסיסית בגישה נוחה. המחיר אינו כולל פתיחת סתימה בקו הביוב הראשי או פירוק אסלה",
        price: "350 ₪ - 500 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 3,
        name: "פתיחת סתימה בכיור",
        description: "פתיחת סתימה בסיסית בגישה נוחה ואינו כולל פתיחת סתימה בקו הביוב הראשי",
        price: "350 ₪ - 550 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 4,
        name: "פתיחת סתימה באמבטיה",
        description: "פתיחת סתימה בסיסית ואינו כולל פתיחת סתימה בקו הביוב הראשי",
        price: "350 ₪ - 450 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 5,
        name: "פתיחת סתימה בתעלת הניקוז",
        description: "פתיחת סתימה בסיסית שהגישה אליה נוחה. המחיר אינו כולל פתיחת סתימה בקו הביוב הראשי",
        price: "380 ₪ - 450 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 6,
        name: "פתיחת סתימה במרזב",
        description: "המחיר אינו כולל הזמנת ביובית לפתיחת סתימות בלחץ מים",
        price: "400 ₪ - 585 ₪",
        priceRange: "low",
        estimatedTime: "1-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 7,
        name: "איתור נזילה במצלמה תרמית",
        description: "המחיר מתייחס לאיתור של מקור נזילה בודד ואינו כולל סריקה בכל הדירה. במקרים של איתור שני מוקדי נזילה, התייחסו לטווח הגבוה של המחיר. איתור כל מוקד נוסף (3 מוקדים ומעלה) תייקר את עלות העבודה בכ- 40%",
        price: "1,170 ₪ - 1,755 ₪",
        priceRange: "high",
        estimatedTime: "2-3 שעות",
        category: "leaks",
        isPopular: true
    },
    {
        id: 8,
        name: "החלפת ברז",
        description: "החלפת ברז פגום בברז חדש. המחיר אינו כולל את עלות הברז החדש",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 9,
        name: "תיקון נזילה בברז",
        description: "תיקון נזילה בברז קיים. המחיר אינו כולל החלפת חלקים",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 10,
        name: "החלפת סיפון",
        description: "החלפת סיפון פגום בסיפון חדש. המחיר כולל את עלות הסיפון החדש",
        price: "280 ₪ - 450 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 11,
        name: "התקנת כיור",
        description: "התקנת כיור חדש. המחיר אינו כולל את עלות הכיור",
        price: "450 ₪ - 750 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 12,
        name: "התקנת אסלה",
        description: "התקנת אסלה חדשה. המחיר אינו כולל את עלות האסלה",
        price: "450 ₪ - 750 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 13,
        name: "החלפת מושב אסלה",
        description: "החלפת מושב אסלה פגום במושב חדש. המחיר כולל את עלות המושב החדש",
        price: "200 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "30-60 דקות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 14,
        name: "התקנת ניאגרה רגילה (פלסטיק או מונובלוק)",
        description: "המחיר מתייחס להתקנת ניאגרה סטנדרטית או מנונובלוק (לא סמויה), ואינו כולל את עלות הניאגרה או האסלה.",
        price: "450 ₪ - 650 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 15,
        name: "החלפת צינור גמיש",
        description: "החלפת צינור גמיש פגום בצינור חדש. המחיר כולל את עלות הצינור החדש",
        price: "180 ₪ - 250 ₪",
        priceRange: "low",
        estimatedTime: "30-60 דקות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 16,
        name: "התקנת ניאגרה סמויה",
        description: "התקנת מיכל הדחה סמוי. המחיר אינו כולל את עלות הניאגרה",
        price: "1,200 ₪ - 2,000 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 17,
        name: "התקנת מקלחון",
        description: "התקנת מקלחון חדש. המחיר אינו כולל את עלות המקלחון",
        price: "800 ₪ - 1,500 ₪",
        priceRange: "medium",
        estimatedTime: "3-4 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 18,
        name: "התקנת אמבטיה",
        description: "התקנת אמבטיה חדשה. המחיר אינו כולל את עלות האמבטיה",
        price: "1,000 ₪ - 2,000 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 19,
        name: "החלפת צנרת מים בדירה",
        description: "החלפת צנרת המים בדירה. המחיר למטר צנרת, לא כולל חציבות וסגירות",
        price: "200 ₪ - 300 ₪ למטר",
        priceRange: "custom",
        estimatedTime: "תלוי בהיקף העבודה",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 20,
        name: "החלפת צנרת ביוב",
        description: "החלפת צנרת ביוב. המחיר למטר צנרת, לא כולל חציבות וסגירות",
        price: "250 ₪ - 350 ₪ למטר",
        priceRange: "custom",
        estimatedTime: "תלוי בהיקף העבודה",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 21,
        name: "שטיפת קווי ביוב",
        description: "שטיפת קווי ביוב בלחץ מים גבוה. המחיר אינו כולל שימוש בביובית",
        price: "400 ₪ - 800 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 22,
        name: "צילום קווי ביוב",
        description: "צילום וידאו של קווי ביוב לאיתור תקלות ומיפוי המערכת",
        price: "800 ₪ - 1,500 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 23,
        name: "התקנת משאבת מים",
        description: "התקנת משאבת מים חדשה. המחיר אינו כולל את עלות המשאבה",
        price: "800 ₪ - 1,500 ₪",
        priceRange: "medium",
        estimatedTime: "3-4 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 24,
        name: "תיקון משאבת מים",
        description: "תיקון משאבת מים קיימת. המחיר אינו כולל חלקי חילוף",
        price: "350 ₪ - 600 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 25,
        name: "התקנת מסנן מים",
        description: "התקנת מסנן מים חדש. המחיר אינו כולל את עלות המסנן",
        price: "350 ₪ - 500 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 26,
        name: "החלפת מסנן מים",
        description: "החלפת מסנן מים קיים. המחיר כולל את עלות המסנן",
        price: "200 ₪ - 400 ₪",
        priceRange: "low",
        estimatedTime: "30-60 דקות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 27,
        name: "התקנת מרכך מים",
        description: "התקנת מערכת ריכוך מים. המחיר אינו כולל את עלות המערכת",
        price: "800 ₪ - 1,500 ₪",
        priceRange: "medium",
        estimatedTime: "3-4 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 28,
        name: "שטיפת מערכת מים",
        description: "ניקוי וחיטוי של מערכת המים בדירה או בבניין",
        price: "800 ₪ - 2,000 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 29,
        name: "בדיקת לחץ מים",
        description: "בדיקת לחץ מים במערכת האינסטלציה וכיול הלחץ",
        price: "350 ₪ - 500 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 30,
        name: "התקנת מז״ח (מונע זרימה חוזרת)",
        description: "התקנת מז״ח חדש. המחיר אינו כולל את עלות המז״ח",
        price: "800 ₪ - 1,500 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 31,
        name: "איתור נזילה",
        description: "איתור נזילות מים נסתרות ללא הרס",
        price: "החל מ-400 ₪",
        priceRange: "low",
        estimatedTime: "2-3 שעות",
        category: "leaks",
        isPopular: true
    },
    {
        id: 32,
        name: "התקנת דוד שמש",
        description: "התקנת דוד שמש כולל אחריות",
        price: "החל מ-2500 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 33,
        name: "איטום גג",
        description: "איטום גג נגד חדירת מים",
        price: "החל מ-1500 ₪",
        priceRange: "medium",
        estimatedTime: "יום עבודה",
        category: "sealing",
        isPopular: true
    },
    {
        id: 34,
        name: "שיפוץ חדר אמבטיה",
        description: "שיפוץ מקיף כולל החלפת צנרת",
        price: "לפי הצעת מחיר",
        priceRange: "custom",
        estimatedTime: "5-7 ימים",
        category: "renovation",
        isPopular: false
    },
    {
        id: 35,
        name: "התקנת אסלה תלויה",
        description: "התקנת אסלה תלויה כולל מיכל הדחה סמוי. המחיר אינו כולל את עלות האסלה",
        price: "1,500 ₪ - 2,500 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 36,
        name: "התקנת טוחן אשפה",
        description: "המחיר מתייחס להתקנת טוחן אשפה סטנדרטי ולא כולל הטוחן עצמו.טוחן",
        price: "400 ₪ - 700 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 37,
        name: "התקנת ברז פרח",
        description: "התקנת ברז פרח חדש. המחיר אינו כולל את עלות הברז",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 38,
        name: "התקנת ברז נשלף",
        description: "התקנת ברז נשלף חדש. המחיר אינו כולל את עלות הברז",
        price: "300 ₪ - 400 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 39,
        name: "התקנת מונה מים",
        description: "התקנת מונה מים חדש. המחיר אינו כולל את עלות המונה",
        price: "350 ₪ - 500 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 40,
        name: "החלפת אטמים בברז",
        description: "החלפת אטמים בברז קיים. המחיר כולל את עלות האטמים",
        price: "200 ₪ - 300 ₪",
        priceRange: "low",
        estimatedTime: "1 שעה",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 41,
        name: "תיקון נזילה בצנרת",
        description: "תיקון נזילה בצנרת גלויה. המחיר אינו כולל החלפת צנרת",
        price: "350 ₪ - 500 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 42,
        name: "התקנת מערכת סינון מים מרכזית",
        description: "התקנת מערכת סינון מים לכל הבית. המחיר אינו כולל את עלות המערכת",
        price: "1,500 ₪ - 2,500 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 43,
        name: "התקנת מערכת חימום תת רצפתי",
        description: "התקנת מערכת חימום מים תת רצפתית. המחיר אינו כולל את עלות המערכת",
        price: "2,500 ₪ - 5,000 ₪",
        priceRange: "high",
        estimatedTime: "2-3 ימים",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 44,
        name: "התקנת מערכת מים חמים מרכזית",
        description: "התקנת מערכת מים חמים מרכזית לבניין. המחיר אינו כולל את עלות המערכת",
        price: "3,000 ₪ - 6,000 ₪",
        priceRange: "high",
        estimatedTime: "2-3 ימים",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 45,
        name: "בדיקת תקינות צנרת",
        description: "בדיקה מקיפה של מערכת הצנרת כולל דוח מפורט",
        price: "500 ₪ - 1,000 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 46,
        name: "פתיחת סתימה בקו ביוב ראשי",
        description: "פתיחת סתימה בקו הביוב הראשי של הבניין. המחיר אינו כולל הזמנת ביובית",
        price: "450 ₪ - 750 ₪",
        priceRange: "medium",
        estimatedTime: "2-4 שעות",
        category: "plumbing",
        isPopular: true
    },
    {
        id: 50,
        name: "ביקור טכנאי דודי שמש",
        description: "המחיר מתייחס לביקור בשעות העבודה המקובלות (ימים א'-ה', 07:00-19:00). בשעות הלילה, בשבת או בחג, עלות הביקור עשוייה להתייקר בשיעור של 150%-200%",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "boilers",
        isPopular: true
    },
    {
        id: 51,
        name: "החלפת פלאנג'",
        description: "המחיר כולל את הפלאנג' עצמו (פלטה, גוף חימום ומאיץ). החלפת פלאנג' של כרומגן יתייקר את המחיר בכ- 20%. המחיר אינו כולל התקנת תרמוסטט חדש",
        price: "600 ₪ - 750 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 52,
        name: "התקנת גוף חימום",
        description: "המחיר כולל את גוף החימום",
        price: "450 ₪ - 650 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 53,
        name: "התקנת תרמוסטט",
        description: "המחיר כולל את התרמוסטט עצמו ואת העבודה. במידה והדוד ממוקם על גג רעפים או שהגישה אליו לא נוחה, צפו לתוספת של כ-20% במחיר",
        price: "300 ₪ - 400 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 54,
        name: "החלפת צינור בין הדוד לקולט",
        description: "המחיר מתייחס להתקנת צינור תקני באורך של עד 2 מטר וכולל את הצינור עצמו",
        price: "350 ₪ - 500 ₪",
        priceRange: "low",
        estimatedTime: "2-3 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 55,
        name: "התקנת שסתום אל חוזר",
        description: "המחיר כולל את השסתום עצמו. במידה והדוד ממוקם על גג רעפים או שהגישה אליו לא נוחה, צפו לתוספת של כ- 20% במחיר",
        price: "300 ₪ - 400 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 56,
        name: "החלפת שסתום פורק לחץ",
        description: "המחיר כולל את השסתום עצמו. במידה והדוד ממוקם על גג רעפים או שהגישה אליו לא נוחה, צפו לתוספת של כ-20% במחיר",
        price: "350 ₪ - 468 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 57,
        name: "החלפת מערבל מים",
        description: "המחיר כולל את מערבל המים",
        price: "500 ₪ - 600 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 58,
        name: "התקנת דוד שמש",
        description: "המחיר כולל את הדוד, הקולט והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
        price: "4,500 ₪ - 5,850 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "boilers",
        isPopular: true
    },
    {
        id: 59,
        name: "התקנת דוד חשמל",
        description: "המחיר כולל את הדוד והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
        price: "2,500 ₪ - 3,500 ₪",
        priceRange: "high",
        estimatedTime: "3-4 שעות",
        category: "boilers",
        isPopular: true
    },
    {
        id: 60,
        name: "החלפת קולט שמש",
        description: "המחיר כולל את הקולט והתקנה מלאה. המחיר מתייחס לקולט בשטח של 2 מ\"ר",
        price: "2,000 ₪ - 2,500 ₪",
        priceRange: "high",
        estimatedTime: "2-3 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 61,
        name: "החלפת דוד שמש",
        description: "המחיר כולל את הדוד והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
        price: "2,500 ₪ - 3,500 ₪",
        priceRange: "high",
        estimatedTime: "3-4 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 62,
        name: "החלפת דוד חשמל",
        description: "המחיר כולל את הדוד והתקנה מלאה. המחיר מתייחס לדוד בנפח של 150 ליטר. דוד בנפח של 120 ליטר יוזיל את המחיר בכ-10%, דוד בנפח של 200 ליטר ייקר את המחיר בכ-15%",
        price: "2,000 ₪ - 3,000 ₪",
        priceRange: "high",
        estimatedTime: "2-3 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 63,
        name: "ניקוי אבנית בדוד",
        description: "המחיר כולל ניקוי יסודי של הדוד מאבנית",
        price: "400 ₪ - 600 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "boilers",
        isPopular: false
    },
    {
        id: 70,
        name: "ביקור קבלן איטום",
        description: "המחיר מתייחס לביקור בשעות העבודה המקובלות",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "sealing",
        isPopular: true
    },
    {
        id: 71,
        name: "איטום ביריעות ביטומניות 4 מ\"מ",
        description: "המחיר מתייחס לגג בשטח 100 מ\"ר ומעלה ואינו כולל הרמת דוודים, תיקוני בטון ופינוי פסולת",
        price: "95 ₪ - 110 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: true
    },
    {
        id: 72,
        name: "איטום ביריעות ביטומניות 5 מ\"מ",
        description: "המחיר מתייחס לגג בשטח 100 מ\"ר ומעלה ואינו כולל הרמת דוודים, תיקוני בטון ופינוי פסולת",
        price: "115 ₪ - 150 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: true
    },
    {
        id: 73,
        name: "איטום במשחה פוליאוריטנית",
        description: "המחיר מתייחס למינימום 30 מ\"ר",
        price: "105 ₪ - 175 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 74,
        name: "איטום במשחה אקרילית",
        description: "המחיר מתייחס לאיטום גג מרוצף באמצעות מריחת חומר משחתי לבן על בסיס מים",
        price: "60 ₪ - 90 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 75,
        name: "זיפות גגות",
        description: "המחיר מתייחס לגג בשטח של בין 100-200 מ\"ר ואינו כולל פירוק דוודים או תיקוני בטון. בגגים גדולים מקובל להפחית כ- 10% מהעלות למ\"ר",
        price: "40 ₪ - 70 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 76,
        name: "תיקון מקומי באיטום הגג",
        description: "המחיר מתייחס לתיקון מקומי באיטום הגג, וכולל את כל התיקון",
        price: "1,500 ₪ - 3,000 ₪",
        priceRange: "high",
        estimatedTime: "4-8 שעות",
        category: "sealing",
        isPopular: true
    },
    {
        id: 77,
        name: "איטום חדר אמבטיה",
        description: "המחיר מתייחס לאיטום חדר אמבטיה סטנדרטי בגודל 4-6 מ\"ר באמצעות מריחת חומר איטום קר",
        price: "3,000 ₪ - 4,000 ₪",
        priceRange: "high",
        estimatedTime: "יום עבודה",
        category: "sealing",
        isPopular: true
    },
    {
        id: 78,
        name: "איטום מרפסת מרוצפת",
        description: "המחיר כולל פירוק של הריצוף הישן, איטום המרפסת וריצוף מחדש",
        price: "810 ₪ - 1,150 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: true
    },
    {
        id: 79,
        name: "איטום קירות חיצוניים",
        description: "המחיר מתייחס לאיטום קירות חיצוניים באמצעות חומרי איטום מקצועיים",
        price: "120 ₪ - 180 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 80,
        name: "איטום קירות מרתף",
        description: "המחיר מתייחס לאיטום קירות מרתף מבפנים או מבחוץ",
        price: "150 ₪ - 250 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 81,
        name: "איטום בריכת שחייה",
        description: "המחיר מתייחס לאיטום בריכת שחייה באמצעות חומרים מקצועיים",
        price: "180 ₪ - 280 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 82,
        name: "איטום מאגר מים",
        description: "המחיר מתייחס לאיטום מאגר מים באמצעות חומרים מקצועיים",
        price: "160 ₪ - 260 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 83,
        name: "איטום יסודות",
        description: "המחיר מתייחס לאיטום יסודות המבנה",
        price: "140 ₪ - 220 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "sealing",
        isPopular: false
    },
    {
        id: 84,
        name: "איטום מעברי צנרת",
        description: "המחיר מתייחס לאיטום מעברי צנרת בקירות או בגג",
        price: "200 ₪ - 350 ₪ לנקודה",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "sealing",
        isPopular: false
    },
    {
        id: 85,
        name: "איטום תפרי התפשטות",
        description: "המחיר מתייחס לאיטום תפרי התפשטות בבניין",
        price: "80 ₪ - 150 ₪ למטר אורך",
        priceRange: "custom",
        estimatedTime: "תלוי באורך התפר",
        category: "sealing",
        isPopular: false
    },
    {
        id: 86,
        name: "איטום סביב חלונות",
        description: "המחיר מתייחס לאיטום סביב חלונות למניעת חדירת מים",
        price: "150 ₪ - 250 ₪ לחלון",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "sealing",
        isPopular: false
    },
    {
        id: 87,
        name: "איטום מרזבים",
        description: "המחיר מתייחס לאיטום מרזבים ומניעת נזילות",
        price: "200 ₪ - 400 ₪ למרזב",
        priceRange: "low",
        estimatedTime: "2-3 שעות",
        category: "sealing",
        isPopular: false
    },
    {
        id: 90,
        name: "פירוק ריצוף",
        description: "המחיר כולל את פינוי הריצוף",
        price: "90 ₪ - 110 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 91,
        name: "פירוק קרמיקה",
        description: "המחיר כולל את פינוי הקרמיקה",
        price: "50 ₪ - 80 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 92,
        name: "פירוק קירות גבס",
        description: "המחיר מתייחס לפירוק קיר עד 10 מטר רבוע ואינו כולל מכולה ושרוול",
        price: "95 ₪ - 105 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "2-3 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 93,
        name: "הגברת לחץ מים",
        description: "המחיר מתייחס להגברת לחץ מים קרים מהצינור הראשי עד הדירה באמצעות מעקף צנרת, או להגברת לחץ מים חמים מהדוד לדירה. המחיר אינו כולל שבירת וסגירת מרצפות או התקנת משאבת מים",
        price: "600 ₪ - 1,000 ₪",
        priceRange: "medium",
        estimatedTime: "3-4 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 94,
        name: "פירוק אסלה",
        description: "המחיר מתייחס לפירוק אסלה וניאגרה לא סמויה כחלק מעבודת שיפוץ כוללת",
        price: "150 ₪ - 250 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 95,
        name: "פירוק אמבטיה",
        description: "המחיר מתייחס לפירוק ופינוי של אמבטיה אחת כחלק מעבודת שיפוץ כוללת",
        price: "600 ₪ - 900 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 96,
        name: "פירוק חדר אמבטיה",
        description: "המחיר מתייחס לחדר אמבטיה שלם, כולל פירוק הכלים סניטריים והקרמיקה",
        price: "2,000 ₪ - 3,000 ₪",
        priceRange: "high",
        estimatedTime: "יום עבודה",
        category: "renovation",
        isPopular: false
    },
    {
        id: 97,
        name: "פירוק חלון",
        description: "המחיר מתייחס לפירוק חלון עץ בגודל סטנדרטי של 2 מ\"ר כחלק מעבודת שיפוץ כוללת. פירוק חלון אלומיניום ייקר את העבודה בכ- 10%",
        price: "150 ₪ - 250 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 98,
        name: "פירוק משקוף",
        description: "המחיר מתייחס לפירוק משקוף סטנדרטי מעץ כחלק מעבודת שיפוץ כוללת",
        price: "150 ₪ - 250 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 99,
        name: "שבירת קיר",
        description: "המחיר מתייחס לשבירת קיר בלוקים פנימי, כחלק מעבודת שיפוץ כוללת ואינו כולל את פינוי הפסולת או השכרת מכולה",
        price: "100 ₪ - 200 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 100,
        name: "ריצוף גרניט פורצלן",
        description: "המחיר מתייחס לריצוף בגודל 60X60 ואינו כולל את עלות האריחים",
        price: "130 ₪ - 180 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 101,
        name: "ריצוף קרמיקה",
        description: "המחיר מתייחס לריצוף בגודל 45X45 ואינו כולל את עלות האריחים",
        price: "120 ₪ - 160 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 102,
        name: "חיפוי קירות בקרמיקה",
        description: "המחיר מתייחס לחיפוי קירות בקרמיקה בגודל 20X50 ואינו כולל את עלות האריחים",
        price: "130 ₪ - 180 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 103,
        name: "הדבקת פנלים",
        description: "המחיר מתייחס להדבקת פנלים תואמים לריצוף ואינו כולל את עלות הפנלים",
        price: "25 ₪ - 35 ₪ למטר אורך",
        priceRange: "custom",
        estimatedTime: "תלוי באורך",
        category: "renovation",
        isPopular: false
    },
    {
        id: 104,
        name: "הנחת פרקט למינציה",
        description: "המחיר מתייחס להנחת פרקט למינציה כולל פנלים ואינו כולל את עלות הפרקט",
        price: "45 ₪ - 65 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 105,
        name: "הנחת דק סינטטי",
        description: "המחיר מתייחס להנחת דק סינטטי ואינו כולל את עלות הדק",
        price: "120 ₪ - 180 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 106,
        name: "בניית קיר גבס",
        description: "המחיר מתייחס לקיר גבס דו צדדי עם בידוד אקוסטי",
        price: "180 ₪ - 220 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 107,
        name: "בניית מחיצת גבס",
        description: "המחיר מתייחס למחיצת גבס חד צדדית",
        price: "130 ₪ - 170 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 108,
        name: "תקרת גבס",
        description: "המחיר מתייחס לתקרת גבס רגילה ואינו כולל תאורה שקועה",
        price: "170 ₪ - 220 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 109,
        name: "ינר גבס",
        description: "המחיר מתייחס לסינר גבס ברוחב עד 50 ס\"מ",
        price: "130 ₪ - 180 ₪ למטר אורך",
        priceRange: "custom",
        estimatedTime: "תלוי באורך",
        category: "renovation",
        isPopular: false
    },
    {
        id: 110,
        name: "הנמכת תקרה דקורטיבית",
        description: "המחיר מתייחס להנמכת תקרה דקורטיבית כולל תאורה נסתרת",
        price: "250 ₪ - 350 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 111,
        name: "צביעת קירות",
        description: "המחיר מתייחס לצביעה בצבע סופרקריל בגוון אחד וכולל תיקוני שפכטל קלים",
        price: "15 ₪ - 25 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 112,
        name: "צביעת תקרה",
        description: "המחיר מתייחס לצביעה בצבע סופרקריל בגוון אחד וכולל תיקוני שפכטל קלים",
        price: "18 ₪ - 28 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 113,
        name: "טיח פנים",
        description: "המחיר מתייחס לטיח פנים רגיל בשכבה אחת",
        price: "65 ₪ - 85 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 114,
        name: "טיח חוץ",
        description: "המחיר מתייחס לטיח חוץ בשתי שכבות",
        price: "85 ₪ - 110 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 115,
        name: "שפכטל",
        description: "המחיר מתייחס לשפכטל בשתי שכבות",
        price: "35 ₪ - 45 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 116,
        name: "הנחת ריצוף",
        description: "המחיר מתייחס להנחת אריחי ריצוף 60x60 ואינו כולל את עלות האריחים",
        price: "120 ₪ - 150 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 117,
        name: "חיפוי קירות",
        description: "המחיר מתייחס לחיפוי קירות באריחי קרמיקה ואינו כולל את עלות האריחים",
        price: "130 ₪ - 160 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: true
    },
    {
        id: 118,
        name: "הנחת פרקט",
        description: "המחיר מתייחס להנחת פרקט למינציה ואינו כולל את עלות הפרקט",
        price: "45 ₪ - 65 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 119,
        name: "פירוק ריצוף",
        description: "המחיר מתייחס לפירוק ריצוף קיים כולל פינוי",
        price: "45 ₪ - 65 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 120,
        name: "פירוק חיפוי קירות",
        description: "המחיר מתייחס לפירוק חיפוי קירות קיים כולל פינוי",
        price: "45 ₪ - 65 ₪ למטר רבוע",
        priceRange: "custom",
        estimatedTime: "תלוי בגודל השטח",
        category: "renovation",
        isPopular: false
    },
    {
        id: 121,
        name: "התקנת דלת פנים",
        description: "המחיר מתייחס להתקנת דלת פנים סטנדרטית ואינו כולל את עלות הדלת",
        price: "450 ₪ - 650 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "renovation",
        isPopular: true
    },
    {
        id: 122,
        name: "התקנת משקוף",
        description: "המחיר מתייחס להתקנת משקוף לדלת פנים ואינו כולל את עלות המשקוף",
        price: "350 ₪ - 500 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 123,
        name: "התקנת ארון מטבח",
        description: "המחיר מתייחס להתקנת ארון מטבח תחתון ועליון ואינו כולל את עלות הארון",
        price: "1,500 ₪ - 2,500 ₪",
        priceRange: "high",
        estimatedTime: "יום עבודה",
        category: "renovation",
        isPopular: true
    },
    {
        id: 124,
        name: "התקנת ארון אמבטיה",
        description: "המחיר מתייחס להתקנת ארון אמבטיה תלוי ואינו כולל את עלות הארון",
        price: "450 ₪ - 750 ₪",
        priceRange: "medium",
        estimatedTime: "3-4 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 125,
        name: "פירוק דלת פנים",
        description: "המחיר מתייחס לפירוק דלת פנים כולל המשקוף",
        price: "150 ₪ - 250 ₪",
        priceRange: "low",
        estimatedTime: "שעה",
        category: "renovation",
        isPopular: false
    },
    {
        id: 126,
        name: "ביקור חשמלאי",
        description: "המחיר מתייחס לביקור חשמלאי מוסמך לאבחון ותיקון תקלות",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "שעה",
        category: "renovation",
        isPopular: true
    },
    {
        id: 127,
        name: "התקנת נקודת חשמל",
        description: "המחיר מתייחס להתקנת נקודת חשמל חדשה כולל חציבה וחיווט",
        price: "350 ₪ - 450 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "renovation",
        isPopular: true
    },
    {
        id: 128,
        name: "התקנת גוף תאורה",
        description: "המחיר מתייחס להתקנת גוף תאורה ואינו כולל את עלות הגוף",
        price: "150 ₪ - 250 ₪",
        priceRange: "low",
        estimatedTime: "שעה",
        category: "renovation",
        isPopular: false
    },
    {
        id: 129,
        name: "החלפת לוח חשמל",
        description: "המחיר מתייחס להחלפת לוח חשמל דירתי כולל אביזרים",
        price: "2,500 ₪ - 3,500 ₪",
        priceRange: "high",
        estimatedTime: "יום עבודה",
        category: "renovation",
        isPopular: false
    },
    {
        id: 130,
        name: "התקנת מזגן",
        description: "המחיר מתייחס להתקנת מזגן עילי סטנדרטי ואינו כולל את עלות המזגן",
        price: "800 ₪ - 1,200 ₪",
        priceRange: "medium",
        estimatedTime: "3-4 שעות",
        category: "renovation",
        isPopular: true
    },
    {
        id: 131,
        name: "התקנת חלון אלומיניום",
        description: "המחיר מתייחס להתקנת חלון אלומיניום סטנדרטי ואינו כולל את עלות החלון",
        price: "450 ₪ - 750 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "renovation",
        isPopular: true
    },
    {
        id: 132,
        name: "התקנת תריס גלילה חשמלי",
        description: "המחיר מתייחס להתקנת תריס גלילה חשמלי ואינו כולל את עלות התריס",
        price: "350 ₪ - 550 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 133,
        name: "התקנת דלת הזזה",
        description: "המחיר מתייחס להתקנת דלת הזזה מאלומיניום ואינו כולל את עלות הדלת",
        price: "750 ₪ - 1,200 ₪",
        priceRange: "high",
        estimatedTime: "4-5 שעות",
        category: "renovation",
        isPopular: true
    },
    {
        id: 134,
        name: "תיקון חלון אלומיניום",
        description: "המחיר מתייחס לתיקון חלון אלומיניום כולל החלפת גלגלים ואטמים",
        price: "250 ₪ - 450 ₪",
        priceRange: "medium",
        estimatedTime: "1-2 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 135,
        name: "החלפת זכוכית",
        description: "המחיר מתייחס להחלפת זכוכית בחלון אלומיניום ואינו כולל את עלות הזכוכית",
        price: "200 ₪ - 400 ₪",
        priceRange: "medium",
        estimatedTime: "1-2 שעות",
        category: "renovation",
        isPopular: false
    },
    {
        id: 140,
        name: "התקנת טוחן אשפה",
        description: "התקנת טוחן אשפה במטבח. המחיר אינו כולל את עלות הטוחן",
        price: "350 ₪ - 500 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 141,
        name: "התקנת אינטרפוץ",
        description: "המחיר מתייחס להתקנת ברז אינטרפוץ, שבירה וסגירה של הקיר. המחיר אינו כולל את עלות הברז והקרמיקה.",
        price: "2200 ₪ - 2700 ₪",
        priceRange: "medium",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 142,
        name: "התקנת סיפון אמריקאי",
        description: "התקנת סיפון אמריקאי בכיור. המחיר  כולל את עלות הסיפון",
        price: "550 ₪ - 600 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 143,
        name: "התקנת אגנית",
        description: "המחיר מתייחס לאגנית סטנדרטית שגודלה נע בין 80X80 ל-90X90 וכולל בתוכו את האגנית.אגנית",
        price: "1300 ₪ - 1800 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 144,
        name: "התקנת ברז ניל",
        description: "המחיר מתייחס להתקנת ברז ניל אחד וכולל את הברז. במידה ומתקינים מספר ברזים, מקובל לתת הנחה מסוימת על הסכום הכולל של העבודה.",
        price: "300 ₪ - 400 ₪",
        priceRange: "low",
        estimatedTime: "1 שעה",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 150,
        name: "תיקון נזילה באסלה",
        description: "המחיר מתייחס לתיקון האיטום של האסלה או להחלפת גומיית אטם",
        price: "350 ₪ - 550 ₪",
        priceRange: "medium",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 151,
        name: "תיקון נזילה בברז",
        description: "המחיר מתייחס להחלפת גומיות אטם או לחיזוק ברז רופף",
        price: "300 ₪ - 450 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 152,
        name: "תיקון נזילה בניאגרה",
        description: "המחיר מתייחס להחלפת גומיות אטם או מצוף ואינו כולל החלפת מנגנון הדחה. במידה ויש לכם ניאגרה סמויה, התייחסו לטווח המחיר הגבוה",
        price: "340 ₪ - 450 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 153,
        name: "תיקון נזילה בסיפון מתחת לכיור",
        description: "המחיר מתייחס להחלפת גומיית אטם בסיפון",
        price: "300 ₪ - 450 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 154,
        name: "החלפת מנגנון הדחה בניאגרה",
        description: "המחיר מתייחס להחלפת מנגנון הדחה בניאגרה סטנדרטית. החלפת מנגנון בניאגרה סמויה תייקר את עלות העבודה ב- 30%",
        price: "400 ₪ - 650 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 155,
        name: "תיקון פיצוץ בצנרת גלויה",
        description: "המחיר מתייחס לתיקון מקומי בלבד בצינור גלוי בקוטר של 1 צול ועשוי להשתנות בהתאם למורכבות העבודה",
        price: "400 ₪ - 1,050 ₪",
        priceRange: "medium",
        estimatedTime: "2-4 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 156,
        name: "תיקון פיצוץ בצנרת לא גלויה",
        description: "המחיר מתייחס לתיקון מקומי בצנרת לא גלויה וכולל פתיחה של הקיר, תיקון וסגירה של הקיר (ללא צביעה או הדבקת אריחים). במידה ויש צורך בהחלפת צנרת, עלות העבודה תתייקר בהתאם לאורך הצינור",
        price: "1,200 ₪ - 2,500 ₪",
        priceRange: "high",
        estimatedTime: "4-8 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 157,
        name: "תיקון צנרת באמצעים מתקדמים",
        description: "המחיר מתייחס לשימוש בסיב אופטי ובתיקון הנזילה באמצעות הטלאה או איטום אפוקסי (פאץ')",
        price: "2,500 ₪ - 5,500 ₪",
        priceRange: "high",
        estimatedTime: "6-12 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 158,
        name: "הגברת לחץ מים",
        description: "המחיר מתייחס להגברת לחץ מים קרים מהצינור הראשי עד הדירה באמצעות מעקף צנרת, או להגברת לחץ מים חמים מהדוד לדירה. המחיר אינו כולל שבירת וסגירת מרצפות או התקנת משאבת מים",
        price: "600 ₪ - 1,000 ₪",
        priceRange: "medium",
        estimatedTime: "3-4 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 159,
        name: "התקנת נקודת מים",
        description: "המחיר מתייחס להתקנת נקודת מים בגישה קלה, לא כולל חציבה וחיבור לשפכים",
        price: "1,200 ₪ - 1,500 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 160,
        name: "התקנת מרכזיית מים (חנוכיית מים)",
        description: "המחיר מתייחס להתקנת מרכזיית מים חמים / קרים + 8 נקודות יציאה (חצי צול, כולל ברזי ניתוק)",
        price: "1,800 ₪ - 2,200 ₪",
        priceRange: "high",
        estimatedTime: "4-6 שעות",
        category: "plumbing",
        isPopular: false
    },
    {
        id: 170,
        name: "איתור נזילה בחיישן גז",
        description: "המחיר מתייחס לאיתור נזילות בבית סטנדרטי. במקרים של איתור נזילה בשטח גדול כמו משק חקלאי או בתנאי שטח מורכבים, עלות האיתור עשויה להתייקר ב- 50% ואך יותר מזה",
        price: "1,800 ₪ - 2,100 ₪",
        priceRange: "high",
        estimatedTime: "2-4 שעות",
        category: "leaks",
        isPopular: false
    },
    {
        id: 171,
        name: "איתור נזילה באמצעות בדיקת בלון",
        description: "בדיקת בלון מקצועית לאיתור נזילות",
        price: "800 ₪ - 1,000 ₪",
        priceRange: "medium",
        estimatedTime: "1-2 שעות",
        category: "leaks",
        isPopular: false
    },
    {
        id: 172,
        name: "איתור נזילה במצלמת סיב אופטי למערכות מי קולחין וביוב",
        description: "איתור נזילות מתקדם באמצעות מצלמת סיב אופטי",
        price: "2,100 ₪ - 2,500 ₪",
        priceRange: "high",
        estimatedTime: "3-4 שעות",
        category: "leaks",
        isPopular: false
    },
    {
        id: 173,
        name: "איתור נזילה ויזואלית",
        description: "המחיר כולל סריקה מקצועית לצד הידע והניסיון ללא מכשירים מיוחדים",
        price: "250 ₪ - 350 ₪",
        priceRange: "low",
        estimatedTime: "1-2 שעות",
        category: "leaks",
        isPopular: false
    },
    {
        id: 174,
        name: "איתור נזילה אקוסטי",
        description: "המחיר מתייחס לבדיקה עם מכשיר אקוסטי לשמיעת פיצוצי צנרת וגילוי מדוייק",
        price: "700 ₪ - 1,000 ₪",
        priceRange: "medium",
        estimatedTime: "2-3 שעות",
        category: "leaks",
        isPopular: false
    },
    {
        id: 175,
        name: "בדיקת לחות תת ריצפתי",
        description: "המחיר היינו כולל לקיחת דגימת חול למעבדה",
        price: "1,000 ₪ - 1,500 ₪",
        priceRange: "high",
        estimatedTime: "2-3 שעות",
        category: "leaks",
        isPopular: false
    },
    {
        id: 176,
        name: "מד לחות",
        description: "המחיר מתייחס לבדיקה פנימית (מתחת הריצוף/קירות) ללא הרס ושבירות",
        price: "600 ₪ - 800 ₪",
        priceRange: "medium",
        estimatedTime: "1-2 שעות",
        category: "leaks",
        isPopular: false
    }
];
const additionalServices = [
    {
        name: "פתיחת סתימות",
        price: "350 ₪ - 550 ₪"
    },
    {
        name: "איתור נזילות",
        price: "1,170 ₪ - 1,755 ₪",
        icon: "💧",
        description: "איתור נזילות במצלמה תרמית ללא הרס"
    },
    {
        name: "החלפת ברזים",
        price: "250 ₪ - 350 ₪",
        icon: "🔧",
        description: "התקנת ברזים חדשים עם אחריות יצרן"
    },
    {
        name: "תיקון נזילות",
        price: "250 ₪ - 350 ₪",
        icon: "🛠️",
        description: "תיקון נזילות מקצועי עם חומרים איכותיים"
    },
    {
        name: "שטיפת קווים",
        price: "400 ₪ - 800 ₪",
        icon: "🌊",
        description: "שטיפת קווי ביוב בלחץ מים גבוה"
    },
    {
        name: "ביקור אינסטלטור",
        price: "250 ₪ - 350 ₪",
        icon: "👨‍🔧",
        description: "אבחון מקצועי והצעת פתרונות"
    }
];
const benefits = [
    {
        title: "זמינות 24/7",
        description: "שירות חירום זמין בכל שעה",
        icon: "⏰"
    },
    {
        title: "צוות מקצועי",
        description: "אנשי מקצוע מוכנים ומנוסים",
        icon: "‍🔧"
    },
    {
        title: "ציוד מתקדם",
        description: "שימוש בטכנולוגיה חדישה",
        icon: "🔧"
    },
    {
        title: "אחריות מלאה",
        description: "אחריות על כל העבודות",
        icon: "✅"
    }
];
const subCategories = [
    {
        id: "blockages",
        label: "פתיחת סתימות",
        icon: "🚰",
        items: [
            1,
            2,
            3,
            4,
            5,
            6,
            46
        ]
    },
    {
        id: "installations",
        label: "התקנות וחידושים",
        icon: "🔨",
        items: [
            11,
            12,
            35,
            17,
            18,
            16,
            8,
            9,
            10,
            13,
            14,
            15,
            140,
            141,
            142,
            143,
            144
        ]
    },
    {
        id: "repairs",
        label: "תיקונים והחלפות",
        icon: "🔧",
        items: [
            150,
            151,
            152,
            153,
            154,
            155,
            156,
            157
        ]
    },
    {
        id: "leaks",
        label: "איתור וטיפול בנזילות",
        icon: "💧",
        items: [
            7,
            170,
            171,
            172,
            173,
            174,
            175,
            176
        ]
    },
    {
        id: "advanced",
        label: "מערכות מים מתקדמות",
        icon: "⚡",
        items: [
            42,
            43,
            44,
            27,
            30,
            158,
            159,
            160
        ]
    },
    {
        id: "boilers_visit",
        label: "ביקור טכנאי דודי שמש",
        icon: "👨‍🔧",
        items: [
            50
        ]
    },
    {
        id: "boilers_repair",
        label: "תיקון דוד שמש",
        icon: "🔧",
        items: [
            51,
            52,
            53
        ]
    },
    {
        id: "boilers_parts",
        label: "החלפת חלקים",
        icon: "🔄",
        items: [
            54,
            55,
            56,
            57
        ]
    },
    {
        id: "boilers_installation",
        label: "התקנת דוד שמש",
        icon: "☀️",
        items: [
            58,
            59
        ]
    },
    {
        id: "boilers_replacement",
        label: "החלפת דוד שמש",
        icon: "🔁",
        items: [
            60,
            61,
            62
        ]
    },
    {
        id: "boilers_maintenance",
        label: "תחזוקת דוד שמש",
        icon: "🧹",
        items: [
            63
        ]
    },
    {
        id: "sealing_visit",
        label: "ביקור קבלן איטום",
        icon: "🏠",
        items: [
            70
        ]
    },
    {
        id: "sealing_roof",
        label: "איטום גגות",
        icon: "🏠",
        items: [
            71,
            72,
            73,
            74,
            75
        ]
    },
    {
        id: "sealing_repair",
        label: "תיקוני איטום",
        icon: "🔧",
        items: [
            76
        ]
    },
    {
        id: "sealing_bathroom",
        label: "איטום חדרים רטובים",
        icon: "🚿",
        items: [
            77,
            78
        ]
    },
    {
        id: "sealing_walls",
        label: "איטום קירות",
        icon: "🧱",
        items: [
            79,
            80
        ]
    },
    {
        id: "sealing_pools",
        label: "איטום בריכות ומאגרים",
        icon: "💧",
        items: [
            81,
            82
        ]
    },
    {
        id: "sealing_foundations",
        label: "איטום יסודות",
        icon: "🏗️",
        items: [
            83
        ]
    },
    {
        id: "sealing_details",
        label: "איטום פרטים",
        icon: "🔍",
        items: [
            84,
            85,
            86,
            87
        ]
    },
    {
        id: "renovation_demolition",
        label: "פירוק ופינוי",
        icon: "🔨",
        items: [
            90,
            91,
            92,
            93,
            94,
            95,
            96,
            97,
            98,
            99
        ]
    },
    {
        id: "renovation_flooring",
        label: "ריצוף וחיפוי",
        icon: "🏗️",
        items: [
            100,
            101,
            102,
            103,
            104,
            105,
            116,
            117,
            118,
            119,
            120
        ]
    },
    {
        id: "renovation_drywall",
        label: "קירות גבס",
        icon: "🧱",
        items: [
            106,
            107,
            108,
            109,
            110
        ]
    },
    {
        id: "renovation_paint",
        label: "צבע וטיח",
        icon: "🎨",
        items: [
            111,
            112,
            113,
            114,
            115
        ]
    },
    {
        id: "renovation_carpentry",
        label: "נגרות",
        icon: "🪚",
        items: [
            121,
            122,
            123,
            124,
            125
        ]
    },
    {
        id: "renovation_aluminum",
        label: "אלומיניום",
        icon: "🪟",
        items: [
            131,
            132,
            133,
            134,
            135
        ]
    },
    {
        id: "renovation_electric",
        label: "חשמל",
        icon: "⚡",
        items: [
            126,
            127,
            128,
            129,
            130
        ]
    }
];
function PricingPage() {
    const [isScrolled, setIsScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const heroRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { scrollY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$scroll$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useScroll"])();
    const heroOpacity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTransform"])(scrollY, [
        0,
        300
    ], [
        1,
        0
    ]);
    const heroScale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTransform"])(scrollY, [
        0,
        300
    ], [
        1,
        0.8
    ]);
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const [selectedSubCategory, setSelectedSubCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedPriceRange, setSelectedPriceRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Reset subcategory when main category changes
        setSelectedSubCategory(null);
    }, [
        selectedCategory
    ]);
    // Filter items based on category, subcategory and search term
    const filteredItems = fullPriceList.filter((item)=>{
        const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
        const matchesSubCategory = !selectedSubCategory || subCategories.find((sub)=>sub.id === selectedSubCategory)?.items.includes(item.id);
        const matchesSearch = searchTerm === "" || item.name.includes(searchTerm) || item.description.includes(searchTerm);
        return matchesCategory && matchesSubCategory && matchesSearch;
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleScroll = ()=>{
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return ()=>window.removeEventListener("scroll", handleScroll);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-b from-white to-gray-50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].nav, {
                initial: {
                    y: -100
                },
                animate: {
                    y: isScrolled ? 0 : -100
                },
                transition: {
                    duration: 0.3
                },
                className: "fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg shadow-lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-4 py-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xl font-bold text-blue-600",
                                children: "מחירון שירותים"
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 1870,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-6",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "tel:052-4516082",
                                    className: "flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "📞"
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 1873,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: "052-4516082"
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 1874,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1872,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 1871,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 1869,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/pricing/page.tsx",
                    lineNumber: 1868,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 1862,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                ref: heroRef,
                style: {
                    opacity: heroOpacity,
                    scale: heroScale
                },
                className: "relative min-h-[80vh] flex items-center justify-center overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-b from-blue-500/20 to-white/0"
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 1888,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0",
                                children: particlePositions.slice(0, 20).map((pos, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: "absolute w-2 h-2 bg-blue-500/20 rounded-full",
                                        initial: {
                                            x: `${pos.x}%`,
                                            y: `${pos.y}%`
                                        },
                                        animate: {
                                            y: [
                                                "-20%",
                                                "120%"
                                            ]
                                        },
                                        transition: {
                                            duration: pos.duration,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }
                                    }, i, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 1892,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 1890,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 1887,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container mx-auto px-4 relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: 0.8
                            },
                            className: "text-center max-w-4xl mx-auto",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        scale: 0.5
                                    },
                                    animate: {
                                        opacity: 1,
                                        scale: 1
                                    },
                                    transition: {
                                        duration: 0.5,
                                        delay: 0.2
                                    },
                                    className: "inline-block bg-gradient-to-r from-blue-600 to-blue-400 text-white px-6 py-2 rounded-full text-sm font-medium mb-6",
                                    children: "המחירים הטובים ביותר באזור"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1919,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h1, {
                                    initial: {
                                        opacity: 0,
                                        y: 20
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: 0.5,
                                        delay: 0.3
                                    },
                                    className: "text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                    children: "מחירון אינסטלציה"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1927,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                                    initial: {
                                        opacity: 0,
                                        y: 20
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: 0.5,
                                        delay: 0.4
                                    },
                                    className: "text-xl text-gray-600 mb-12",
                                    children: 'המחירים כוללים מע"מ'
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1935,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                                    initial: {
                                        opacity: 0,
                                        y: 20
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    transition: {
                                        duration: 0.5,
                                        delay: 0.5
                                    },
                                    className: "text-lg text-gray-600 mb-12",
                                    children: "מחירון המקצוענים לשירותי אינסטלציה מציג את טווח המחירים המומלץ לעבודות הנפוצות בתחום. המחירון מתעדכן באמצעות סטטיסטיקה על אלפי עבודות אמיתיות שנאספו על ידי בקרת השירות שלנו. המחירון מייצג את מחירי השוק בתחום האינסטלציה, משלב פירוט מלא של מרכיבי העבודה וכן את האלמנטים שעשויים להשפיע על המחיר הסופי של השירות."
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1943,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 md:grid-cols-4 gap-6 mt-12",
                                    children: benefits.map((benefit, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                            initial: {
                                                opacity: 0,
                                                y: 20
                                            },
                                            animate: {
                                                opacity: 1,
                                                y: 0
                                            },
                                            transition: {
                                                delay: 0.5 + index * 0.1
                                            },
                                            className: "bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-3xl mb-4 block",
                                                    children: benefit.icon
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1962,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-bold mb-2",
                                                    children: benefit.title
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1963,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-gray-600 text-sm",
                                                    children: benefit.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1964,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, index, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 1955,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1953,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 1913,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 1912,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 1882,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 relative",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            className: "text-center max-w-3xl mx-auto mb-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        scale: 0.5
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        scale: 1
                                    },
                                    viewport: {
                                        once: true
                                    },
                                    className: "inline-block bg-blue-500/10 backdrop-blur-sm px-6 py-2 rounded-full text-blue-600 text-sm font-medium mb-6",
                                    children: "התקנות וחידושים"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1981,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                    children: "התקנות וחידושים"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1989,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-gray-600",
                                    children: "מחירון המקצוענים לשירותי אינסטלציה מציג את טווח המחירים המומלץ לעבודות הנפוצות בתחום. המחירון מתעדכן באמצעות סטטיסטיקה על אלפי עבודות אמיתיות שנאספו על ידי בקרת השירות שלנו."
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1992,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 1975,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid md:grid-cols-3 gap-8",
                            children: pricingPlans.map((plan, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        y: 20
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    viewport: {
                                        once: true
                                    },
                                    transition: {
                                        duration: 0.5,
                                        delay: index * 0.1
                                    },
                                    whileHover: {
                                        y: -10
                                    },
                                    className: `relative bg-white rounded-2xl shadow-xl overflow-hidden group ${plan.recommended ? "ring-2 ring-blue-500" : ""}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2011,
                                            columnNumber: 17
                                        }, this),
                                        plan.recommended && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-4 right-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                initial: {
                                                    scale: 0
                                                },
                                                animate: {
                                                    scale: 1
                                                },
                                                className: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg",
                                                children: "החבילה המומלצת"
                                            }, void 0, false, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2015,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2014,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-4xl mb-4 block",
                                                    children: plan.icon
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2026,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-2xl font-bold mb-2",
                                                    children: plan.name
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2027,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-gray-600 mb-6",
                                                    children: plan.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2028,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                                    children: plan.price
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2029,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "space-y-4 mb-8",
                                                    children: plan.features.map((feature, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].li, {
                                                            initial: {
                                                                opacity: 0,
                                                                x: -20
                                                            },
                                                            whileInView: {
                                                                opacity: 1,
                                                                x: 0
                                                            },
                                                            viewport: {
                                                                once: true
                                                            },
                                                            transition: {
                                                                delay: idx * 0.1
                                                            },
                                                            className: "flex items-center gap-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                    whileHover: {
                                                                        scale: 1.2
                                                                    },
                                                                    className: "w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center flex-shrink-0",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                        className: "w-3 h-3 text-white",
                                                                        fill: "none",
                                                                        stroke: "currentColor",
                                                                        viewBox: "0 0 24 24",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                            strokeLinecap: "round",
                                                                            strokeLinejoin: "round",
                                                                            strokeWidth: 2,
                                                                            d: "M5 13l4 4L19 7"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/pricing/page.tsx",
                                                                            lineNumber: 2052,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2046,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2042,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-700",
                                                                    children: feature
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2060,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, idx, true, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2034,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2032,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                    whileHover: {
                                                        scale: 1.05
                                                    },
                                                    whileTap: {
                                                        scale: 0.95
                                                    },
                                                    className: `w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg ${plan.recommended ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-indigo-500/25" : "bg-gray-100 text-gray-900 hover:bg-gray-200"}`,
                                                    children: plan.recommended ? "בחר חבילה זו" : "צור קשר עכשיו"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2064,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2025,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1999,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 1997,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/pricing/page.tsx",
                    lineNumber: 1974,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 1973,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-gray-50/50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            className: "text-center max-w-3xl mx-auto mb-16",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        scale: 0.5
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        scale: 1
                                    },
                                    viewport: {
                                        once: true
                                    },
                                    className: "inline-block bg-blue-500/10 backdrop-blur-sm px-6 py-2 rounded-full text-blue-600 text-sm font-medium mb-6",
                                    children: "תיקונים והחלפות"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2091,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                    children: "תיקונים והחלפות"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2099,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-gray-600",
                                    children: "מחירון המקצוענים לשירותי אינסטלציה מציג את טווח המחירים המומלץ לעבודות הנפוצות בתחום. המחירון מתעדכן באמצעות סטטיסטיקה על אלפי עבודות אמיתיות שנאספו על ידי בקרת השירות שלנו."
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2102,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2085,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-5xl mx-auto mb-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col md:flex-row gap-6 mb-8",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "חפש שירות, מחיר או תיאור...",
                                                value: searchTerm,
                                                onChange: (e)=>setSearchTerm(e.target.value),
                                                className: "w-full px-6 py-4 bg-white/80 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                                            }, void 0, false, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2111,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400",
                                                children: "🔍"
                                            }, void 0, false, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2118,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2110,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2109,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-4 mb-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-3",
                                            children: priceCategories.map((category)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                    whileHover: {
                                                        scale: 1.05,
                                                        y: -2
                                                    },
                                                    whileTap: {
                                                        scale: 0.95
                                                    },
                                                    onClick: ()=>setSelectedCategory(category.id),
                                                    className: `px-6 py-3 rounded-full font-medium transition-all duration-300 backdrop-blur-xl shadow-sm hover:shadow-lg ${selectedCategory === category.id ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg ring-2 ring-blue-500/20" : "bg-white/80 text-gray-600 hover:bg-white/90 border border-blue-100 hover:border-blue-200"}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "inline-block ml-2 transition-transform duration-300 group-hover:scale-110",
                                                            children: category.icon
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2140,
                                                            columnNumber: 21
                                                        }, this),
                                                        category.label
                                                    ]
                                                }, category.id, true, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2129,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2127,
                                            columnNumber: 15
                                        }, this),
                                        (selectedCategory === "renovation" || selectedCategory === "boilers" || selectedCategory === "sealing" || selectedCategory === "plumbing" || selectedCategory === "leaks") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                    whileHover: {
                                                        scale: 1.02,
                                                        y: -2
                                                    },
                                                    whileTap: {
                                                        scale: 0.98
                                                    },
                                                    onClick: ()=>setSelectedSubCategory(null),
                                                    className: `flex items-center gap-1.5 px-3 py-2 rounded-full transition-all duration-300 group shadow-sm hover:shadow-lg text-sm ${selectedSubCategory === null ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white ring-2 ring-blue-500/20" : "bg-white/50 hover:bg-white/80 border border-blue-100 hover:border-blue-200"}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-base transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12",
                                                            children: "🔍"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2162,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `font-medium ${selectedSubCategory === null ? "text-white" : "text-gray-700 group-hover:text-blue-600"}`,
                                                            children: "הכל"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2165,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, "all", true, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2151,
                                                    columnNumber: 19
                                                }, this),
                                                subCategories.filter((cat)=>{
                                                    if (selectedCategory === "renovation") {
                                                        return cat.id.startsWith("renovation_");
                                                    }
                                                    if (selectedCategory === "boilers") {
                                                        return cat.id.startsWith("boilers_");
                                                    }
                                                    if (selectedCategory === "sealing") {
                                                        return cat.id.startsWith("sealing_");
                                                    }
                                                    if (selectedCategory === "plumbing") {
                                                        return cat.id === "blockages" || cat.id === "installations" || cat.id === "repairs" || cat.id === "advanced";
                                                    }
                                                    if (selectedCategory === "leaks") {
                                                        return cat.id === "leaks";
                                                    }
                                                    return true;
                                                }).map((subCategory)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                        whileHover: {
                                                            scale: 1.02,
                                                            y: -2
                                                        },
                                                        whileTap: {
                                                            scale: 0.98
                                                        },
                                                        onClick: ()=>setSelectedSubCategory(subCategory.id),
                                                        className: `flex items-center gap-1.5 px-3 py-2 rounded-full transition-all duration-300 group shadow-sm hover:shadow-lg text-sm ${selectedSubCategory === subCategory.id ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white ring-2 ring-blue-500/20" : "bg-white/50 hover:bg-white/80 border border-blue-100 hover:border-blue-200"}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-base transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12",
                                                                children: subCategory.icon
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2204,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `font-medium ${selectedSubCategory === subCategory.id ? "text-white" : "text-gray-700 group-hover:text-blue-600"}`,
                                                                children: subCategory.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2207,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `ml-auto text-xs ${selectedSubCategory === subCategory.id ? "text-white/70" : "text-gray-400 group-hover:text-blue-400"}`,
                                                                children: subCategory.items.length
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2214,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, subCategory.id, true, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2193,
                                                        columnNumber: 21
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2150,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2125,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-2 mb-8 items-end",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-medium text-gray-500 mb-2",
                                            children: "סינון לפי מחיר:"
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2228,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap justify-end gap-2",
                                            children: Object.entries(priceRanges).map(([key, range])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                    whileHover: {
                                                        scale: 1.05,
                                                        y: -2
                                                    },
                                                    whileTap: {
                                                        scale: 0.95
                                                    },
                                                    className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/90 border border-blue-100 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group hover:border-blue-200",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-base transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12",
                                                            children: range.emoji
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2237,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-sm font-medium bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300",
                                                            children: range.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2240,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, key, true, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2231,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2229,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2227,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden border border-white/20",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "max-h-[600px] overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-blue-100",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                            className: "w-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                    className: "sticky top-0 bg-gradient-to-r from-blue-50 to-indigo-50 z-10",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: "px-6 py-4 text-right text-sm font-bold text-blue-900/70",
                                                                children: "שירות"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2254,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: "px-6 py-4 text-right text-sm font-bold text-blue-900/70",
                                                                children: "תיאור"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2255,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: "px-6 py-4 text-right text-sm font-bold text-blue-900/70",
                                                                children: "מחיר"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2256,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: "px-6 py-4 text-right text-sm font-bold text-blue-900/70",
                                                                children: "זמן משוער"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2257,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2253,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2252,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                    className: "divide-y divide-gray-100",
                                                    children: filteredItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].tr, {
                                                            initial: {
                                                                opacity: 0,
                                                                y: 20
                                                            },
                                                            whileInView: {
                                                                opacity: 1,
                                                                y: 0
                                                            },
                                                            viewport: {
                                                                once: true
                                                            },
                                                            className: "group hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 transition-all duration-300",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-3",
                                                                        children: [
                                                                            item.isPopular && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "inline-block px-3 py-1 text-xs font-medium bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-sm ring-2 ring-blue-500/20 transition-all duration-300 hover:shadow-lg hover:scale-105",
                                                                                children: "פופולרי"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                                lineNumber: 2272,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium text-gray-900",
                                                                                children: item.name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                                lineNumber: 2276,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2270,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2269,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-gray-600 group-hover:text-gray-900 transition-colors",
                                                                        children: item.description
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2280,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2279,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center gap-2",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "inline-flex items-center px-4 py-1.5 rounded-full bg-white shadow-sm border border-blue-100 group-hover:border-blue-200 transition-all duration-300 hover:shadow-lg",
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "font-medium text-sm bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-indigo-700 transition-all",
                                                                                    children: item.price
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                                    lineNumber: 2287,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                                lineNumber: 2286,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-sm font-medium text-gray-500",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-base opacity-90",
                                                                                        children: priceRanges[item.priceRange].emoji
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                                        lineNumber: 2292,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    priceRanges[item.priceRange].label
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                                lineNumber: 2291,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2285,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2284,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-gray-600 group-hover:text-gray-900 transition-colors",
                                                                        children: item.estimatedTime
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2298,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2297,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, item.id, true, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2262,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2260,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2251,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2250,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2249,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2108,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/pricing/page.tsx",
                    lineNumber: 2084,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 2083,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent"
                        }, void 0, false, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2315,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2314,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container mx-auto px-4 relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                whileInView: {
                                    opacity: 1,
                                    y: 0
                                },
                                viewport: {
                                    once: true
                                },
                                className: "text-center max-w-3xl mx-auto mb-16",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            scale: 0.5
                                        },
                                        whileInView: {
                                            opacity: 1,
                                            scale: 1
                                        },
                                        viewport: {
                                            once: true
                                        },
                                        className: "inline-block bg-blue-500/10 backdrop-blur-sm px-6 py-2 rounded-full text-blue-600 text-sm font-medium mb-6",
                                        children: "שירותים נוספים"
                                    }, void 0, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2325,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                        children: "כל השירותים שלנו"
                                    }, void 0, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2333,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xl text-gray-600",
                                        children: "מגוון שירותי אינסטלציה נוספים במחירים אטרקטיביים"
                                    }, void 0, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2336,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 2319,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid sm:grid-cols-2 md:grid-cols-3 gap-8",
                                children: additionalServices.map((service, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            scale: 0.9
                                        },
                                        whileInView: {
                                            opacity: 1,
                                            scale: 1
                                        },
                                        viewport: {
                                            once: true
                                        },
                                        transition: {
                                            duration: 0.5,
                                            delay: index * 0.1
                                        },
                                        whileHover: {
                                            scale: 1.05,
                                            boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                                        },
                                        className: "bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all relative overflow-hidden group",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-0 bg-gradient-to-br from-blue-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity"
                                            }, void 0, false, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2355,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-4 mb-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                whileHover: {
                                                                    scale: 1.2,
                                                                    rotate: 360
                                                                },
                                                                transition: {
                                                                    duration: 0.5
                                                                },
                                                                className: "text-4xl",
                                                                children: service.icon
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2358,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-xl font-bold mb-1",
                                                                        children: service.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2366,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-blue-600 font-medium",
                                                                        children: service.price
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2367,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2365,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2357,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600",
                                                        children: service.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2370,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2356,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, index, true, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2343,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 2341,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2318,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 2313,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "py-20 bg-gradient-to-br from-blue-600 to-indigo-600 relative overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0",
                        children: particlePositions.slice(20, 40).map((pos, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "absolute w-2 h-2 bg-white/20 rounded-full",
                                initial: {
                                    x: `${pos.x}%`,
                                    y: `${pos.y}%`
                                },
                                animate: {
                                    y: [
                                        "-20%",
                                        "120%"
                                    ]
                                },
                                transition: {
                                    duration: pos.duration,
                                    repeat: Infinity,
                                    ease: "linear"
                                }
                            }, i, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 2383,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2380,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "container mx-auto px-4 relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true
                            },
                            className: "text-center max-w-3xl mx-auto",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        scale: 0.5
                                    },
                                    whileInView: {
                                        opacity: 1,
                                        scale: 1
                                    },
                                    viewport: {
                                        once: true
                                    },
                                    className: "inline-block bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full text-white text-sm font-medium mb-6",
                                    children: "צריכים עזרה?"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2409,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-4xl font-bold mb-6 text-white",
                                    children: "אנחנו כאן בשבילכם 24/7"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2417,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-blue-100 mb-12",
                                    children: "צרו אתנו קשר לקבלת ייעוץ מקצועי והצעת מחיר ללא התחייבות"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2420,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col sm:flex-row justify-center gap-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].a, {
                                            href: "tel:052-4516082",
                                            whileHover: {
                                                scale: 1.05,
                                                y: -2
                                            },
                                            whileTap: {
                                                scale: 0.95
                                            },
                                            className: "bg-white text-blue-900 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12",
                                                    children: "📞"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2430,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "052-4516082"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2431,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2424,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/contact",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                whileHover: {
                                                    scale: 1.05,
                                                    y: -2
                                                },
                                                whileTap: {
                                                    scale: 0.95
                                                },
                                                className: "bg-blue-500/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-blue-500/30 transition-all duration-300 border border-white/20 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12",
                                                        children: "✉️"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2439,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "צור קשר"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2440,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2434,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2433,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2423,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2403,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2402,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 2379,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/pricing/page.tsx",
        lineNumber: 1860,
        columnNumber: 5
    }, this);
}
}}),
"[project]/app/pricing/page.tsx [app-rsc] (ecmascript, Next.js server component, client modules ssr)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=app_pricing_page_tsx_c7d615._.js.map