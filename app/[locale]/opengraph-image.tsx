import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import esMessages from "@/messages/es.json";
import enMessages from "@/messages/en.json";
import { CHARACTERS } from "@/lib/game/characters";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "BitByBit RUN";

const ink = "#1a1230";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { metadata } = locale === "en" ? enMessages : esMessages;
  const tagline =
    metadata.siteTitle.split("—")[1]?.trim() || metadata.description;
  const runners = await Promise.all(
    CHARACTERS.map(async ({ id }) => {
      const frame = await readFile(
        join(
          process.cwd(),
          "assets",
          "characters",
          id,
          "south",
          "frame_000.png"
        )
      );
      return "data:image/png;base64," + frame.toString("base64");
    })
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "linear-gradient(#76ccff, #fff5cd 61%, #64b770 61%)",
        color: ink,
      }}
    >
      <div
        style={{
          position: "absolute",
          right: 110,
          top: 78,
          width: 156,
          height: 156,
          borderRadius: "50%",
          background: "#ffda46",
          boxShadow: "0 0 0 18px #fffbc055",
        }}
      />
      <svg
        width="1200"
        height="630"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        {Array.from({ length: 25 }, (_, i) => {
          const y = 378 - [84, 125, 66, 98, 50, 146, 88][i % 7];
          return (
            <g key={i}>
              <rect
                x={48 * i}
                y={y}
                width="49"
                height={388 - y}
                fill="#6f94c2"
              />
              {Array.from({ length: 6 }, (_, j) => (
                <rect
                  key={j}
                  x={48 * i + 9 + 18 * (j % 2)}
                  y={y + 10 + 16 * Math.floor(j / 2)}
                  width="10"
                  height="7"
                  fill={(i + j) % 4 === 0 ? "#fff3b3" : "#9ec5de"}
                />
              ))}
            </g>
          );
        })}
        <path d="M350 387H850L1160 630H40Z" fill="#e78754" />
        <path
          d="M350 387L40 630M475 387L320 630M600 387V630M725 387L880 630M850 387L1160 630"
          stroke="#fff9db"
          strokeWidth="6"
        />
      </svg>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginTop: 64,
          fontWeight: 900,
          fontSize: 94,
          letterSpacing: -5,
        }}
      >
        BitByBit
        <span
          style={{
            marginLeft: 22,
            background: "#ff4d85",
            color: "white",
            border: "6px solid " + ink,
            borderRadius: 18,
            padding: "0 20px 8px",
            boxShadow: "8px 8px 0 " + ink,
          }}
        >
          RUN
        </span>
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 24,
          fontSize: 34,
          fontWeight: 700,
          background: ink,
          color: "#fff9db",
          borderRadius: 12,
          padding: "8px 24px",
        }}
      >
        {tagline}
      </div>
      <div style={{ display: "flex", position: "absolute", bottom: 65 }}>
        {runners.map((src, i) => (
          <img
            key={CHARACTERS[i].id}
            src={src}
            alt=""
            width={176}
            height={176}
            style={{ margin: "0 -10px" }}
          />
        ))}
      </div>
    </div>,
    size
  );
}
