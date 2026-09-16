import { NextResponse } from "next/server";

const HOMEPAGE_URL = "https://uphellas.gr/";

const FREEZE_HEAD = `
<base href="${HOMEPAGE_URL}">
<meta name="robots" content="noindex, nofollow">
<style>
  html, body {
    overflow: hidden !important;
    height: 100% !important;
    min-height: 100% !important;
  }
  *, *::before, *::after {
    animation-play-state: paused !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
  #CookiebotWidget,
  #CybotCookiebotDialog,
  .CybotCookiebotDialogActive,
  [id*="Cookiebot"],
  iframe[src*="googletagmanager"] {
    display: none !important;
  }
</style>
`;

function freezeHomepage(html: string) {
  const withoutScripts = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, "");

  if (withoutScripts.includes("<head>")) {
    return withoutScripts.replace("<head>", `<head>${FREEZE_HEAD}`);
  }

  return `${FREEZE_HEAD}${withoutScripts}`;
}

export async function GET() {
  try {
    const upstream = await fetch(HOMEPAGE_URL, {
      cache: "no-store",
      headers: {
        Accept: "text/html",
        "Accept-Language": "el-GR,el;q=0.9,en;q=0.8",
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    if (!upstream.ok) {
      throw new Error(`Upstream responded ${upstream.status}`);
    }

    const html = freezeHomepage(await upstream.text());

    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
        "X-Frame-Options": "SAMEORIGIN",
        "Content-Security-Policy": "frame-ancestors 'self'",
      },
    });
  } catch {
    return new NextResponse(
      `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#1a1a1a;height:100%}</style></head><body></body></html>`,
      {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "X-Frame-Options": "SAMEORIGIN",
        },
      },
    );
  }
}
