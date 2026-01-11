import { NextResponse } from 'next/server';
import {jwtDecode} from 'jwt-decode'; // Make sure you have this package installed

export function middleware(request) {
  const path = request.nextUrl.pathname;
  const isPublicPath = path === '/login' || path === '/register';
  const tokenCookie = request.cookies.get("token");
  const token = tokenCookie?.value;
  
  if (token) {
    try {
      // Decode the token to extract the expiry time (assumes JWT)
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000; // current time in seconds
      
      // If the token has expired, clear it and redirect to login
      if (decoded.verifyTokenExpiry < currentTime) {
        const response = NextResponse.redirect(new URL('/login', request.url));
        response.cookies.delete("token");
        return response;
      }
    } catch (error) {
      console.error("Error decoding token:", error);
      // If token is invalid, delete it and redirect to login
      const response = NextResponse.redirect(new URL('/login', request.url));
      response.cookies.delete("token");
      return response;
    }
  }
  
  // Redirect logged-in users away from public paths
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL('/', request.url));
  }
  // Redirect unauthenticated users trying to access protected pages
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
  ]
};
