import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  const canonicalDetail = pathname.match(
    /^\/([a-z0-9-]+-in-[a-z0-9-]+(?:-for-[a-z0-9-]+)?)\/([^/]+)$/,
  );
  if (canonicalDetail?.[1] && canonicalDetail?.[2]) {
    const url = request.nextUrl.clone();
    url.pathname = `/real-estate-in/${canonicalDetail[1]}/${canonicalDetail[2]}`;
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }

  const canonicalListing = pathname.match(
    /^\/([a-z0-9-]+-in-[a-z0-9-]+(?:-for-[a-z0-9-]+)?)$/,
  );
  if (canonicalListing?.[1]) {
    const url = request.nextUrl.clone();
    url.pathname = `/real-estate-in/${canonicalListing[1]}`;
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }

  const hyphenListing = pathname.match(/^\/real-estate-in-(.+)$/);
  if (hyphenListing?.[1]) {
    return NextResponse.redirect(
      new URL(`/${hyphenListing[1]}${request.nextUrl.search}`, request.url),
    );
  }

  const legacyListing = pathname.match(/^\/properties\/real-estate-in-(.+)$/);
  if (legacyListing?.[1]) {
    return NextResponse.redirect(
      new URL(`/${legacyListing[1]}${request.nextUrl.search}`, request.url),
    );
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}
