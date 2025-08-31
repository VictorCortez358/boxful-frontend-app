import { NextResponse } from 'next/server';

export function middleware(request) {
    const token = request.cookies.get('token');

    if (request.nextUrl.pathname === '/') {
        if (token) {
            return NextResponse.redirect(new URL('/shipment/create', request.url));
        } else {
            return NextResponse.redirect(new URL('/auth/login', request.url));
        }
    }

    if (!token) {
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/',
        '/shipment/:path*'
    ],
};