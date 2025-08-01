import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
    const path=request.nextUrl.pathname;

    const isPublic= path==='/login' || path==='/signup' || path==='/verifyemail';

    const token=request.cookies.get("token")?.value;

    // if you have token and accessing the public routes then move to home 

    if(isPublic && token){
        return NextResponse.redirect(new URL('/', request.url))
    }

    // if the path is not public and you don't have the token 

    if(!isPublic && !token){
        return NextResponse.redirect(new URL('/login', request.url))
    }
}
 
// See "Matching Paths" below to learn more
// metion alll the pages where this middleware function should run 
export const config = {
  matcher: [
    '/',
    '/login',
    '/signup',
    '/profile',
    '/verifyemail',
  ],
}