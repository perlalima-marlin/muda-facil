import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Middleware leve (Edge Function < 1MB)
// NÃO importa auth/Prisma — estoura o limite de 1MB do Vercel free
const protectedPrefixes = ["/dashboard", "/app", "/settings"]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProtected = protectedPrefixes.some((p) => pathname.startsWith(p))

  if (!isProtected) return NextResponse.next()

  const sessionToken =
    request.cookies.get("authjs.session-token") ??
    request.cookies.get("__Secure-authjs.session-token")

  if (!sessionToken) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/app/:path*", "/settings/:path*"],
}
