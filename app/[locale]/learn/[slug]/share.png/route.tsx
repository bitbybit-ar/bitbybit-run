import { readFile } from "node:fs/promises";
import { getSiteUrl } from "@/lib/env";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { findArticle, isPublished } from "@/lib/learn/catalog";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string; slug: string }> }
) {
  const { locale, slug } = await params;
  const article = findArticle(locale, slug);
  if (!article) return new Response(null, { status: 404 });
  const artwork = await readFile(
    join(process.cwd(), "public", "ads", article.id + ".png")
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        background: "#17132b",
        color: "#f5f3ff",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders inline PNGs directly. */}
      <img
        alt=""
        src={"data:image/png;base64," + artwork.toString("base64")}
        width={580}
        height={580}
        style={{ marginLeft: 25, borderRadius: 22 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: 560,
          padding: "0 40px",
        }}
      >
        <span style={{ fontSize: 36, color: "#ff91b2", fontWeight: 700 }}>
          BitByBit RUN
        </span>
        <div
          style={{
            fontSize: article.title.length > 55 ? 48 : 56,
            lineHeight: 1.1,
            fontWeight: 700,
            margin: "26px 0",
          }}
        >
          {article.title}
        </div>
        <span style={{ fontSize: 26, color: "#b3a9d6" }}>
          {new URL(getSiteUrl()).hostname}
        </span>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: isPublished
        ? {}
        : { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" },
    }
  );
}
