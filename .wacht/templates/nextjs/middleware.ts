/**
 * Template only. Bench does not install this file into the app.
 * For Next.js 16, adapt this into proxy.ts. For older Next.js, adapt into middleware.ts.
 */

import { NextResponse } from 'next/server';
import { createRouteMatcher, wachtMiddleware } from '@wacht/nextjs/server';

const isProtected = createRouteMatcher(['/account(.*)', '/dashboard(.*)']);

export default wachtMiddleware(
  async (auth, req) => {
    if (!isProtected(req)) return NextResponse.next();
    await auth.protect();
    return NextResponse.next();
  },
  { apiRoutePrefixes: ['/api', '/trpc'] },
);

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
