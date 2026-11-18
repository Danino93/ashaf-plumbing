# CLAUDE.md — אשף האינסטלציה (ashaf-d.com)

קרא את הקובץ הזה לפני כל עבודה. הוא מקור האמת לכללים ולעובדות העסקיות.

## העסק והמטרה

- **אשף האינסטלציה** — אלירן דנינו. איתור נזילות, אינסטלציה, דודי שמש.
- כתובת העסק: זבולון 8, קריית אתא. אזור ליבה: חיפה, הקריות והצפון.
- טלפון באתר: 052-4516082.
- **המטרה העסקית: פניות (שיחות + טפסים), לא דירוגים.** דירוג הוא אמצעי.
- **הנישה בפוקוס: איתור נזילות.** זה גם מה שממומן ב-Google Ads.
- המשתמש רוצה שתפעל כמומחה SEO עצמאי: לסרוק, לנתח, לבצע, ולסכם בקצרה בסוף (מה בוצע + הצעד הבא). לא לשאול שאלות מיותרות.

## סטאק ופקודות

- Next.js 16 (App Router), React 19, TypeScript, Tailwind 3, MDX לבלוג. עברית RTL.
- פריסה: Vercel מ-GitHub (`Danino93/ashaf-plumbing`, ענף `main`). עבודה בענף → PR → מיזוג ל-main = עולה לאוויר.
- `npm run dev` · `npm run build` · `npx tsc --noEmit`
- לפני PR: `npx tsc --noEmit` ו-`npm run build` חייבים לעבור.
- `proxy.ts` (ה-middleware של Next 16) — הגנת קליקים מזויפים. פועל רק כשיש gclid/gbraid/wbraid/msclkid. לא לגעת בלי סיבה.
- הפניות (redirects) של כתובות ישנות בעברית: `vercel.json`.

## מבנה האתר (מה שרלוונטי ל-SEO)

| נתיב | מה זה |
|---|---|
| `app/page.tsx` + `HomeContent.tsx` | דף הבית |
| `app/leak-detection/page.tsx` | hub איתור נזילות |
| `app/leak-detection/<service>/` | ~21 עמודי תת-שירות (thermal-camera, hidden-leak, court-report, pricing...) |
| `app/leak-detection/service-areas/<city>/` | ~35 עמודי ערים לאיתור נזילות |
| `app/leak-detection/service-areas/LocalLeakDetectionAreaPage.tsx` | תבנית משותפת לעמודי ערים |
| `app/components/LeakDetectionLayout.tsx` | layout משותף: schema (Service, FAQ, Breadcrumb, HowTo, Review), ערים שכנות, שירותים קשורים |
| `lib/metadata/leakDetectionCities.ts` | title/description לעמודי ערים — משותף לשרת ולקליינט |
| `lib/metadata/constants.ts` | `BUSINESS_INFO` — פרטי העסק לסכמה |
| `lib/metadata/schemas.ts` | יצירת JSON-LD (כולל aggregateRating) |
| `app/plumbing/*` | אשכול אינסטלציה כללית + `plumbing/areas/<city>` |
| `app/water-heaters/*` | דודי שמש |
| `app/blog/*` | מאמרי MDX |
| `app/sitemap.ts` | sitemap דינמי |

## עובדות עסקיות — מאומת מול לא מאומת

**מאומת (מותר להשתמש):**
- דירוג **4.87 מ-782 ביקורות — באתר "המקצוענים", לא בגוגל.** לעולם לא לכתוב "דירוג בגוגל" על המספר הזה.
- ה-reviewCount בסכמה (`schemas.ts`) חייב להיות זהה למה שמוצג בעמוד (782, עודכן 18.11.2026).
- **המחירים באתר אמיתיים ומאומתים** — נבנו לפי המחירון של המקצוענים (בעל העסק אישר, 17.11.2026). ההבטחות והתוכן העסקי שכבר באתר נבדקו ונערכו פעמים רבות. **לא לפתוח אותם שוב ולא לשאול עליהם** — זה לא מה שעוצר את הדירוג.

**אסור להמציא:**
- מספרי רישיון, פוליסה, הסמכות — **אין מספרים אמיתיים. אסור placeholder.**
- המלצות/סיפורי הצלחה/תמונות "עבודות" חדשים — רק אם בעל העסק סיפק.

## כללי עבודה (לא לעבור עליהם)

1. **לא להמציא** מחירים, ביקורות, מספרים, תמונות, הסמכות, או תוצאות. מקרה מהעבר: מחיר שהומצא נאלץ להימחק (PR #5).
2. **מה שבסכמה = מה שבעמוד.** כל שינוי תוכן שיווקי — לבדוק התאמה ל-JSON-LD.
3. **לבדוק מה קיים לפני שממליצים.** לא פתרונות גנריים מהמדף.
4. **כל שינוי SEO נמדד.** לפני שינוי — לרשום את נקודת הבסיס (קליקים/חשיפות/מיקום מ-GSC לעמוד ולשאילתה). אחרי 3–4 שבועות — להשוות. בלי מדידה אין ללמוד מה עבד.
5. **לא לעבוד על עמודים שיושבים בעמוד 3+ בגוגל לפני שמוצו עמודים במיקום 5–15.** שם ההשקעה מחזירה הכי מהר.
6. נתיבים באותיות קטנות בלבד (PR #6 — תיקיות באותיות גדולות גרמו ל-404).

## כלים זמינים

- **Google Search Console** — דרך Claude in Chrome (החשבון המחובר בדפדפן של המשתמש). נכס: `https://ashaf-d.com/`. אין גישת API כרגע.
- **Google Business Profile** — דרך Claude in Chrome.
- **Google Ads** — חשבון 744-422-0105, דרך Chrome. לא לגעת בקמפיינים בלי אישור.
- **אין כלי SEO בתשלום** (לא Ahrefs/Semrush/Local Falcon). בדיקת מתחרים = קריאת SERP ידנית.
- סקילים מותקנים: `searchfit-seo:*` (seo-audit, on-page-seo, internal-linking, schema-markup, ai-visibility, content-brief, keyword-clustering).

## מסמכים בריפו

| קובץ | מה יש בו |
|---|---|
| `LEAK-DETECTION-PLAN.md` | **תוכנית העבודה הנוכחית לאיתור נזילות** — להתחיל מכאן |
| `SEARCH-CONSOLE-FINDINGS.md` | נתוני GSC מ-30.09.2026 |
| `SEO-NEXT-STEPS.md` | מה בוצע בספטמבר + מידע עסקי שעדיין חסר |
| `SITE_MAP.md` | מפת כל העמודים, מונח מיקוד לכל עמוד (21.08.2026) |
| `SEO_AUDIT.md` | אודיט יוני 2026 + רקע היסטורי |
| `GOOGLE_ADS_AUDIT.md`, `GOOGLE_ADS_IP_EXCLUSIONS.md` | Google Ads |

מסמכים ישנים יותר עשויים להכיל טענות שכבר לא נכונות (למשל "כבר בעמוד 1 לאיתור נזילות בחיפה") — לאמת מול GSC לפני שמסתמכים.
