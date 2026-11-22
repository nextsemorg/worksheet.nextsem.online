import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q");

    if (!query) {
      return NextResponse.json({ results: [] });
    }

    // Free Wikimedia / Unsplash educational image search API without requiring paid key
    const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrnamespace=6&format=json&origin=*&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=600`;

    const res = await fetch(searchUrl);
    const data = await res.json();

    const results: Array<{ title: string; url: string; thumbUrl: string }> = [];

    if (data.query && data.query.pages) {
      for (const key of Object.keys(data.query.pages)) {
        const page = data.query.pages[key];
        if (page.imageinfo && page.imageinfo[0]) {
          const info = page.imageinfo[0];
          // Filter only images (jpg, png, svg, webp)
          if (info.mime && info.mime.startsWith("image/")) {
            results.push({
              title: (page.title || "").replace(/^File:/i, ""),
              url: info.url,
              thumbUrl: info.thumburl || info.url,
            });
          }
        }
      }
    }

    // Fallback if Wikimedia has no direct results: Unsplash source URL
    if (results.length === 0) {
      results.push({
        title: `${query} (Stock Photo)`,
        url: `https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80`,
        thumbUrl: `https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=300&q=80`,
      });
    }

    return NextResponse.json({ results: results.slice(0, 15) });
  } catch (error: any) {
    console.error("Image search error:", error);
    return NextResponse.json({ results: [], error: error.message }, { status: 500 });
  }
}
