module.exports = {

"[project]/app/components/Header.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>Header)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function Header({ isScrolled = false }) {
    const [activeDropdown, setActiveDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [activeNestedDropdown, setActiveNestedDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [activeProblemsDropdown, setActiveProblemsDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showCentralArrow, setShowCentralArrow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [showAreasArrow, setShowAreasArrow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const handleScroll = (e, setShowArrow)=>{
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
        const isAtBottom = Math.ceil(scrollTop + clientHeight) >= scrollHeight;
        setShowArrow(!isAtBottom);
    };
    const serviceAreas = [
        {
            href: "/leak-detection/haifa",
            text: "איתור נזילות בחיפה"
        },
        {
            href: "/leak-detection/krayot",
            text: "איתור נזילות בקריות"
        },
        {
            href: "/leak-detection/nahariya",
            text: "איתור נזילות בנהריה"
        },
        {
            href: "/leak-detection/akko",
            text: "איתור נזילות בעכו"
        },
        {
            href: "/leak-detection/yokneam",
            text: "איתור נזילות ביוקנעם"
        },
        {
            href: "/leak-detection/tiberias",
            text: "איתור נזילות בטבריה"
        },
        {
            href: "/leak-detection/tivon",
            text: "איתור נזילות בטבעון"
        },
        {
            href: "/leak-detection/ramat-yishai",
            text: "איתור נזילות ברמת ישי"
        },
        {
            href: "/leak-detection/karmiel",
            text: "איתור נזילות בכרמיאל"
        },
        {
            href: "/leak-detection/nof-hagalil",
            text: "איתור נזילות בנוף הגליל"
        },
        {
            href: "/leak-detection/kfar-vradim",
            text: "איתור נזילות כפר ורדים"
        },
        {
            href: "/leak-detection/migdal-haemek",
            text: "איתור נזילות במגדל העמק"
        },
        {
            href: "/leak-detection/shlomi",
            text: "איתור נזילות בשלומי"
        },
        {
            href: "/leak-detection/maalot",
            text: "איתור נזילות במעלות"
        },
        {
            href: "/leak-detection/afula",
            text: "איתור נזילות בעפולה"
        }
    ];
    const leakDetectionItems = [
        {
            href: "/leak-detection/court-report",
            text: "דו\"ח בתי משפט"
        },
        {
            href: "/leak-detection/thermal-camera",
            text: "איתור נזילות במצלמה טרמית"
        },
        {
            href: "/leak-detection/sewer-inspection",
            text: "צילום קווי ביוב"
        },
        {
            href: "/leak-detection/gas-leak",
            text: "איתור נזילות בגז"
        },
        {
            href: "/leak-detection/non-destructive",
            text: "איתור נזילות ללא הרס"
        },
        {
            href: "/leak-detection/moisture",
            text: "איתור רטיבות"
        },
        {
            href: "/leak-detection/Leakage-price",
            text: "מחירון איתור נזילות"
        },
        {
            href: "/leak-detection/thermographic",
            text: "סקירה טרמוגרפית"
        },
        {
            href: "/leak-detection/ underfloor-drying",
            text: "ייוש תת רצפי"
        },
        {
            href: "/leak-detection/water-pipe",
            text: "איתור נזילות מים בצנרת"
        },
        {
            href: "/leak-detection/ yard-leak",
            text: "איתור נזילות בחצר"
        },
        {
            href: "/leak-detection/pipe-route",
            text: "איתור תוואי צנרות"
        },
        {
            href: "/leak-detection/sealing-leak",
            text: "איתור נזילות איטום"
        },
        {
            href: "/leak-detection/rain-leak",
            text: "איתור חדירת מי גשמים"
        },
        {
            href: "/leak-detection/pre-purchase",
            text: "בדיקת צנרת לפני קנייה"
        },
        {
            href: "/leak-detection/fiber-optic",
            text: "איתור נזילות סיב אופטי"
        },
        {
            href: "/leak-detection/wall-leak",
            text: "מומחה איתור רטיבות בקיר"
        },
        {
            href: "/leak-detection/Liquidity-certified",
            text: "מאתר נזילות מוסמך"
        },
        {
            href: "/leak-detection/Hidden-leak",
            text: "איתור נזילה סמויה"
        },
        {
            href: "/leak-detection/floor-leak",
            text: "איתור נזילות מתחת לריצוף"
        },
        {
            href: "/service-areas",
            text: "איזורי שירות",
            hasNestedMenu: true,
            nestedKey: 'serviceAreas'
        }
    ];
    const centralAreaCities = [
        {
            href: "/leak-detection/netanya",
            text: "איתור נזילות בנתניה"
        },
        {
            href: "/leak-detection/hadera",
            text: "איתור נזילות בחדרה"
        },
        {
            href: "/leak-detection/caesarea",
            text: "איתור נזילות בקיסריה"
        },
        {
            href: "/leak-detection/or-akiva",
            text: "איתור נזילות באור עקיבה"
        },
        {
            href: "/leak-detection/binyamina",
            text: "איתור נזילות בבנימינה"
        },
        {
            href: "/leak-detection/herzliya",
            text: "איתור נזילות בהרצליה"
        },
        {
            href: "/leak-detection/tel-aviv",
            text: "איתור נזילות בתל אביב"
        },
        {
            href: "/leak-detection/bat-yam",
            text: "איתור נזילות בבת ים"
        },
        {
            href: "/leak-detection/holon",
            text: "איתור נזילות בחולון"
        },
        {
            href: "/leak-detection/ramat-gan",
            text: "איתור נזילות ברמת גן"
        },
        {
            href: "/leak-detection/givatayim",
            text: "איתור נזילות בגבעתיים"
        },
        {
            href: "/leak-detection/bnei-brak",
            text: "איתור נזילות בבני ברק"
        },
        {
            href: "/leak-detection/hod-hasharon",
            text: "איתור נזילות בהוד השרון"
        },
        {
            href: "/leak-detection/kfar-saba",
            text: "איתור נזילות בכפר סבא"
        },
        {
            href: "/leak-detection/raanana",
            text: "איתור נזילות ברעננה"
        }
    ];
    const blockageServices = [
        {
            href: "/services/blockages/bath",
            text: "פתיחת סתימה באמבטיה"
        },
        {
            href: "/services/blockages/toilet",
            text: "פתיחת סתימה בשירותים"
        },
        {
            href: "/services/blockages/sink",
            text: "פתיחת סתימה בכיור"
        },
        {
            href: "/services/blockages/sewage",
            text: "פתיחת סתימה בביוב"
        },
        {
            href: "/services/blockages/blockage-Roots",
            text: "פתיחת סתימת שורשים"
        },
        {
            href: "/services/blockages/shower",
            text: "פתיחת סתימה במקלחת"
        },
        {
            href: "/services/blockages/bathtub",
            text: "פתיחת סתימה באמבטיה"
        }
    ];
    const plumbingProblems = [
        {
            href: "/services/plumbing-problems/low-water-pressure",
            text: "לחץ מים נמוך"
        },
        {
            href: "/services/plumbing-problems/dripping-faucet",
            text: "ברז מטפטף"
        },
        {
            href: "/services/plumbing-problems/toilet-smell",
            text: "ריח רע בשירותים"
        },
        {
            href: "/services/plumbing-problems/sink-smell",
            text: "ריח רע בכיור"
        },
        {
            href: "/services/plumbing-problems/high-water-bill",
            text: "חשבון מים גבוהה"
        },
        {
            href: "/services/plumbing-problems/shower-sewage-smell",
            text: "ריח של ביוב במקלחת"
        },
        {
            href: "/services/plumbing-problems/boiler-not-heating",
            text: "דוד לא מחמם"
        },
        {
            href: "/services/plumbing-problems/faucet-leak",
            text: "נזילה בברז"
        },
        {
            href: "/services/plumbing-problems/siphon-leak",
            text: "נזילה בסיפון"
        },
        {
            href: "/services/plumbing-problems/pipe-burst",
            text: "פיצוץ צינור"
        }
    ];
    const plumbingServices = [
        {
            href: "/services/water-pipes",
            text: "תיקון/חידוש צנרת מים"
        },
        {
            href: "/services/sewage-pipes",
            text: "תיקון/חידוש צנרת ביוב"
        },
        {
            href: "/services/water-heaters",
            text: "תיקון/התקנת דודים"
        },
        {
            href: "/services/water-pressure",
            text: "הגברת לחץ מים"
        },
        {
            href: "/services/interputz",
            text: "התקנת אינטרפוץ"
        },
        {
            href: "/services/bathroom-renovation",
            text: "חידוש אמבטיה"
        },
        {
            href: "/services/faucets",
            text: "החלפת ברזים"
        },
        {
            href: "/services/faucets",
            text: "החלפת צנרת SP"
        },
        {
            href: "/services/toilet",
            text: "התקנת אסלה"
        },
        {
            href: "/services/Water-filter",
            text: "התקנת סנן מים"
        },
        {
            href: "/services/water-manifold",
            text: "חנוכיית מים"
        },
        {
            href: "/services/Plumbing-consultant",
            text: "יועץ אינסטלציה"
        },
        {
            href: "/services/concealed-tank",
            text: "תיקון ניאגרה סמויה"
        },
        {
            href: "/services/roof-sealing",
            text: "איטום גגות/מרפסות"
        },
        {
            text: "בעיות אינסטלציה",
            isDropdownToggle: true
        },
        {
            href: "/services/blockages",
            text: "פתיחת סתימות",
            hasNestedMenu: true,
            nestedKey: 'blockages'
        }
    ];
    const plumberAreas = [
        {
            href: "/plumber/haifa",
            text: "אינסטלטור בחיפה"
        },
        {
            href: "/plumber/krayot",
            text: "אינסטלטור בקריות"
        },
        {
            href: "/plumber/nahariya",
            text: "אינסטלטור בנהריה"
        },
        {
            href: "/plumber/akko",
            text: "אינסטלטור בעכו"
        },
        {
            href: "/plumber/yokneam",
            text: "אינסטלטור ביוקנעם"
        },
        {
            href: "/plumber/nesher",
            text: "אינסטלטור בנשר"
        },
        {
            href: "/plumber/tivon",
            text: "אינסטלטור בטבעון"
        },
        {
            href: "/plumber/ramat-yishai",
            text: "אינסטלטור ברמת ישי"
        },
        {
            href: "/plumber/karmiel",
            text: "אינסטלטור בכרמיאל"
        },
        {
            href: "/plumber/tirat-carmel",
            text: "אינסטלטור בטירת הכרמל"
        },
        {
            href: "/plumber/maalot",
            text: "אינסטלטור במעלות"
        },
        {
            href: "/plumber/shlomi",
            text: "אינסטלטור בשלומי"
        },
        {
            href: "/plumber/nof-hagalil",
            text: "אינסטלטור בנוף הגליל"
        },
        {
            href: "/plumber/atlit",
            text: "אינסטלטור בעתלית"
        }
    ];
    const aboutUsItems = [
        {
            href: "/about/recommended",
            text: "אינסטלטור מומלץ"
        },
        {
            href: "/about/emergency",
            text: "אינסטלטור חירום"
        },
        {
            href: "/about/24hours",
            text: "אינסטלטור 24 שעות"
        },
        {
            href: "/about/expert",
            text: "אינסטלטור מומחה"
        },
        {
            href: "/about/professionals",
            text: "אינסטלטור המקצוענים"
        },
        {
            href: "/about/certified",
            text: "אינסטלטור מוסמך"
        },
        {
            href: "/about/trusted",
            text: "אינסטלטור יצאת צדיק"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "container mx-auto px-4 py-4 relative",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        className: "text-2xl font-bold relative group",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                        whileHover: {
                                                            scale: 1.1
                                                        },
                                                        className: "text-blue-600 transition-colors",
                                                        children: "א"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 174,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                        whileHover: {
                                                            scale: 1.1
                                                        },
                                                        className: "text-gray-800 transition-colors",
                                                        children: "שף"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 178,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                        animate: {
                                                            opacity: [
                                                                0.5,
                                                                1,
                                                                0.5
                                                            ]
                                                        },
                                                        transition: {
                                                            duration: 2,
                                                            repeat: Infinity
                                                        },
                                                        className: "text-blue-600 mx-1",
                                                        children: "|"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                        whileHover: {
                                                            scale: 1.1
                                                        },
                                                        className: "text-gray-600 text-xl transition-colors",
                                                        children: "האינסטלציה"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 187,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 173,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left",
                                                initial: {
                                                    scaleX: 0
                                                },
                                                whileHover: {
                                                    scaleX: 1
                                                },
                                                transition: {
                                                    duration: 0.3
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 192,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Header.tsx",
                                        lineNumber: 172,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "hidden md:flex items-center gap-6 text-gray-600 font-medium",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                onMouseEnter: ()=>setActiveDropdown('leakDetection'),
                                                onMouseLeave: ()=>setActiveDropdown(null),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/leak-detection",
                                                                className: "hover:text-blue-600 transition-colors flex items-center gap-1",
                                                                children: [
                                                                    "איתור נזילות",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                        animate: activeDropdown === 'leakDetection' ? {
                                                                            rotate: 180
                                                                        } : {
                                                                            rotate: 0
                                                                        },
                                                                        transition: {
                                                                            duration: 0.3
                                                                        },
                                                                        className: "inline-block",
                                                                        children: "▼"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 208,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 206,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left",
                                                                initial: {
                                                                    scaleX: 0
                                                                },
                                                                whileHover: {
                                                                    scaleX: 1
                                                                },
                                                                transition: {
                                                                    duration: 0.3
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 216,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 205,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                        children: activeDropdown === 'leakDetection' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                            initial: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            animate: {
                                                                opacity: 1,
                                                                y: 0
                                                            },
                                                            exit: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            transition: {
                                                                duration: 0.2
                                                            },
                                                            className: "absolute top-full right-0 mt-2 py-2 bg-white rounded-xl shadow-xl border border-gray-100 w-64 z-50",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "max-h-[440px] overflow-y-auto custom-scrollbar",
                                                                        children: leakDetectionItems.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                initial: {
                                                                                    opacity: 0
                                                                                },
                                                                                animate: {
                                                                                    opacity: 1
                                                                                },
                                                                                transition: {
                                                                                    delay: index * 0.05
                                                                                },
                                                                                onMouseEnter: ()=>item.hasNestedMenu && setActiveNestedDropdown(item.nestedKey),
                                                                                onMouseLeave: ()=>setActiveNestedDropdown(null),
                                                                                className: "relative",
                                                                                children: [
                                                                                    item.hasNestedMenu ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                        href: item.href,
                                                                                        className: "w-full block px-5 py-3 text-gray-600 transition-all duration-300 relative overflow-hidden group",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute inset-0 bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-all duration-300",
                                                                                                initial: false,
                                                                                                animate: {
                                                                                                    backgroundPosition: [
                                                                                                        "0% 50%",
                                                                                                        "100% 50%"
                                                                                                    ]
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 3,
                                                                                                    repeat: Infinity
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 250,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "relative flex items-center justify-between gap-3",
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                        className: "flex items-center gap-3",
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                                className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                                lineNumber: 258,
                                                                                                                columnNumber: 41
                                                                                                            }, this),
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                                className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                                children: item.text
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                                lineNumber: 261,
                                                                                                                columnNumber: 41
                                                                                                            }, this)
                                                                                                        ]
                                                                                                    }, void 0, true, {
                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                        lineNumber: 257,
                                                                                                        columnNumber: 39
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                                                        animate: activeNestedDropdown === item.nestedKey ? {
                                                                                                            rotate: -90
                                                                                                        } : {
                                                                                                            rotate: 0
                                                                                                        },
                                                                                                        transition: {
                                                                                                            duration: 0.3
                                                                                                        },
                                                                                                        className: "text-gray-400 group-hover:text-blue-600",
                                                                                                        children: "◂"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                        lineNumber: 265,
                                                                                                        columnNumber: 39
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 256,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent",
                                                                                                initial: {
                                                                                                    scaleX: 0,
                                                                                                    opacity: 0
                                                                                                },
                                                                                                whileHover: {
                                                                                                    scaleX: 1,
                                                                                                    opacity: 1
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 0.3
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 273,
                                                                                                columnNumber: 37
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 246,
                                                                                        columnNumber: 35
                                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                        href: item.href,
                                                                                        className: "block px-5 py-3 text-gray-600 transition-all duration-300 relative overflow-hidden group",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute inset-0 bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-all duration-300",
                                                                                                initial: false,
                                                                                                animate: {
                                                                                                    backgroundPosition: [
                                                                                                        "0% 50%",
                                                                                                        "100% 50%"
                                                                                                    ]
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 3,
                                                                                                    repeat: Infinity
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 285,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "relative flex items-center justify-between gap-3",
                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                    className: "flex items-center gap-3",
                                                                                                    children: [
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                            className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                                            lineNumber: 293,
                                                                                                            columnNumber: 41
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                            className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                            children: item.text
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                                            lineNumber: 296,
                                                                                                            columnNumber: 41
                                                                                                        }, this)
                                                                                                    ]
                                                                                                }, void 0, true, {
                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                    lineNumber: 292,
                                                                                                    columnNumber: 39
                                                                                                }, this)
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 291,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent",
                                                                                                initial: {
                                                                                                    scaleX: 0,
                                                                                                    opacity: 0
                                                                                                },
                                                                                                whileHover: {
                                                                                                    scaleX: 1,
                                                                                                    opacity: 1
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 0.3
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 301,
                                                                                                columnNumber: 37
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 281,
                                                                                        columnNumber: 35
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                                                        children: item.hasNestedMenu && activeNestedDropdown === item.nestedKey && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                            initial: {
                                                                                                opacity: 0,
                                                                                                height: 0,
                                                                                                y: -20
                                                                                            },
                                                                                            animate: {
                                                                                                opacity: 1,
                                                                                                height: "auto",
                                                                                                y: 0
                                                                                            },
                                                                                            exit: {
                                                                                                opacity: 0,
                                                                                                height: 0,
                                                                                                y: -20
                                                                                            },
                                                                                            transition: {
                                                                                                duration: 0.3,
                                                                                                ease: "easeOut"
                                                                                            },
                                                                                            className: "absolute top-full right-0 mt-1 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 w-full z-50 overflow-hidden",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "p-2",
                                                                                                children: serviceAreas.map((area, areaIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                        initial: {
                                                                                                            opacity: 0
                                                                                                        },
                                                                                                        animate: {
                                                                                                            opacity: 1
                                                                                                        },
                                                                                                        transition: {
                                                                                                            delay: areaIndex * 0.03
                                                                                                        },
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                                            href: area.href,
                                                                                                            className: "block px-4 py-2.5 text-gray-600 rounded-lg transition-all duration-300 relative overflow-hidden hover:bg-blue-50 group",
                                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                                className: "relative flex items-center gap-3",
                                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                                    className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                                    children: area.text
                                                                                                                }, void 0, false, {
                                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                                    lineNumber: 332,
                                                                                                                    columnNumber: 49
                                                                                                                }, this)
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                                lineNumber: 331,
                                                                                                                columnNumber: 47
                                                                                                            }, this)
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                                            lineNumber: 327,
                                                                                                            columnNumber: 45
                                                                                                        }, this)
                                                                                                    }, areaIndex, false, {
                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                        lineNumber: 321,
                                                                                                        columnNumber: 43
                                                                                                    }, this))
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 319,
                                                                                                columnNumber: 39
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 312,
                                                                                            columnNumber: 37
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 310,
                                                                                        columnNumber: 33
                                                                                    }, this)
                                                                                ]
                                                                            }, index, true, {
                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                lineNumber: 236,
                                                                                columnNumber: 31
                                                                            }, this))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 234,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none flex items-end justify-center pb-2",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                            animate: {
                                                                                y: [
                                                                                    0,
                                                                                    4,
                                                                                    0
                                                                                ]
                                                                            },
                                                                            transition: {
                                                                                duration: 1.5,
                                                                                repeat: Infinity
                                                                            },
                                                                            className: "text-blue-600 opacity-80",
                                                                            children: "▼"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                            lineNumber: 347,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 346,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 233,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/Header.tsx",
                                                            lineNumber: 226,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 224,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 200,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                onMouseEnter: ()=>setActiveDropdown('centralArea'),
                                                onMouseLeave: ()=>setActiveDropdown(null),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "hover:text-blue-600 transition-colors flex items-center gap-1",
                                                                onClick: ()=>setActiveDropdown(activeDropdown === 'centralArea' ? null : 'centralArea'),
                                                                children: [
                                                                    "איתור נזילות במרכז",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                        animate: activeDropdown === 'centralArea' ? {
                                                                            rotate: 180
                                                                        } : {
                                                                            rotate: 0
                                                                        },
                                                                        transition: {
                                                                            duration: 0.3
                                                                        },
                                                                        className: "inline-block",
                                                                        children: "▼"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 372,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 367,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left",
                                                                initial: {
                                                                    scaleX: 0
                                                                },
                                                                whileHover: {
                                                                    scaleX: 1
                                                                },
                                                                transition: {
                                                                    duration: 0.3
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 380,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 366,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                        children: activeDropdown === 'centralArea' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                            initial: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            animate: {
                                                                opacity: 1,
                                                                y: 0
                                                            },
                                                            exit: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            transition: {
                                                                duration: 0.2
                                                            },
                                                            className: "absolute top-full right-0 mt-2 py-2 bg-white rounded-xl shadow-xl border border-gray-100 w-64 z-50",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "max-h-[440px] overflow-y-auto custom-scrollbar",
                                                                        onScroll: (e)=>handleScroll(e, setShowCentralArrow),
                                                                        children: centralAreaCities.map((city, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                initial: {
                                                                                    opacity: 0
                                                                                },
                                                                                animate: {
                                                                                    opacity: 1
                                                                                },
                                                                                transition: {
                                                                                    delay: index * 0.05
                                                                                },
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                    href: city.href,
                                                                                    className: "block px-5 py-3 text-gray-600 transition-all duration-300 relative overflow-hidden group",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                            className: "absolute inset-0 bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-all duration-300",
                                                                                            initial: false,
                                                                                            animate: {
                                                                                                backgroundPosition: [
                                                                                                    "0% 50%",
                                                                                                    "100% 50%"
                                                                                                ]
                                                                                            },
                                                                                            transition: {
                                                                                                duration: 3,
                                                                                                repeat: Infinity
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 413,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "relative flex items-center gap-3",
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                    className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                    lineNumber: 420,
                                                                                                    columnNumber: 37
                                                                                                }, this),
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                    children: city.text
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                    lineNumber: 423,
                                                                                                    columnNumber: 37
                                                                                                }, this)
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 419,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                            className: "absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent",
                                                                                            initial: {
                                                                                                scaleX: 0,
                                                                                                opacity: 0
                                                                                            },
                                                                                            whileHover: {
                                                                                                scaleX: 1,
                                                                                                opacity: 1
                                                                                            },
                                                                                            transition: {
                                                                                                duration: 0.3
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 427,
                                                                                            columnNumber: 35
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                    lineNumber: 409,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, index, false, {
                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                lineNumber: 403,
                                                                                columnNumber: 31
                                                                            }, this))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 398,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    showCentralArrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none flex items-end justify-center pb-2",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                            animate: {
                                                                                y: [
                                                                                    0,
                                                                                    4,
                                                                                    0
                                                                                ]
                                                                            },
                                                                            transition: {
                                                                                duration: 1.5,
                                                                                repeat: Infinity
                                                                            },
                                                                            className: "text-blue-600 opacity-80",
                                                                            children: "▼"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                            lineNumber: 439,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 438,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 397,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/Header.tsx",
                                                            lineNumber: 390,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 388,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 361,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                onMouseEnter: ()=>setActiveDropdown('services'),
                                                onMouseLeave: ()=>setActiveDropdown(null),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/services",
                                                                className: "hover:text-blue-600 transition-colors flex items-center gap-1",
                                                                children: [
                                                                    "שירותים",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                        animate: activeDropdown === 'services' ? {
                                                                            rotate: 180
                                                                        } : {
                                                                            rotate: 0
                                                                        },
                                                                        transition: {
                                                                            duration: 0.3
                                                                        },
                                                                        className: "inline-block",
                                                                        children: "▼"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 465,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 460,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left",
                                                                initial: {
                                                                    scaleX: 0
                                                                },
                                                                whileHover: {
                                                                    scaleX: 1
                                                                },
                                                                transition: {
                                                                    duration: 0.3
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 473,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 459,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                        children: activeDropdown === 'services' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                            initial: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            animate: {
                                                                opacity: 1,
                                                                y: 0
                                                            },
                                                            exit: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            transition: {
                                                                duration: 0.2
                                                            },
                                                            className: "absolute top-full right-0 mt-2 py-2 bg-white rounded-xl shadow-xl border border-gray-100 w-64 z-50",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "max-h-[440px] overflow-y-auto custom-scrollbar",
                                                                        children: plumbingServices.map((service, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                initial: {
                                                                                    opacity: 0
                                                                                },
                                                                                animate: {
                                                                                    opacity: 1
                                                                                },
                                                                                transition: {
                                                                                    delay: index * 0.05
                                                                                },
                                                                                onMouseEnter: ()=>service.hasNestedMenu && setActiveNestedDropdown(service.nestedKey),
                                                                                onMouseLeave: ()=>setActiveNestedDropdown(null),
                                                                                className: "relative",
                                                                                children: [
                                                                                    service.isDropdownToggle ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                        onClick: ()=>setActiveProblemsDropdown(!activeProblemsDropdown),
                                                                                        className: "w-full block px-5 py-3 text-gray-600 transition-all duration-300 relative overflow-hidden group",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute inset-0 bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-all duration-300",
                                                                                                initial: false,
                                                                                                animate: {
                                                                                                    backgroundPosition: [
                                                                                                        "0% 50%",
                                                                                                        "100% 50%"
                                                                                                    ]
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 3,
                                                                                                    repeat: Infinity
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 507,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "relative flex items-center justify-between gap-3",
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                        className: "flex items-center gap-3",
                                                                                                        children: [
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                                className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                                lineNumber: 515,
                                                                                                                columnNumber: 41
                                                                                                            }, this),
                                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                                className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                                children: service.text
                                                                                                            }, void 0, false, {
                                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                                lineNumber: 518,
                                                                                                                columnNumber: 41
                                                                                                            }, this)
                                                                                                        ]
                                                                                                    }, void 0, true, {
                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                        lineNumber: 514,
                                                                                                        columnNumber: 39
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                                                        animate: activeProblemsDropdown ? {
                                                                                                            rotate: 180
                                                                                                        } : {
                                                                                                            rotate: 0
                                                                                                        },
                                                                                                        transition: {
                                                                                                            duration: 0.3
                                                                                                        },
                                                                                                        className: "text-gray-400 group-hover:text-blue-600",
                                                                                                        children: "▼"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                        lineNumber: 522,
                                                                                                        columnNumber: 39
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 513,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent",
                                                                                                initial: {
                                                                                                    scaleX: 0,
                                                                                                    opacity: 0
                                                                                                },
                                                                                                whileHover: {
                                                                                                    scaleX: 1,
                                                                                                    opacity: 1
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 0.3
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 530,
                                                                                                columnNumber: 37
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 503,
                                                                                        columnNumber: 35
                                                                                    }, this) : service.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                        href: service.href,
                                                                                        className: "block px-5 py-3 text-gray-600 transition-all duration-300 relative overflow-hidden group",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute inset-0 bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-all duration-300",
                                                                                                initial: false,
                                                                                                animate: {
                                                                                                    backgroundPosition: [
                                                                                                        "0% 50%",
                                                                                                        "100% 50%"
                                                                                                    ]
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 3,
                                                                                                    repeat: Infinity
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 542,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "relative flex items-center justify-between gap-3",
                                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                    className: "flex items-center gap-3",
                                                                                                    children: [
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                            className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                                            lineNumber: 550,
                                                                                                            columnNumber: 41
                                                                                                        }, this),
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                            className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                            children: service.text
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                                            lineNumber: 553,
                                                                                                            columnNumber: 41
                                                                                                        }, this)
                                                                                                    ]
                                                                                                }, void 0, true, {
                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                    lineNumber: 549,
                                                                                                    columnNumber: 39
                                                                                                }, this)
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 548,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent",
                                                                                                initial: {
                                                                                                    scaleX: 0,
                                                                                                    opacity: 0
                                                                                                },
                                                                                                whileHover: {
                                                                                                    scaleX: 1,
                                                                                                    opacity: 1
                                                                                                },
                                                                                                transition: {
                                                                                                    duration: 0.3
                                                                                                }
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 558,
                                                                                                columnNumber: 37
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 538,
                                                                                        columnNumber: 35
                                                                                    }, this) : null,
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                                                        children: activeProblemsDropdown && service.isDropdownToggle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                            initial: {
                                                                                                opacity: 0,
                                                                                                height: 0,
                                                                                                y: -20
                                                                                            },
                                                                                            animate: {
                                                                                                opacity: 1,
                                                                                                height: "auto",
                                                                                                y: 0
                                                                                            },
                                                                                            exit: {
                                                                                                opacity: 0,
                                                                                                height: 0,
                                                                                                y: -20
                                                                                            },
                                                                                            transition: {
                                                                                                duration: 0.3,
                                                                                                ease: "easeOut"
                                                                                            },
                                                                                            className: "absolute top-full right-0 mt-1 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 w-full z-50 overflow-hidden",
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "p-2",
                                                                                                children: plumbingProblems.map((problem, problemIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                        initial: {
                                                                                                            opacity: 0
                                                                                                        },
                                                                                                        animate: {
                                                                                                            opacity: 1
                                                                                                        },
                                                                                                        transition: {
                                                                                                            delay: problemIndex * 0.03
                                                                                                        },
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                                            href: problem.href,
                                                                                                            className: "block px-4 py-2.5 text-gray-600 rounded-lg transition-all duration-300 relative overflow-hidden hover:bg-blue-50 group",
                                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                                className: "relative flex items-center gap-3",
                                                                                                                children: [
                                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                                        className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                                    }, void 0, false, {
                                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                                        lineNumber: 589,
                                                                                                                        columnNumber: 49
                                                                                                                    }, this),
                                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                                        className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                                        children: problem.text
                                                                                                                    }, void 0, false, {
                                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                                        lineNumber: 592,
                                                                                                                        columnNumber: 49
                                                                                                                    }, this)
                                                                                                                ]
                                                                                                            }, void 0, true, {
                                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                                lineNumber: 588,
                                                                                                                columnNumber: 47
                                                                                                            }, this)
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                                            lineNumber: 584,
                                                                                                            columnNumber: 45
                                                                                                        }, this)
                                                                                                    }, problemIndex, false, {
                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                        lineNumber: 578,
                                                                                                        columnNumber: 43
                                                                                                    }, this))
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 576,
                                                                                                columnNumber: 39
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 569,
                                                                                            columnNumber: 37
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 567,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    service.hasNestedMenu && activeNestedDropdown === service.nestedKey && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                        initial: {
                                                                                            opacity: 0,
                                                                                            height: 0,
                                                                                            y: -20
                                                                                        },
                                                                                        animate: {
                                                                                            opacity: 1,
                                                                                            height: "auto",
                                                                                            y: 0
                                                                                        },
                                                                                        exit: {
                                                                                            opacity: 0,
                                                                                            height: 0,
                                                                                            y: -20
                                                                                        },
                                                                                        transition: {
                                                                                            duration: 0.3,
                                                                                            ease: "easeOut"
                                                                                        },
                                                                                        className: "absolute top-full right-0 mt-1 bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-gray-100 w-full z-50 overflow-hidden",
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "p-2",
                                                                                            children: blockageServices.map((blockage, blockageIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                    initial: {
                                                                                                        opacity: 0
                                                                                                    },
                                                                                                    animate: {
                                                                                                        opacity: 1
                                                                                                    },
                                                                                                    transition: {
                                                                                                        delay: blockageIndex * 0.03
                                                                                                    },
                                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                                        href: blockage.href,
                                                                                                        className: "block px-4 py-2.5 text-gray-600 rounded-lg transition-all duration-300 relative overflow-hidden hover:bg-blue-50 group",
                                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                            className: "relative flex items-center gap-3",
                                                                                                            children: [
                                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                                    className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                                }, void 0, false, {
                                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                                    lineNumber: 625,
                                                                                                                    columnNumber: 47
                                                                                                                }, this),
                                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                                    className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                                    children: blockage.text
                                                                                                                }, void 0, false, {
                                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                                    lineNumber: 628,
                                                                                                                    columnNumber: 47
                                                                                                                }, this)
                                                                                                            ]
                                                                                                        }, void 0, true, {
                                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                                            lineNumber: 624,
                                                                                                            columnNumber: 45
                                                                                                        }, this)
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                                        lineNumber: 620,
                                                                                                        columnNumber: 43
                                                                                                    }, this)
                                                                                                }, blockageIndex, false, {
                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                    lineNumber: 614,
                                                                                                    columnNumber: 41
                                                                                                }, this))
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 612,
                                                                                            columnNumber: 37
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 605,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                ]
                                                                            }, index, true, {
                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                lineNumber: 493,
                                                                                columnNumber: 31
                                                                            }, this))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 491,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none flex items-end justify-center pb-2",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                            animate: {
                                                                                y: [
                                                                                    0,
                                                                                    4,
                                                                                    0
                                                                                ]
                                                                            },
                                                                            transition: {
                                                                                duration: 1.5,
                                                                                repeat: Infinity
                                                                            },
                                                                            className: "text-blue-600 opacity-80",
                                                                            children: "▼"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                            lineNumber: 642,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 641,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 490,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/Header.tsx",
                                                            lineNumber: 483,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 481,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 454,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                onMouseEnter: ()=>setActiveDropdown('plumberAreas'),
                                                onMouseLeave: ()=>setActiveDropdown(null),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                className: "hover:text-blue-600 transition-colors flex items-center gap-1",
                                                                onClick: ()=>setActiveDropdown(activeDropdown === 'plumberAreas' ? null : 'plumberAreas'),
                                                                children: [
                                                                    "איזורי שירות",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                        animate: activeDropdown === 'plumberAreas' ? {
                                                                            rotate: 180
                                                                        } : {
                                                                            rotate: 0
                                                                        },
                                                                        transition: {
                                                                            duration: 0.3
                                                                        },
                                                                        className: "inline-block",
                                                                        children: "▼"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 667,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 662,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left",
                                                                initial: {
                                                                    scaleX: 0
                                                                },
                                                                whileHover: {
                                                                    scaleX: 1
                                                                },
                                                                transition: {
                                                                    duration: 0.3
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 675,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 661,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                        children: activeDropdown === 'plumberAreas' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                            initial: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            animate: {
                                                                opacity: 1,
                                                                y: 0
                                                            },
                                                            exit: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            transition: {
                                                                duration: 0.2
                                                            },
                                                            className: "absolute top-full right-0 mt-2 py-2 bg-white rounded-xl shadow-xl border border-gray-100 w-64 z-50",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "max-h-[440px] overflow-y-auto custom-scrollbar",
                                                                        onScroll: (e)=>handleScroll(e, setShowAreasArrow),
                                                                        children: plumberAreas.map((area, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                initial: {
                                                                                    opacity: 0
                                                                                },
                                                                                animate: {
                                                                                    opacity: 1
                                                                                },
                                                                                transition: {
                                                                                    delay: index * 0.05
                                                                                },
                                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                    href: area.href,
                                                                                    className: "block px-5 py-3 text-gray-600 transition-all duration-300 relative overflow-hidden group",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                            className: "absolute inset-0 bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-all duration-300",
                                                                                            initial: false,
                                                                                            animate: {
                                                                                                backgroundPosition: [
                                                                                                    "0% 50%",
                                                                                                    "100% 50%"
                                                                                                ]
                                                                                            },
                                                                                            transition: {
                                                                                                duration: 3,
                                                                                                repeat: Infinity
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 708,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "relative flex items-center gap-3",
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                    className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                    lineNumber: 715,
                                                                                                    columnNumber: 37
                                                                                                }, this),
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                    children: area.text
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                                    lineNumber: 718,
                                                                                                    columnNumber: 37
                                                                                                }, this)
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 714,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                            className: "absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent",
                                                                                            initial: {
                                                                                                scaleX: 0,
                                                                                                opacity: 0
                                                                                            },
                                                                                            whileHover: {
                                                                                                scaleX: 1,
                                                                                                opacity: 1
                                                                                            },
                                                                                            transition: {
                                                                                                duration: 0.3
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                                            lineNumber: 722,
                                                                                            columnNumber: 35
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                                    lineNumber: 704,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            }, index, false, {
                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                lineNumber: 698,
                                                                                columnNumber: 31
                                                                            }, this))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 693,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    showAreasArrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none flex items-end justify-center pb-2",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                            animate: {
                                                                                y: [
                                                                                    0,
                                                                                    4,
                                                                                    0
                                                                                ]
                                                                            },
                                                                            transition: {
                                                                                duration: 1.5,
                                                                                repeat: Infinity
                                                                            },
                                                                            className: "text-blue-600 opacity-80",
                                                                            children: "▼"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                            lineNumber: 734,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 733,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 692,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/Header.tsx",
                                                            lineNumber: 685,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 683,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 656,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative",
                                                onMouseEnter: ()=>setActiveDropdown('about'),
                                                onMouseLeave: ()=>setActiveDropdown(null),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/about",
                                                                className: "hover:text-blue-600 transition-colors flex items-center gap-1",
                                                                children: [
                                                                    "קצת עלינו",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                                        animate: activeDropdown === 'about' ? {
                                                                            rotate: 180
                                                                        } : {
                                                                            rotate: 0
                                                                        },
                                                                        transition: {
                                                                            duration: 0.3
                                                                        },
                                                                        className: "inline-block",
                                                                        children: "▼"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                        lineNumber: 757,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 755,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 origin-left",
                                                                initial: {
                                                                    scaleX: 0
                                                                },
                                                                whileHover: {
                                                                    scaleX: 1
                                                                },
                                                                transition: {
                                                                    duration: 0.3
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 765,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 754,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                        children: activeDropdown === 'about' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                            initial: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            animate: {
                                                                opacity: 1,
                                                                y: 0
                                                            },
                                                            exit: {
                                                                opacity: 0,
                                                                y: -10
                                                            },
                                                            transition: {
                                                                duration: 0.2
                                                            },
                                                            className: "absolute top-full right-0 mt-2 py-2 bg-white rounded-xl shadow-xl border border-gray-100 w-64 z-50",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "max-h-[440px] overflow-y-auto custom-scrollbar",
                                                                    children: aboutUsItems.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                            initial: {
                                                                                opacity: 0
                                                                            },
                                                                            animate: {
                                                                                opacity: 1
                                                                            },
                                                                            transition: {
                                                                                delay: index * 0.05
                                                                            },
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                                href: item.href,
                                                                                className: "block px-5 py-3 text-gray-600 transition-all duration-300 relative overflow-hidden group",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                        className: "absolute inset-0 bg-gradient-to-r from-blue-50/50 via-blue-100/50 to-blue-50/50 opacity-0 group-hover:opacity-100 transition-all duration-300",
                                                                                        initial: false,
                                                                                        animate: {
                                                                                            backgroundPosition: [
                                                                                                "0% 50%",
                                                                                                "100% 50%"
                                                                                            ]
                                                                                        },
                                                                                        transition: {
                                                                                            duration: 3,
                                                                                            repeat: Infinity
                                                                                        }
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 795,
                                                                                        columnNumber: 35
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "relative flex items-center gap-3",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                                className: "w-1.5 h-1.5 rounded-full bg-blue-500 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 802,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                className: "relative z-10 font-medium group-hover:text-blue-700 transition-colors duration-300",
                                                                                                children: item.text
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                                lineNumber: 805,
                                                                                                columnNumber: 37
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 801,
                                                                                        columnNumber: 35
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                                                        className: "absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-200 to-transparent",
                                                                                        initial: {
                                                                                            scaleX: 0,
                                                                                            opacity: 0
                                                                                        },
                                                                                        whileHover: {
                                                                                            scaleX: 1,
                                                                                            opacity: 1
                                                                                        },
                                                                                        transition: {
                                                                                            duration: 0.3
                                                                                        }
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/app/components/Header.tsx",
                                                                                        lineNumber: 809,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/components/Header.tsx",
                                                                                lineNumber: 791,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, index, false, {
                                                                            fileName: "[project]/app/components/Header.tsx",
                                                                            lineNumber: 785,
                                                                            columnNumber: 31
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/components/Header.tsx",
                                                                    lineNumber: 783,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/Header.tsx",
                                                                lineNumber: 782,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/components/Header.tsx",
                                                            lineNumber: 775,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/Header.tsx",
                                                        lineNumber: 773,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 749,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/blog",
                                                className: "hover:text-blue-600 transition-colors",
                                                children: "מאמרים"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 825,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/gallery",
                                                className: "hover:text-blue-600 transition-colors",
                                                children: "אלבום הזהב"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 826,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/pricing",
                                                className: "hover:text-blue-600 transition-colors",
                                                children: "כמה עולה?"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 827,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/contact",
                                                className: "hover:text-blue-600 transition-colors",
                                                children: "צור קשר"
                                            }, void 0, false, {
                                                fileName: "[project]/app/components/Header.tsx",
                                                lineNumber: 828,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/Header.tsx",
                                        lineNumber: 199,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Header.tsx",
                                lineNumber: 171,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/deals",
                                        className: "relative group hidden md:block",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                            whileHover: {
                                                scale: 1.05
                                            },
                                            className: "bg-gradient-to-r from-blue-100 to-blue-50 px-3 py-1 rounded-full text-blue-700 border border-blue-200 hover:border-blue-300 transition-all whitespace-nowrap inline-flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                    animate: {
                                                        rotate: [
                                                            0,
                                                            15,
                                                            -15,
                                                            0
                                                        ]
                                                    },
                                                    transition: {
                                                        duration: 1.5,
                                                        repeat: Infinity
                                                    },
                                                    children: "✨"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Header.tsx",
                                                    lineNumber: 840,
                                                    columnNumber: 19
                                                }, this),
                                                "מבצעים והטבות"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/Header.tsx",
                                            lineNumber: 836,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Header.tsx",
                                        lineNumber: 832,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: "hidden md:block",
                                        initial: {
                                            opacity: 0,
                                            x: 20
                                        },
                                        animate: {
                                            opacity: 1,
                                            x: 0
                                        },
                                        transition: {
                                            duration: 0.5
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col items-end",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                    className: "text-sm text-gray-500",
                                                    animate: {
                                                        opacity: [
                                                            0.7,
                                                            1,
                                                            0.7
                                                        ]
                                                    },
                                                    transition: {
                                                        duration: 2,
                                                        repeat: Infinity
                                                    },
                                                    children: "זמין 24/7 לקריאות חום"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Header.tsx",
                                                    lineNumber: 856,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                                    className: "text-lg font-bold text-blue-600",
                                                    whileHover: {
                                                        scale: 1.05
                                                    },
                                                    children: "052-4516082"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/Header.tsx",
                                                    lineNumber: 863,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/Header.tsx",
                                            lineNumber: 855,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/Header.tsx",
                                        lineNumber: 849,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/Header.tsx",
                                lineNumber: 831,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Header.tsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].a, {
                        href: "tel:052-4516082",
                        whileHover: {
                            scale: 1.05
                        },
                        whileTap: {
                            scale: 0.95
                        },
                        className: "bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-lg font-bold hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl absolute -left-32 top-1/2 -translate-y-1/2 group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                className: "hidden md:inline",
                                initial: {
                                    opacity: 0,
                                    x: 20
                                },
                                animate: {
                                    opacity: 1,
                                    x: 0
                                },
                                transition: {
                                    duration: 0.5
                                },
                                children: "חייג עכשיו"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Header.tsx",
                                lineNumber: 879,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                className: "md:hidden",
                                animate: {
                                    rotate: [
                                        0,
                                        15,
                                        -15,
                                        0
                                    ],
                                    scale: [
                                        1,
                                        1.1,
                                        1
                                    ]
                                },
                                transition: {
                                    duration: 1.5,
                                    repeat: Infinity
                                },
                                children: "📞"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Header.tsx",
                                lineNumber: 887,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].span, {
                                className: "absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Header.tsx",
                                lineNumber: 897,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "md:hidden relative z-10",
                                children: "052-4516082"
                            }, void 0, false, {
                                fileName: "[project]/app/components/Header.tsx",
                                lineNumber: 900,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/Header.tsx",
                        lineNumber: 873,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/Header.tsx",
                lineNumber: 169,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/components/Header.tsx",
            lineNumber: 168,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/Header.tsx",
        lineNumber: 167,
        columnNumber: 5
    }, this);
}
}}),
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
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/components/Header.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$scroll$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/value/use-scroll.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
'use client';
;
;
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
            "ליווי מקצועי לאורך כל ��דרך"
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
        description: "פת��חת סתימה בסיסית שהגישה אליה נוחה. המחיר אינו כולל פתיחת סתימה בקו הביוב הראשי",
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
        description: "שיפוץ מקיף ����ולל החלפת ��נרת",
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
        description: "התקנת ברז נש��ף חדש. המחיר אינו כולל את עלות הברז",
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
        price: "90 ��� - 110 ₪ למטר רבוע",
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
        description: "המחיר מת��יחס להדבקת פנלים תואמים לריצוף ואינו כולל את עלות הפנלים",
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
        estimatedTime: "1-2 שעו��",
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
        description: "המחיר מתייחס להתקנת נקודת מים בגישה קלה, לא כולל חציב�� וחיבור לשפכים",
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$Header$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                isScrolled: isScrolled
            }, void 0, false, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 1844,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].section, {
                ref: heroRef,
                style: {
                    opacity: heroOpacity,
                    scale: heroScale
                },
                className: "relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-b from-blue-500/20 to-white/0"
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 1853,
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
                                        lineNumber: 1857,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 1855,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 1852,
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
                                    lineNumber: 1884,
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
                                    lineNumber: 1892,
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
                                    lineNumber: 1900,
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
                                    lineNumber: 1908,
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
                                                    lineNumber: 1927,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-bold mb-2",
                                                    children: benefit.title
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1928,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-gray-600 text-sm",
                                                    children: benefit.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1929,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, index, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 1920,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1918,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 1878,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 1877,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 1847,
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
                                    lineNumber: 1946,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                    children: "התקנות וחידושים"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1954,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-gray-600",
                                    children: "מחירון המקצוענים לשירותי אינסטלציה מציג את טווח המחירים המומלץ לעבודות הנפוצות בתחום. המחירון מתעדכן באמצעות סטטיסטיקה על אלפי עבודות אמיתיות שנאספו על ידי בקרת השירות שלנו."
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1957,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 1940,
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
                                            lineNumber: 1976,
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
                                                lineNumber: 1980,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 1979,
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
                                                    lineNumber: 1991,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-2xl font-bold mb-2",
                                                    children: plan.name
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1992,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-gray-600 mb-6",
                                                    children: plan.description
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1993,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                                    children: plan.price
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1994,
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
                                                                            lineNumber: 2017,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2011,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2007,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-gray-700",
                                                                    children: feature
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2025,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, idx, true, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 1999,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 1997,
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
                                                    lineNumber: 2029,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 1990,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, index, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 1964,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 1962,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/pricing/page.tsx",
                    lineNumber: 1939,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 1938,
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
                                    lineNumber: 2056,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                    children: "תיקונים והחלפות"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2064,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-gray-600",
                                    children: "מחירון המקצוענים לשירותי אינסטלציה מציג את טווח המחירים המומלץ לעבודות הנפוצות בתחום. המחירון מתעדכן באמצעות סטטיסטיקה על אלפי עבודות אמיתיות שנאספו על ידי בקרת השירות שלנו."
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2067,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2050,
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
                                                lineNumber: 2076,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute left-4 top-1/2 -translate-y-1/2 text-gray-400",
                                                children: "🔍"
                                            }, void 0, false, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2083,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2075,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2074,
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
                                                            lineNumber: 2105,
                                                            columnNumber: 21
                                                        }, this),
                                                        category.label
                                                    ]
                                                }, category.id, true, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2094,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2092,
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
                                                            lineNumber: 2127,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `font-medium ${selectedSubCategory === null ? "text-white" : "text-gray-700 group-hover:text-blue-600"}`,
                                                            children: "הכל"
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2130,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, "all", true, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2116,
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
                                                                lineNumber: 2169,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `font-medium ${selectedSubCategory === subCategory.id ? "text-white" : "text-gray-700 group-hover:text-blue-600"}`,
                                                                children: subCategory.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2172,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `ml-auto text-xs ${selectedSubCategory === subCategory.id ? "text-white/70" : "text-gray-400 group-hover:text-blue-400"}`,
                                                                children: subCategory.items.length
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2179,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, subCategory.id, true, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2158,
                                                        columnNumber: 21
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2115,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2090,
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
                                            lineNumber: 2193,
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
                                                            lineNumber: 2202,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-sm font-medium bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-indigo-600 transition-all duration-300",
                                                            children: range.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2205,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, key, true, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2196,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2194,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2192,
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
                                                                lineNumber: 2219,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: "px-6 py-4 text-right text-sm font-bold text-blue-900/70",
                                                                children: "תיאור"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2220,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: "px-6 py-4 text-right text-sm font-bold text-blue-900/70",
                                                                children: "מחיר"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2221,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                className: "px-6 py-4 text-right text-sm font-bold text-blue-900/70",
                                                                children: "זמן משוער"
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2222,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2218,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2217,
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
                                                                                lineNumber: 2237,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium text-gray-900",
                                                                                children: item.name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                                lineNumber: 2241,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2235,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2234,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-gray-600 group-hover:text-gray-900 transition-colors",
                                                                        children: item.description
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2245,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2244,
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
                                                                                    lineNumber: 2252,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                                lineNumber: 2251,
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
                                                                                        lineNumber: 2257,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    priceRanges[item.priceRange].label
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                                lineNumber: 2256,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2250,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2249,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                    className: "px-6 py-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-gray-600 group-hover:text-gray-900 transition-colors",
                                                                        children: item.estimatedTime
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2263,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/pricing/page.tsx",
                                                                    lineNumber: 2262,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, item.id, true, {
                                                            fileName: "[project]/app/pricing/page.tsx",
                                                            lineNumber: 2227,
                                                            columnNumber: 23
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2225,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2216,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2215,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2214,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2073,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/pricing/page.tsx",
                    lineNumber: 2049,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 2048,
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
                            lineNumber: 2280,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2279,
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
                                        lineNumber: 2290,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600",
                                        children: "כל השירותים שלנו"
                                    }, void 0, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2298,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xl text-gray-600",
                                        children: "מגוון שירותי אינסטלציה נוספים במחירים אטרקטיביים"
                                    }, void 0, false, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2301,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 2284,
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
                                                lineNumber: 2320,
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
                                                                lineNumber: 2323,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                        className: "text-xl font-bold mb-1",
                                                                        children: service.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2331,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-blue-600 font-medium",
                                                                        children: service.price
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/app/pricing/page.tsx",
                                                                        lineNumber: 2332,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/pricing/page.tsx",
                                                                lineNumber: 2330,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2322,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-gray-600",
                                                        children: service.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2335,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2321,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, index, true, {
                                        fileName: "[project]/app/pricing/page.tsx",
                                        lineNumber: 2308,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 2306,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2283,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 2278,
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
                                lineNumber: 2348,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2345,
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
                                    lineNumber: 2374,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-4xl font-bold mb-6 text-white",
                                    children: "אנחנו כאן בשבילכם 24/7"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2382,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xl text-blue-100 mb-12",
                                    children: "צרו אתנו קשר לקבלת ייעוץ מקצועי והצעת מחיר ללא התחייבות"
                                }, void 0, false, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2385,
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
                                                    lineNumber: 2395,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "052-4516082"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/pricing/page.tsx",
                                                    lineNumber: 2396,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2389,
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
                                                        lineNumber: 2404,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "צור קשר"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/pricing/page.tsx",
                                                        lineNumber: 2405,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/pricing/page.tsx",
                                                lineNumber: 2399,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/pricing/page.tsx",
                                            lineNumber: 2398,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/pricing/page.tsx",
                                    lineNumber: 2388,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2368,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2367,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 2344,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-4 left-4 z-50 flex items-center gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].a, {
                        href: "tel:052-4516082",
                        whileHover: {
                            scale: 1.05
                        },
                        whileTap: {
                            scale: 0.95
                        },
                        className: "bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "📞"
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 2424,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "052-4516082"
                            }, void 0, false, {
                                fileName: "[project]/app/pricing/page.tsx",
                                lineNumber: 2425,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2418,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 0
                        },
                        animate: {
                            scale: 1
                        },
                        transition: {
                            type: "spring",
                            stiffness: 260,
                            damping: 20
                        },
                        className: "w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:shadow-xl transition-all",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            src: "/bot-avatar.png",
                            alt: "Bot Assistant",
                            width: 48,
                            height: 48,
                            className: "rounded-full"
                        }, void 0, false, {
                            fileName: "[project]/app/pricing/page.tsx",
                            lineNumber: 2435,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/pricing/page.tsx",
                        lineNumber: 2429,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/pricing/page.tsx",
                lineNumber: 2416,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/pricing/page.tsx",
        lineNumber: 1843,
        columnNumber: 5
    }, this);
}
}}),
"[project]/app/pricing/page.tsx [app-rsc] (ecmascript, Next.js server component, client modules ssr)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=app_37ca84._.js.map