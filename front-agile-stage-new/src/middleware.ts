import { JWT } from "next-auth";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export { default } from "next-auth/middleware";

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/dashboard:path*",
    "/dashboard/:path*",
    "/dashboard/:path*/editor/:path",
    "/",
  ],
};

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request });
  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/`);
  }

  if (token && request.nextUrl.pathname === "/") {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/produit`
    );
  }

  if (
    token &&
    (token as any).role.CONTENT == null &&
    (request.nextUrl.pathname.startsWith("/dashboard/module") ||
      request.nextUrl.pathname.startsWith("/dashboard/competence") ||
      request.nextUrl.pathname.startsWith("/dashboard/bloc") ||
      request.nextUrl.pathname.startsWith("/dashboard/certification"))
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/produit`
    );
  }

  if (
    token &&
    (token as any).role.PRODUCT == null &&
    request.nextUrl.pathname.startsWith("/dashboard/produit")
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/programme`
    );
  }

  if (
    token &&
    (token as any).role.OFFER == null &&
    request.nextUrl.pathname.startsWith("/dashboard/programme")
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/module`
    );
  }

  if (
    token &&
    (token as any).role.COMMERCIAL == null &&
    request.nextUrl.pathname.startsWith("/dashboard/fiche-commerciale")
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/produit`
    );
  }
  if (
    token &&
    (token as any).role.COMMERCIAL == null &&
    request.nextUrl.pathname.startsWith("/dashboard/fiche-contractuelle")
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/produit`
    );
  }
  if (
    token &&
    (token as any).role.ADMIN == null &&
    (request.nextUrl.pathname.startsWith("/dashboard/configuration") ||
      request.nextUrl.pathname.startsWith("/dashboard/users") ||
      request.nextUrl.pathname.startsWith("/dashboard/news") ||
      request.nextUrl.pathname.startsWith(
        "/dashboard/configuration-commerciale"
      ))
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/produit`
    );
  }

  if (
    token &&
    (token as any).role.DEVIS == null &&
    request.nextUrl.pathname.startsWith("/dashboard/devis")
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/produit`
    );
  }

  if (
    token &&
    (token as any).role.EXPORT == null &&
    request.nextUrl.pathname.startsWith("/dashboard/publication")
  ) {
    return NextResponse.redirect(
      `${process.env.NEXTAUTH_URL}/dashboard/produit`
    );
  }

  return NextResponse.next();
}
