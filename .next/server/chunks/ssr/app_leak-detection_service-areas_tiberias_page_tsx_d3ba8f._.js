module.exports = {

"[project]/app/leak-detection/service-areas/tiberias/page.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>TiberiasLeakDetectionPage)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$LeakDetectionLayout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/components/LeakDetectionLayout.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
// אנימציות בסיסיות
const fadeInUp = {
    initial: {
        opacity: 0,
        y: 60
    },
    animate: {
        opacity: 1,
        y: 0
    },
    transition: {
        duration: 0.6
    }
};
const staggerChildren = {
    animate: {
        transition: {
            staggerChildren: 0.2
        }
    }
};
const fadeIn = {
    initial: {
        opacity: 0
    },
    animate: {
        opacity: 1
    },
    transition: {
        duration: 0.6
    }
};
const slideFromRight = {
    initial: {
        opacity: 0,
        x: 100
    },
    animate: {
        opacity: 1,
        x: 0
    },
    transition: {
        duration: 0.6
    }
};
const slideFromLeft = {
    initial: {
        opacity: 0,
        x: -100
    },
    animate: {
        opacity: 1,
        x: 0
    },
    transition: {
        duration: 0.6
    }
};
// עדכון סגנון הכותרות בכל הסקשנים
const sectionHeaderClasses = "text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 mb-6 text-center";
function TiberiasLeakDetectionPage() {
    // SEO Data
    const seoData = {
        title: 'איתור נזילות בטבריה | מומחה לאיתור נזילה בטבריה | אשף האינסטלציה',
        description: 'שירות מקצועי לאיתור נזילות בטבריה ✓ מומחים באיתור נזילות בקירות בטבריה ✓ איתור נזילה מתחת לריצוף בטבריה ✓ מצלמה תרמית ✓ הגעה תוך 30 דקות ✓ מחירים הוגנים',
        keywords: 'איתור נזילות בטבריה, איתור נזילה בטבריה, מאתר נזילות בטבריה, חברת איתור נזילות בטבריה, איתור נזילות מים בטבריה, איתור נזילות בקירות בטבריה, איתור נזילה מתחת לריצוף בטבריה, מצלמה תרמית טבריה',
        ogTitle: 'איתור נזילות בטבריה | מומחה מקצועי לאיתור נזילה בטבריה',
        ogDescription: 'שירות מקצועי לאיתור נזילות בטבריה. צוות מומחים עם ציוד מתקדם לאיתור נזילות בקירות, מתחת לריצוף ובצנרת בטבריה. הגעה מהירה 24/7.',
        ogImage: '/images/tiberias-leak-detection.jpg'
    };
    // Schema.org Data
    const schemaData = {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'אשף האינסטלציה - איתור נזילות בטבריה',
        description: 'שירות מקצועי לאיתור נזילות בטבריה והסביבה. מומחים באיתור נזילות בקירות ומתחת לריצוף באמצעות מצלמה תרמית.',
        url: 'https://ashaf-insta.co.il/leak-detection/service-areas/tiberias',
        telephone: '052-4516082',
        priceRange: '₪₪₪',
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'טבריה',
            addressLocality: 'טבריה',
            addressRegion: 'צפון',
            postalCode: '14100',
            addressCountry: 'IL'
        },
        geo: {
            '@type': 'GeoCoordinates',
            latitude: 32.7940,
            longitude: 35.5320
        },
        areaServed: {
            '@type': 'City',
            name: 'טבריה',
            sameAs: 'https://he.wikipedia.org/wiki/טבריה'
        },
        openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday'
            ],
            opens: '00:00',
            closes: '23:59'
        },
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'שירותי איתור נזילות בטבריה',
            itemListElement: [
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'איתור נזילות בקירות בטבריה',
                        description: 'שירות מקצועי לאיתור נזילות בקירות בטבריה באמצעות מצלמה תרמית FLIR'
                    }
                },
                {
                    '@type': 'Offer',
                    itemOffered: {
                        '@type': 'Service',
                        name: 'איתור נזילות מתחת לריצוף בטבריה',
                        description: 'איתור נזילות מדויק מתחת לריצוף בטבריה ללא הרס'
                    }
                }
            ]
        },
        review: {
            '@type': 'Review',
            reviewRating: {
                '@type': 'Rating',
                ratingValue: '5',
                bestRating: '5'
            },
            author: {
                '@type': 'Person',
                name: 'יוסי כהן'
            },
            reviewBody: 'שירות מעולה ומקצועי. איתרו את הנזילה בקיר בדירה שלי בטבריה במהירות וללא הרס.'
        },
        aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '89',
            bestRating: '5',
            worstRating: '1'
        }
    };
    // Hero Section Data
    const heroData = {
        title: 'איתור נזילות בטבריה',
        subtitle: 'מומחה מקצועי לאיתור נזילה בטבריה',
        description: 'שירות מקצועי לאיתור נזילות בטבריה והסביבה. צוות מומחים עם ציוד מתקדם לאיתור נזילות בקירות, מתחת לריצוף ובצנרת. הגעה מהירה תוך 30 דקות לכל מקום בטבריה.',
        mainImage: {
            src: '/images/tiberias-leak-detection.jpg',
            alt: 'איתור נזילות בטבריה - שירות מקצועי עם מצלמה תרמית'
        },
        breadcrumbs: [
            {
                label: 'דף הבית',
                href: '/'
            },
            {
                label: 'איתור נזילות',
                href: '/leak-detection'
            },
            {
                label: 'אזורי שירות',
                href: '/leak-detection/service-areas'
            },
            {
                label: 'טבריה',
                href: '/leak-detection/service-areas/tiberias'
            }
        ]
    };
    // Expert Section Data
    const expertData = {
        title: 'המומחים לאיתור נזילות בטבריה',
        subtitle: 'שירות מקצועי עם מצלמה תרמית',
        description: 'צוות המומחים שלנו בטבריה מצויד במיטב הטכנולוגיה לאיתור נזילות. אנו משתמשים במצלמה תרמית FLIR מתקדמת ומכשור מקצועי לאיתור מדויק של כל סוגי הנזילות בטבריה.',
        image: {
            src: '/images/tiberias-expert.jpg',
            alt: 'מומחה לאיתור נזילות בטבריה עם מצלמה תרמית'
        },
        stats: [
            {
                value: '98%',
                label: 'הצלחה באיתור נזילות בטבריה',
                icon: '🎯'
            },
            {
                value: '30',
                label: 'דקות הגעה לכל מקום בטבריה',
                icon: '⚡'
            },
            {
                value: '24/7',
                label: 'זמינות בטבריה',
                icon: '🕒'
            }
        ],
        features: [
            {
                title: 'מצלמה תרמית מתקדמת',
                description: 'איתור נזילות מדויק בטבריה ללא הרס'
            },
            {
                title: 'צוות מקצועי מטבריה',
                description: 'מומחים עם ניסיון רב באזור טבריה'
            }
        ]
    };
    // Navigation Data
    const navigationData = [
        {
            id: 'about',
            label: 'אודות השירות',
            href: '#about'
        },
        {
            id: 'advantages',
            label: 'יתרונות השירות',
            href: '#advantages'
        },
        {
            id: 'areas',
            label: 'אזורי שירות',
            href: '#areas'
        },
        {
            id: 'success-stories',
            label: 'סיפורי הצלחה',
            href: '#success-stories'
        },
        {
            id: 'professional-info',
            label: 'מידע מקצועי',
            href: '#professional-info'
        },
        {
            id: 'emergency',
            label: 'מדריך חירום',
            href: '#emergency'
        },
        {
            id: 'faq',
            label: 'שאלות ותשובות',
            href: '#faq'
        },
        {
            id: 'seasonal',
            label: 'המלצות עונתיות',
            href: '#seasonal'
        },
        {
            id: 'did-you-know',
            label: 'הידעת?',
            href: '#did-you-know'
        },
        {
            id: 'tech',
            label: 'מדריך טכנולוגי',
            href: '#tech'
        },
        {
            id: 'green',
            label: 'פתרונות ירוקים',
            href: '#green'
        },
        {
            id: 'contact',
            label: 'צור קשר',
            href: '#contact'
        }
    ];
    // Custom Content for Tiberias
    const customContent = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "about",
                className: "mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: fadeInUp,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                        [
                            "e4ad62804a14f7aa",
                            [
                                sectionHeaderClasses.split(' ').join('.'),
                                sectionHeaderClasses.split(' ').join('.')
                            ]
                        ]
                    ]) + " " + "prose max-w-none",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                [
                                    "e4ad62804a14f7aa",
                                    [
                                        sectionHeaderClasses.split(' ').join('.'),
                                        sectionHeaderClasses.split(' ').join('.')
                                    ]
                                ]
                            ]) + " " + (sectionHeaderClasses || ""),
                            children: "איתור נזילות מקצועי בטבריה"
                        }, void 0, false, {
                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                            lineNumber: 215,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                [
                                    "e4ad62804a14f7aa",
                                    [
                                        sectionHeaderClasses.split(' ').join('.'),
                                        sectionHeaderClasses.split(' ').join('.')
                                    ]
                                ]
                            ]) + " " + "text-lg mb-4",
                            children: "אנו מתמחים באיתור נזילות בטבריה והסביבה, כולל טבריה עילית, שיכון ד׳, קריית משה ועוד. הצוות המקצועי שלנו מצויד במיטב הטכנולוגיה והציוד המתקדם ביותר לאיתור נזילות מים בטבריה."
                        }, void 0, false, {
                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                            lineNumber: 216,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                [
                                    "e4ad62804a14f7aa",
                                    [
                                        sectionHeaderClasses.split(' ').join('.'),
                                        sectionHeaderClasses.split(' ').join('.')
                                    ]
                                ]
                            ]) + " " + "text-lg mb-4",
                            children: "השירותים שלנו בטבריה כוללים:"
                        }, void 0, false, {
                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                            lineNumber: 220,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                [
                                    "e4ad62804a14f7aa",
                                    [
                                        sectionHeaderClasses.split(' ').join('.'),
                                        sectionHeaderClasses.split(' ').join('.')
                                    ]
                                ]
                            ]) + " " + "list-disc list-inside mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                        [
                                            "e4ad62804a14f7aa",
                                            [
                                                sectionHeaderClasses.split(' ').join('.'),
                                                sectionHeaderClasses.split(' ').join('.')
                                            ]
                                        ]
                                    ]),
                                    children: "איתור נזילות בקירות ובתקרות בטבריה"
                                }, void 0, false, {
                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                    lineNumber: 224,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                        [
                                            "e4ad62804a14f7aa",
                                            [
                                                sectionHeaderClasses.split(' ').join('.'),
                                                sectionHeaderClasses.split(' ').join('.')
                                            ]
                                        ]
                                    ]),
                                    children: "איתור נזילות מתחת לריצוף בטבריה"
                                }, void 0, false, {
                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                    lineNumber: 225,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                        [
                                            "e4ad62804a14f7aa",
                                            [
                                                sectionHeaderClasses.split(' ').join('.'),
                                                sectionHeaderClasses.split(' ').join('.')
                                            ]
                                        ]
                                    ]),
                                    children: "איתור נזילות בצנרת הביוב בטבריה"
                                }, void 0, false, {
                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                    lineNumber: 226,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                        [
                                            "e4ad62804a14f7aa",
                                            [
                                                sectionHeaderClasses.split(' ').join('.'),
                                                sectionHeaderClasses.split(' ').join('.')
                                            ]
                                        ]
                                    ]),
                                    children: "איתור נזילות בגגות ומרפסות בטבריה"
                                }, void 0, false, {
                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                        [
                                            "e4ad62804a14f7aa",
                                            [
                                                sectionHeaderClasses.split(' ').join('.'),
                                                sectionHeaderClasses.split(' ').join('.')
                                            ]
                                        ]
                                    ]),
                                    children: "בדיקת נזילות בבריכות שחייה בטבריה"
                                }, void 0, false, {
                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                    lineNumber: 228,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                            lineNumber: 223,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                    lineNumber: 214,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "advantages",
                className: "bg-blue-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: staggerChildren,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                        variants: fadeInUp,
                        className: sectionHeaderClasses,
                        children: "למה לבחור בנו לאיתור נזילות בטבריה?"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 242,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: fadeInUp,
                        className: "grid md:grid-cols-2 gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-xl font-bold mb-4",
                                        children: "מומחיות מקומית בטבריה"
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 247,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 251,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 250,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "היכרות מעמיקה עם מערכות המים בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 253,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 249,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 257,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 256,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "ניסיון רב בטיפול במבנים ותיקים בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 259,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 255,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 263,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "זמינות גבוהה לכל שכונות טבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 265,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 261,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 248,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 246,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-xl font-bold mb-4",
                                        children: "שירות מקצועי בטבריה"
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 270,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 274,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 273,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "ציוד מתקדם לאיתור מזילות בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 276,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 272,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 280,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "צוות מקצועי ומנוסה בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 282,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 278,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 286,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 285,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "אחריות מלאה על העבודה בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 288,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 284,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 271,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 269,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 245,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "areas",
                className: "mb-16",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: fadeInUp,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                            [
                                "e4ad62804a14f7aa",
                                [
                                    sectionHeaderClasses.split(' ').join('.'),
                                    sectionHeaderClasses.split(' ').join('.')
                                ]
                            ]
                        ]) + " " + "text-3xl font-bold mb-6",
                        children: "אזורי שירות לאיתור נזילות בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 304,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-3 gap-6",
                        children: [
                            {
                                area: "טבריה עילית",
                                services: [
                                    "איתור נזילות בדירות בטבריה עילית",
                                    "טיפול בנזילות גג",
                                    "בדיקת צנרת"
                                ]
                            },
                            {
                                area: "מרכז העיר טבריה",
                                services: [
                                    "איתור נזילות במבנים ישנים",
                                    "טיפול במערכות ביוב",
                                    "איתור נזילות בקירות"
                                ]
                            },
                            {
                                area: "שיכון ד' טבריה",
                                services: [
                                    "בדיקת נזילות מקיפה",
                                    "איתור נזילות מתחת לריצוף",
                                    "טיפול בצנרת ראשית"
                                ]
                            }
                        ].map((area, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                variants: {
                                    initial: {
                                        opacity: 0,
                                        y: 50
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    }
                                },
                                transition: {
                                    delay: index * 0.1
                                },
                                className: "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-xl font-bold mb-4",
                                        children: area.area
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 329,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-2",
                                        children: area.services.map((service, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-2 text-gray-700",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-5 h-5 text-blue-500",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 334,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 333,
                                                        columnNumber: 21
                                                    }, this),
                                                    service
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 332,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 330,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 320,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 305,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 296,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "success-stories",
                className: "bg-gray-50 rounded-2xl p-8 mb-16",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: fadeInUp,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                            [
                                "e4ad62804a14f7aa",
                                [
                                    sectionHeaderClasses.split(' ').join('.'),
                                    sectionHeaderClasses.split(' ').join('.')
                                ]
                            ]
                        ]) + " " + "text-3xl font-bold mb-6",
                        children: "סיפורי הצלחה מאיתור נזילות בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 354,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-2 gap-8",
                        children: [
                            {
                                title: "איתור נזילה ממלון בטבריה",
                                description: "איתרנו נזילה מורכבת במלון בטבריה באמצעות מצלמה תרמית, ללא צורך בהרס.",
                                result: "חיסכון של אלפי שקלים בחשבון המים"
                            },
                            {
                                title: "טיפול בנזילה תטבריה עילית",
                                description: "איתור מדויק של נזילה תת קרקעית בשכונת טבריה עילית.",
                                result: "מניעת נזק נרחב לתשתיות"
                            }
                        ].map((story, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                variants: {
                                    initial: {
                                        opacity: 0,
                                        scale: 0.8
                                    },
                                    animate: {
                                        opacity: 1,
                                        scale: 1
                                    }
                                },
                                transition: {
                                    delay: index * 0.1
                                },
                                className: "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-xl font-bold mb-2",
                                        children: story.title
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 377,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-gray-600 mb-4",
                                        children: story.description
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 378,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "flex items-center gap-2 text-green-600",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "w-5 h-5",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                        [
                                                            "e4ad62804a14f7aa",
                                                            [
                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                sectionHeaderClasses.split(' ').join('.')
                                                            ]
                                                        ]
                                                    ])
                                                }, void 0, false, {
                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                    lineNumber: 381,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 380,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "font-bold",
                                                children: story.result
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 383,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 379,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 368,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 355,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 346,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "professional-info",
                className: "mb-16",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: fadeInUp,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                            [
                                "e4ad62804a14f7aa",
                                [
                                    sectionHeaderClasses.split(' ').join('.'),
                                    sectionHeaderClasses.split(' ').join('.')
                                ]
                            ]
                        ]) + " " + "text-3xl font-bold mb-6",
                        children: "מידע מקצועי - איתור נזילות בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 399,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-2 gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]) + " " + "prose",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]),
                                        children: "אתגרים יאיתור נזילות בטבריה"
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 402,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]),
                                        children: "טבריה, כעיר עתיקה עם תשתיות מגוונות, מציבה אתגרים ייחודיים באיתור נזילות. הצוות שלנו מכיר היטב את המאפיינים המיוחדים של טבריה ומצויד בידע ובכלים המתאימים."
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 403,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]),
                                                children: "התמודדות עם תשתיות ישנות בטבריה"
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 408,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]),
                                                children: "טיפול במערכות מים מורכבות בטבריה"
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 409,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]),
                                                children: "התאמה לתנאי האקלים המיוחדים של טבריה"
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 410,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 407,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 401,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]) + " " + "bg-blue-50 rounded-xl p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-xl font-bold mb-4",
                                        children: "טיפים למניעת נזילות בטבריה"
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 414,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-start gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 mt-1 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 418,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 417,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "בדיקה תקופתית של מערכת המים בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 420,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 416,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-start gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 mt-1 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 424,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 423,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "תחזוקה שוטפת של צנרת ואביזרים בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 426,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 422,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-start gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-6 h-6 text-blue-500 mt-1 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 430,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 429,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "מעקב אחר חשבונות המים בטבריה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 432,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 428,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 415,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 413,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 400,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 391,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "emergency",
                className: "bg-red-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: slideFromLeft,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                        variants: fadeInUp,
                        className: sectionHeaderClasses,
                        children: "מדריך חירום לתושבי טבריה - איתור וטיפול בנזילות"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 448,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-2 gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]) + " " + "bg-white rounded-xl p-6 shadow-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-xl font-bold mb-4",
                                        children: "צ'ק ליסט לזיהוי נזילות בטבריה"
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 453,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-3",
                                        children: [
                                            "בדיקת חשבון מים חריג",
                                            "רטיבות או עובש בקירות",
                                            "רעשי מים בצנרת",
                                            "ירידת לחץ מים",
                                            "ריח לא נעים מהביוב"
                                        ].map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-5 h-5 text-red-500",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 464,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 463,
                                                        columnNumber: 19
                                                    }, this),
                                                    item
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 462,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 454,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 452,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]) + " " + "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "bg-white rounded-xl p-6 shadow-lg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-xl font-bold mb-4",
                                                children: "פעולות ראשונות במקרה חירום"
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 473,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "list-decimal list-inside space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "סגירת ברז המים הראשי"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 475,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "צילום המצב לתיעוד"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 476,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "ניתוק חשמל באזור הרטוב"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 477,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: "התקשרות לשירות חירום"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 478,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 474,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 472,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "bg-white rounded-xl p-6 shadow-lg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-xl font-bold mb-4",
                                                children: "מספרי חירום חשובים"
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 482,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ]) + " " + "font-bold",
                                                                children: "מוקד עירוני טבריה:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 485,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ]),
                                                                children: "106"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 486,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 484,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ]) + " " + "font-bold",
                                                                children: "תאגיד המים:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 489,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ]),
                                                                children: "1-800-200-119"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 490,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 488,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 483,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 481,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 471,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 451,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 440,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "faq",
                className: "mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: staggerChildren,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                        variants: fadeInUp,
                        className: sectionHeaderClasses,
                        children: "שאלות ותשובות נפוצות - איתור נזילות בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 507,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: fadeInUp,
                        className: "space-y-4",
                        children: [
                            {
                                question: "האם הטופוגרפיה של טבריה משפיעה על נזילות?",
                                answer: "כן, המבנה ההררי של טבריה יוצר לחצי מים שונים באזורים שונים בעיר, מה שיכול להשפיע על הופעת נזילות."
                            },
                            {
                                question: "איך מזהים נזילה בצנרת תת-קרקעית בטבריה?",
                                answer: "אנו משתמשים במצלמה תרמית מתקדמת ומכשור אקוסטי לאיתור מדויק של נזילות תת-קרקעיות."
                            },
                            {
                                question: "כמה זמן לוקח לאתר נזילה בטבריה?",
                                answer: "ברוב המקרים, איתור הנזילה לוקח בין שעה לשעתיים, תלוי במורכבות המקרה ומיקום הנזילה."
                            },
                            {
                                question: "האם יש תקנות מיוחדות לגבי תיקון נזילות בטבריה?",
                                answer: "כן, בטבריה יש תקנות עירוניות מיוחדות לטיפול בנזילות, במיוחד באזורים העתיקים של העיר."
                            }
                        ].map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                variants: {
                                    initial: {
                                        opacity: 0,
                                        x: -50
                                    },
                                    animate: {
                                        opacity: 1,
                                        x: 0
                                    }
                                },
                                transition: {
                                    delay: index * 0.1
                                },
                                className: "bg-white rounded-xl p-6 shadow-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-xl font-bold mb-2",
                                        children: item.question
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 538,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-gray-600",
                                        children: item.answer
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 539,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 529,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 510,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 499,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "seasonal",
                className: "bg-green-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: fadeInUp,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                        variants: fadeIn,
                        className: sectionHeaderClasses,
                        children: "המלצות עונתיות לאיתור נזילות בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 554,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-4 gap-6",
                        children: [
                            {
                                season: "חורף",
                                icon: "❄️",
                                checks: [
                                    "בדיקת איטום גגות",
                                    "בידוד צנרת חיצונית",
                                    "ניקוי מרזבים",
                                    "בדיקת מערכת החימום"
                                ]
                            },
                            {
                                season: "אביב",
                                icon: "🌸",
                                checks: [
                                    "בדיקת נזקי חורף",
                                    "ניקוי מסנני מים",
                                    "בדיקת ברזים חיצוניים",
                                    "תחזוקת מערכת השקיה"
                                ]
                            },
                            {
                                season: "קיץ",
                                icon: "☀️",
                                checks: [
                                    "בדיקת מערכת מיזוג",
                                    "איתור נזילות בבריכה",
                                    "בדיקת לחץ מים",
                                    "תחזוקת מקלחות חוץ"
                                ]
                            },
                            {
                                season: "סתיו",
                                icon: "🍂",
                                checks: [
                                    "הכנה לחורף",
                                    "בדיקת מרזבים",
                                    "איטום חלונות",
                                    "בדיקת צנרת חיצונית"
                                ]
                            }
                        ].map((season, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                variants: {
                                    initial: {
                                        opacity: 0,
                                        y: 50
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    }
                                },
                                transition: {
                                    delay: index * 0.1
                                },
                                className: "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-center mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-4xl",
                                                children: season.icon
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 610,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-xl font-bold mt-2",
                                                children: season.season
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 611,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 609,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-2",
                                        children: season.checks.map((check, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-center gap-2 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "w-4 h-4 text-green-500 flex-shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M5 13l4 4L19 7",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ])
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 617,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 616,
                                                        columnNumber: 21
                                                    }, this),
                                                    check
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 615,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 613,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 600,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 557,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 546,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "did-you-know",
                className: "mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: slideFromRight,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                        variants: fadeIn,
                        className: sectionHeaderClasses,
                        children: "הידעת? עובדות מעניינות על מערכת המים בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 637,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-3 gap-6",
                        children: [
                            {
                                title: "היסטוריה",
                                icon: "📚",
                                facts: [
                                    "מערכת המים העתיקה בטבריה נבנתה לפני אלפי שנים",
                                    "חלק מהצנרת העתיקה עדיין קיימת בעיר העתיקה",
                                    "טבריה הייתה מהערים הראשונות בארץ עם מערכת מים מודרנית"
                                ]
                            },
                            {
                                title: "טכנולוגיה",
                                icon: "🔧",
                                facts: [
                                    "טבריה משתמשת במערכת ניטור מים חכמה",
                                    "מערכת התראות אוטומטית לנזילות",
                                    "שימוש בטכנולוגיית IoT לניטור צריכת מים"
                                ]
                            },
                            {
                                title: "סטטיסטיקה",
                                icon: "📊",
                                facts: [
                                    "כ-20% מהנזילות בטבריה קשורות לתשתיות ישנות",
                                    "חיסכון של 30% בצריכת המים בזכות איתור מוקדם",
                                    "זמן ממוצע לאיתור נזילה: 45 דקות"
                                ]
                            }
                        ].map((category, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                variants: {
                                    initial: {
                                        opacity: 0,
                                        scale: 0.8
                                    },
                                    animate: {
                                        opacity: 1,
                                        scale: 1
                                    }
                                },
                                transition: {
                                    delay: index * 0.1
                                },
                                className: "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "flex items-center gap-3 mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-2xl",
                                                children: category.icon
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 680,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-xl font-bold",
                                                children: category.title
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 681,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 679,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-3",
                                        children: category.facts.map((fact, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-start gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "text-blue-500 font-bold",
                                                        children: "•"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 686,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: fact
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 687,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 685,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 683,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 670,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 640,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 629,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "tech",
                className: "bg-gray-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: fadeInUp,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                        variants: fadeIn,
                        className: sectionHeaderClasses,
                        children: "הטכנולוגיות המתקדמות שלנו לאיתור נזילות בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 705,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-2 gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-2xl font-bold mb-4",
                                        children: "מצלמה תרמית FLIR"
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 710,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "bg-white rounded-xl p-6 shadow-lg mb-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                [
                                                    "e4ad62804a14f7aa",
                                                    [
                                                        sectionHeaderClasses.split(' ').join('.'),
                                                        sectionHeaderClasses.split(' ').join('.')
                                                    ]
                                                ]
                                            ]) + " " + "space-y-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                        [
                                                            "e4ad62804a14f7aa",
                                                            [
                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                sectionHeaderClasses.split(' ').join('.')
                                                            ]
                                                        ]
                                                    ]) + " " + "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            viewBox: "0 0 24 24",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]) + " " + "w-5 h-5 text-blue-500",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                strokeWidth: 2,
                                                                d: "M5 13l4 4L19 7",
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ])
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 715,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 714,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]),
                                                            children: "איתור נזילות ללא הרס"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 717,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                    lineNumber: 713,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                        [
                                                            "e4ad62804a14f7aa",
                                                            [
                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                sectionHeaderClasses.split(' ').join('.')
                                                            ]
                                                        ]
                                                    ]) + " " + "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            viewBox: "0 0 24 24",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]) + " " + "w-5 h-5 text-blue-500",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                strokeWidth: 2,
                                                                d: "M5 13l4 4L19 7",
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ])
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 721,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 720,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]),
                                                            children: "זיהוי מדויק של מיקום הנזילה"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 723,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                    lineNumber: 719,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                        [
                                                            "e4ad62804a14f7aa",
                                                            [
                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                sectionHeaderClasses.split(' ').join('.')
                                                            ]
                                                        ]
                                                    ]) + " " + "flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            viewBox: "0 0 24 24",
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]) + " " + "w-5 h-5 text-blue-500",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                strokeWidth: 2,
                                                                d: "M5 13l4 4L19 7",
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ])
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 727,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 726,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]),
                                                            children: "תיעוד דיגיטלי של הממצאים"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 729,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                    lineNumber: 725,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                            lineNumber: 712,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 711,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "bg-white rounded-xl p-6 shadow-lg",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-xl font-bold mb-3",
                                                children: "ציוד אקוסטי מתקדם"
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 734,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-gray-600 mb-4",
                                                children: "מערכת הקשבה מתקדמת לאיתור נזילות תת-קרקעיות ובצנרת פנימית"
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 735,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 733,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 709,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "e4ad62804a14f7aa",
                                        [
                                            sectionHeaderClasses.split(' ').join('.'),
                                            sectionHeaderClasses.split(' ').join('.')
                                        ]
                                    ]
                                ]),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "text-2xl font-bold mb-4",
                                        children: "השוואת שיטות איתור"
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 741,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "bg-white rounded-xl p-6 shadow-lg",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                [
                                                    "e4ad62804a14f7aa",
                                                    [
                                                        sectionHeaderClasses.split(' ').join('.'),
                                                        sectionHeaderClasses.split(' ').join('.')
                                                    ]
                                                ]
                                            ]) + " " + "w-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                        [
                                                            "e4ad62804a14f7aa",
                                                            [
                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                sectionHeaderClasses.split(' ').join('.')
                                                            ]
                                                        ]
                                                    ]),
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ]) + " " + "text-right pb-3",
                                                                children: "שיטה"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 746,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ]) + " " + "text-right pb-3",
                                                                children: "יתרונות"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 747,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                    [
                                                                        "e4ad62804a14f7aa",
                                                                        [
                                                                            sectionHeaderClasses.split(' ').join('.'),
                                                                            sectionHeaderClasses.split(' ').join('.')
                                                                        ]
                                                                    ]
                                                                ]) + " " + "text-right pb-3",
                                                                children: "שימוש מומלץ"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                lineNumber: 748,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 745,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                    lineNumber: 744,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                        [
                                                            "e4ad62804a14f7aa",
                                                            [
                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                sectionHeaderClasses.split(' ').join('.')
                                                            ]
                                                        ]
                                                    ]) + " " + "text-gray-600",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]) + " " + "border-t",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "מצלמה תרמית"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 753,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "ללא הרס, מדויק"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 754,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "קירות ותקרות"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 755,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 752,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]) + " " + "border-t",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "ציוד אקוסטי"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 758,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "איתור עמוק"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 759,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "צנרת תת-קרקעית"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 760,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 757,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                [
                                                                    "e4ad62804a14f7aa",
                                                                    [
                                                                        sectionHeaderClasses.split(' ').join('.'),
                                                                        sectionHeaderClasses.split(' ').join('.')
                                                                    ]
                                                                ]
                                                            ]) + " " + "border-t",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "גז מיוחד"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 763,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "איתור סדקים"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 764,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                                        [
                                                                            "e4ad62804a14f7aa",
                                                                            [
                                                                                sectionHeaderClasses.split(' ').join('.'),
                                                                                sectionHeaderClasses.split(' ').join('.')
                                                                            ]
                                                                        ]
                                                                    ]) + " " + "py-2",
                                                                    children: "צנרת ביוב"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                                    lineNumber: 765,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                            lineNumber: 762,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                    lineNumber: 751,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                            lineNumber: 743,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 742,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 740,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 708,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 697,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                id: "green",
                className: "bg-green-50 rounded-2xl p-8 mb-16 max-w-[--content-width] mx-auto",
                initial: "initial",
                whileInView: "animate",
                viewport: {
                    once: true,
                    amount: 0.3
                },
                variants: slideFromLeft,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].h2, {
                        variants: fadeIn,
                        className: sectionHeaderClasses,
                        children: "פתרונות ירוקים לחיסכון במים בטבריה"
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 783,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        variants: staggerChildren,
                        className: "grid md:grid-cols-3 gap-6",
                        children: [
                            {
                                title: "טיפים לחיסכון במים",
                                icon: "💧",
                                facts: [
                                    "התקנת חסכמים בברזים",
                                    "שימוש במכשירי חשמל חסכוניים",
                                    "איתור וטיפול מהיר בנזילות",
                                    "שימוש במים אפורים להשקיה"
                                ]
                            },
                            {
                                title: "התייעלות אנרגטית",
                                icon: "🌞",
                                facts: [
                                    "שימוש במערכות חכמות לניטור צריכת מים וחיסכון באנרגיה",
                                    "מערכות השקיה חכמות",
                                    "ברזים אוטומטיים",
                                    "מערכות סולאריות לחימום מים"
                                ]
                            },
                            {
                                title: "איכות הסביבה",
                                icon: "🌿",
                                facts: [
                                    "פתרונות ידידותיים לסביבה לטיפול בנזילות ותחזוקת מערכות מים",
                                    "שימוש בחומרים מתכלים",
                                    "מיחזור מים אפורים",
                                    "טיפול אקולוגי בפסולת"
                                ]
                            }
                        ].map((category, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                variants: {
                                    initial: {
                                        opacity: 0,
                                        y: 30
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    }
                                },
                                transition: {
                                    delay: index * 0.1
                                },
                                className: "bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "flex items-center gap-3 mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-2xl",
                                                children: category.icon
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 829,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "text-xl font-bold",
                                                children: category.title
                                            }, void 0, false, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 830,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 828,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                            [
                                                "e4ad62804a14f7aa",
                                                [
                                                    sectionHeaderClasses.split(' ').join('.'),
                                                    sectionHeaderClasses.split(' ').join('.')
                                                ]
                                            ]
                                        ]) + " " + "space-y-3",
                                        children: category.facts.map((fact, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                    [
                                                        "e4ad62804a14f7aa",
                                                        [
                                                            sectionHeaderClasses.split(' ').join('.'),
                                                            sectionHeaderClasses.split(' ').join('.')
                                                        ]
                                                    ]
                                                ]) + " " + "flex items-start gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]) + " " + "text-blue-500 font-bold",
                                                        children: "•"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 835,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].dynamic([
                                                            [
                                                                "e4ad62804a14f7aa",
                                                                [
                                                                    sectionHeaderClasses.split(' ').join('.'),
                                                                    sectionHeaderClasses.split(' ').join('.')
                                                                ]
                                                            ]
                                                        ]),
                                                        children: fact
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                        lineNumber: 836,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                                lineNumber: 834,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                        lineNumber: 832,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, index, true, {
                                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                                lineNumber: 819,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                        lineNumber: 786,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
                lineNumber: 775,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "e4ad62804a14f7aa",
                dynamic: [
                    sectionHeaderClasses.split(' ').join('.'),
                    sectionHeaderClasses.split(' ').join('.')
                ],
                children: `:root{--content-width:min(100%,75rem)}@media (width>=768px){h2.${sectionHeaderClasses.split(' ').join('.')}{font-size:2.5rem;line-height:1.2}}@media (width>=1024px){h2.${sectionHeaderClasses.split(' ').join('.')}{font-size:3rem;line-height:1.1}}`
            }, void 0, false, void 0, this)
        ]
    }, void 0, true);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$LeakDetectionLayout$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        seoData: seoData,
        schemaData: schemaData,
        heroData: heroData,
        expertData: expertData,
        navigationData: navigationData,
        children: customContent
    }, void 0, false, {
        fileName: "[project]/app/leak-detection/service-areas/tiberias/page.tsx",
        lineNumber: 866,
        columnNumber: 5
    }, this);
}
}}),
"[project]/app/leak-detection/service-areas/tiberias/page.tsx [app-rsc] (ecmascript, Next.js server component, client modules ssr)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=app_leak-detection_service-areas_tiberias_page_tsx_d3ba8f._.js.map