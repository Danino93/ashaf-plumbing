import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const redirects = new Map([
  ['/אודות', '/about'],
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
  ['/השירותים-שלנו/אזור-שירות/אינסטלטור-בחיפה', '/plumbing/areas/haifa'],
  ['/אינסטלציה/פתיחת-סתימות', '/plumbing/blockages'],
])

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // לוגים לדיבאג
  console.log('Current pathname:', pathname)
  console.log('Encoded pathname:', encodeURI(pathname))
  console.log('Has in redirects:', redirects.has(pathname))
  
  // ניסיון להתמודד עם קידוד URL
  const decodedPath = decodeURIComponent(pathname)
  console.log('Decoded pathname:', decodedPath)
  console.log('Has decoded in redirects:', redirects.has(decodedPath))

  // בדיקה עם הנתיב המקודד והלא מקודד
  if (redirects.has(decodedPath)) {
    const newUrl = new URL(redirects.get(decodedPath)!, request.url)
    console.log('Redirecting to:', newUrl.toString())
    return NextResponse.redirect(newUrl, { status: 308 })
  }

  if (redirects.has(pathname)) {
    const newUrl = new URL(redirects.get(pathname)!, request.url)
    console.log('Redirecting to:', newUrl.toString())
    return NextResponse.redirect(newUrl, { status: 308 })
  }

  return NextResponse.next()
}

// עדכון ה-matcher כדי לתפוס גם URLs מקודדים
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ]
} 