import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

const PROTECTED = ['/dashboard', '/riwayat', '/tambah', '/edit', '/upgrade', '/kategori']
const AUTH_ONLY = ['/login', '/register']

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('session')?.value

  let userId: string | null = null
  if (token) {
    try {
      const secret = new TextEncoder().encode(
        process.env.JWT_SECRET || 'keuangan-rumah-tangga-secret-2026'
      )
      const { payload } = await jwtVerify(token, secret)
      userId = payload.sub as string
    } catch {
      // invalid token
    }
  }

  const isProtected = PROTECTED.some(p => pathname.startsWith(p))
  const isAuthOnly = AUTH_ONLY.some(p => pathname.startsWith(p))

  if (isProtected && !userId) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (isAuthOnly && userId) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public).*)'],
}
