import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const cityKeywordToSlug: Array<[string, string]> = [
  ['תל אביב', 'tel-aviv'],
  ['פתח תקווה', 'petah-tikva'],
  ['רמת גן', 'ramat-gan'],
  ['רמת ישי', 'ramat-yishai'],
  ['בת ים', 'bat-yam'],
  ['בני ברק', 'bnei-brak'],
  ['הוד השרון', 'hod-hasharon'],
  ['כפר סבא', 'kfar-saba'],
  ['כפר ורדים', 'kfar-vradim'],
  ['מגדל העמק', 'migdal-haemek'],
  ['נוף הגליל', 'nof-hagalil'],
  ['אור עקיבא', 'or-akiva'],
  ['טירת הכרמל', 'tirat-carmel'],
  ['טירת כרמל', 'tirat-carmel'],
  ['הרצליה', 'herzliya'],
  ['גבעתיים', 'givatayim'],
  ['רעננה', 'raanana'],
  ['נתניה', 'netanya'],
  ['חולון', 'holon'],
  ['חדרה', 'hadera'],
  ['חיפה', 'haifa'],
  ['קריות', 'krayot'],
  ['נהריה', 'nahariya'],
  ['עכו', 'akko'],
  ['כרמיאל', 'karmiel'],
  ['טבריה', 'tiberias'],
  ['עפולה', 'afula'],
  ['נשר', 'nesher'],
  ['טבעון', 'tivon'],
  ['יוקנעם', 'yokneam'],
  ['עתלית', 'atlit'],
  ['בנימינה', 'binyamina'],
  ['קיסריה', 'caesarea'],
  ['מעלות', 'maalot'],
  ['שלומי', 'shlomi'],
]

function findCitySlug(text: string): string | null {
  const normalized = text.normalize('NFKC')
  for (const [hebrew, slug] of cityKeywordToSlug) {
    if (normalized.includes(hebrew)) return slug
  }
  return null
}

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

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  if (redirects.has(pathname)) {
    return NextResponse.redirect(new URL(redirects.get(pathname)!, request.url), { status: 308 })
  }

  let decodedPath = pathname
  try {
    decodedPath = decodeURIComponent(pathname)
  } catch {
    decodedPath = pathname
  }
  if (decodedPath !== pathname && redirects.has(decodedPath)) {
    return NextResponse.redirect(new URL(redirects.get(decodedPath)!, request.url), { status: 308 })
  }

  if (pathname === '/leak-detection') {
    const cityParam = searchParams.get('city')
    if (cityParam) {
      const slug = findCitySlug(cityParam)
      if (slug) {
        const target = new URL(`/leak-detection/service-areas/${slug}`, request.url)
        searchParams.forEach((value, key) => {
          if (key !== 'city') target.searchParams.set(key, value)
        })
        return NextResponse.redirect(target, { status: 307 })
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.[a-zA-Z0-9]+$).*)',
  ],
}
