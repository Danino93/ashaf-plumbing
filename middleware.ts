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
])

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // בדיקה אם הנתיב קיים במפת ההפניות
  if (redirects.has(pathname)) {
    const newUrl = new URL(redirects.get(pathname)!, request.url)
    return NextResponse.redirect(newUrl, { status: 308 })
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/אודות',
    '/צור-קשר',
    '/גלריה',
    '/אינסטלציה',
    '/איתור-נזילות',
    '/מחירים',
    '/בלוג',
    '/מבצעים',
    '/דוד-שמש',
    '/נגישות',
  ],
} 