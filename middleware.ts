export const runtime = 'nodejs'

import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from './lib/jwt'

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value

  console.log("token in cookies is", token)

  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  try {
    verifyToken(token)
    return NextResponse.next() 
  } catch (err) {
    console.error("Invalid token:", err)
    return NextResponse.redirect(new URL('/login', req.url))
  }
}

export const config = {
  matcher: [
    '/((?!login|register|reset-password|api/auth|_next|favicon.ico).*)',
  ],
}
