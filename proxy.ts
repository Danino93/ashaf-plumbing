import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// רשתות IPv6 שזוהו בדוחות Clixtell כמקור לביקורים חוזרים וחשודים.
// המבקר מייצר סיומת אקראית בכל ביקור, ומדי כמה שבועות מקבל מהספק גם prefix חדש —
// לכן חוסמים לפי רשת ולא לפי כתובת.
//
// הרשימה הזאת מכילה רק רשתות שיש להן ראיה בדוח: ריבוי קליקים בפרק זמן קצר, או ביקורים
// חוזרים מכמה כתובות באותה רשת. היא מכוונת יותר מרשימת ההחרגה שב-Google Ads, שמכילה גם
// כתובות שנוספו שם בעבר ללא ראיה. כאן חסימה שגויה עולה באיבוד ייחוס של לקוח אמיתי,
// ולכן לא מוסיפים רשת רק כי היא הופיעה פעם אחת.
const blockedIpv6Cidrs: string[] = [
  '2a0d:6fc0:23ae:ce00::/64', // אוגוסט 2026: 6 ביקורים, כ-33 קליקים, 21 מהם על 9 עמודי נחיתה שונים תוך כ-3 שעות (20-21/8)
  '2a0d:6fc0:23bd:0400::/64', // ספטמבר 2026: 3 ביקורים (3/9, 6/9, 9/9), כולם על אותו עמוד בדיוק
  '2a0d:6fc0:23dc:6d00::/64', // ספטמבר 2026: 5 קליקים תוך 52 שניות (10/9 22:21), דרך Bing. ה-prefix הבא אחרי 23bd
  '2a06:c701:713c:4600::/64', // אוקטובר 2026: 6 קליקים בביקור אחד (25/10 15:47) — הביקור הכבד ביותר בתקופה
  '2a06:c701:c73a:4e00::/64', // אוקטובר 2026: 3 ביקורים משתי כתובות באותה רשת — סיומת מתחלפת
]

const adClickParams = ['gclid', 'gbraid', 'wbraid', 'msclkid']

// מזהי קליק אמיתיים של Google/Microsoft הם מחרוזות ארוכות מ-[A-Za-z0-9_-] בלבד.
// באוגוסט 2026 נרשמו פגיעות עם gclid מזויף ידנית ("TestClick123456789ABCDEFtest") — כלומר מישהו
// בנה URL עם פרמטר קליק פיקטיבי כדי לזהם את נתוני ההמרות. כאן מזהים ומנטרלים את זה,
// ללא תלות בכתובת ה-IP שממנה זה מגיע.
// נבדק מול 170 מזהי קליק אמיתיים מהייצוא של Clixtell: 168 עברו, 2 המזויפים נתפסו, אפס התרעות שווא.
const forgedClickIdMarkers = /test|sample|dummy|fake|example|placeholder/i

function isForgedClickId(value: string): boolean {
  if (value.length < 20) return true
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return true
  return forgedClickIdMarkers.test(value)
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for')
  if (forwardedFor) return forwardedFor.split(',')[0].trim()
  return request.headers.get('x-real-ip') ?? ''
}

// מפרק כתובת IPv6 לשמונה מספרים בני 16 ביט. מטפל בכיווץ "::" ובסיומת אזור ("%eth0").
function expandIpv6(ip: string): number[] | null {
  const clean = ip.split('%')[0].trim()
  if (!clean.includes(':')) return null
  const parts = clean.split('::')
  if (parts.length > 2) return null
  const head = parts[0] ? parts[0].split(':') : []
  const tail = parts.length === 2 && parts[1] ? parts[1].split(':') : []
  const missing = 8 - head.length - tail.length
  if (missing < 0 || (parts.length === 1 && missing !== 0)) return null
  const groups = [...head, ...Array(missing).fill('0'), ...tail]
  if (groups.length !== 8) return null
  const numeric: number[] = []
  for (const group of groups) {
    if (!/^[0-9a-fA-F]{1,4}$/.test(group)) return null
    numeric.push(parseInt(group, 16))
  }
  return numeric
}

// השוואה ברמת ביט, כדי שהרשימה תוכל להכיל כל אורך prefix ולא רק /64.
function matchesCidr(ipGroups: number[], cidr: string): boolean {
  const [network, lengthPart] = cidr.split('/')
  const prefixLength = Number(lengthPart)
  if (!Number.isInteger(prefixLength) || prefixLength < 0 || prefixLength > 128) return false
  const networkGroups = expandIpv6(network)
  if (!networkGroups) return false
  let remainingBits = prefixLength
  for (let i = 0; i < 8 && remainingBits > 0; i++) {
    const bits = Math.min(16, remainingBits)
    const mask = bits === 16 ? 0xffff : (0xffff << (16 - bits)) & 0xffff
    if ((ipGroups[i] & mask) !== (networkGroups[i] & mask)) return false
    remainingBits -= bits
  }
  return true
}

function isBlockedIpv6(ip: string): boolean {
  const ipGroups = expandIpv6(ip)
  if (!ipGroups) return false
  return blockedIpv6Cidrs.some((cidr) => matchesCidr(ipGroups, cidr))
}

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
  ['/leak-detection/Leakage-price', '/leak-detection/pricing'],
  ['/השירותים-שלנו/אזור-שירות', '/plumbing/areas'],
  ['/השירותים-שלנו/אזור-שירות/', '/plumbing/areas'],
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
  ['/תיקוןהתקנת-דודים', '/water-heaters'],
  ['/תיקון-ניאגרות-סמויות-כל-מה-שחשוב-לדעת', '/plumbing/concealed-tank'],
  ['/תיקון-ברזים-וניאגרות', '/plumbing/faucets'],
  ['/אינסטלטור-בחיפה-והקריות-כך-תמנעו-מהפת', '/plumbing/areas/haifa'],
])

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl

  const presentClickParams = adClickParams.filter((param) => searchParams.has(param))
  if (presentClickParams.length > 0) {
    const fromBlockedNetwork = isBlockedIpv6(getClientIp(request))
    const hasForgedClickId = presentClickParams.some((param) =>
      isForgedClickId(searchParams.get(param) ?? '')
    )
    if (fromBlockedNetwork || hasForgedClickId) {
      const cleanUrl = new URL(request.url)
      adClickParams.forEach((param) => cleanUrl.searchParams.delete(param))
      return NextResponse.redirect(cleanUrl, { status: 307 })
    }
  }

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
