import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const redirects = new Map([
  ['/קצת-עלינו', '/about'],
  ['/צור-קשר', '/contact'],
  ['/גלריה', '/gallery'],
  ['/אינסטלציה', '/plumbing'],
  ['/איתור-נזילות', '/leak-detection'],
  ['/מחירים', '/pricing'],
  ['/בלוג', '/blog'],
  ['/מבצעים', '/hotdeals'],
  ['/דוד-שמש', '/water-heaters'],
  ['/נגישות', '/accessibility'],
  ['/איתור-נזילות/איתור-נזילות-במצלמה-טרמית', '/leak-detection/thermal-camera'],
  ['/איתור-נזילות/איתור-נזילות-במצלמה-תרמית', '/leak-detection/thermal-camera'],
  ['/צילום-קווי-ביוב-במצלמה-סיב-אופטי', '/leak-detection/fiber-optic'],
  ['/צילום-קווי-ביוב-עם-מצלמת-סיב-אופטי', '/leak-detection/fiber-optic'],
  ['/איתור-נזילות/איתור-רטיבות', '/leak-detection/moisture'],
  ['/איתור-נזילות/ייבוש תת-רצפתי', '/leak-detection/underfloor-drying'],
  ['/איתור-נזילות/איתור-נזילות-בחצר', '/leak-detection/yard-leak'],
  ['/איתור-נזילות/איתור-תוואי-צנרת', '/leak-detection/pipe-route'],
  ['/איתור-נזילות/איתור-נזילות-ללא-שבירות-והריסות', '/leak-detection/non-destructive'],
  ['/השירותים-שלנו/אזור-שירות/אינסטלטור-בחיפה', '/plumbing/areas/haifa'],
  ['/השירותים-שלנו/אזור-שירות/איתור-נזילות-בחיפה', '/leak-detection/service-areas/haifa'],
  ['/השירותים-שלנו/אזור-שירות/אינסטלטור-בנהריה', '/plumbing/areas/nahariya'],
  ['/השירותים-שלנו/אזור-שירות/איתור-נזילות-בנהריה', '/leak-detection/service-areas/nahariya'],
  ['/השירותים-שלנו/אזור-שירות/אינסטלטור-בכרמיאל', '/plumbing/areas/karmiel'],
  ['/השירותים-שלנו/אזור-שירות/איתור-נזילות-בכרמיאל', '/leak-detection/service-areas/karmiel'],
  ['/השירותים-שלנו/אזור-שירות/אינסטלטור-בטבעון', '/plumbing/areas/tivon'],
  ['/השירותים-שלנו/אזור-שירות/איתור-נזילות-בטבעון', '/leak-detection/service-areas/tivon'],
  ['/השירותים-שלנו/אזור-שירות/אינסטלטור-בעכו', '/plumbing/areas/akko'],
  ['/השירותים-שלנו/אזור-שירות/איתור-נזילות-בעכו', '/leak-detection/service-areas/akko'],
  ['/השירותים-שלנו/אזור-שירות/אינסטלטור-בנשר', '/plumbing/areas/nesher'],
  ['/אינסטלציה/פתיחת-סתימות', '/plumbing/blockages'],
  ['/פתיחת-סתימות', '/plumbing/blockages'],
  ['/אינסטלציה/שיפוץ-חדר-אמבטיה', '/plumbing/shower-renovation'],
  ['/הגברת-לחץ', '/plumbing/water-pressure'],
  ['/תיקוןהתקנת-דודים', '/plumbing/water-heaters'],
  ['/תיקון-ניאגרות-סמויות-כל-מה-שחשוב-לדעת', '/plumbing/concealed-tank'],
  ['/תיקון-ברזים-וניאגרות', '/plumbing/faucets'],
  ['/אינסטלטור-בחיפה-והקריות-כך-תמנעו-מהפת', '/plumbing/areas/haifa'],
])

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (redirects.has(pathname)) {
    return NextResponse.redirect(new URL(redirects.get(pathname)!, request.url), { status: 308 })
  }

  const decodedPath = decodeURIComponent(pathname)
  if (decodedPath !== pathname && redirects.has(decodedPath)) {
    return NextResponse.redirect(new URL(redirects.get(decodedPath)!, request.url), { status: 308 })
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.[a-zA-Z0-9]+$).*)',
  ],
}
