import { randomUUID } from "node:crypto";
import { createSerwistRoute } from "@serwist/turbopack";

// sw.js is generated once per production build. Even builds from the same
// commit can reference different Next.js chunks and layouts.
const revision = randomUUID();

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    // Precache the offline fallback and the single-player practice game for both
    // locales (es prefix-free, en under /en) so practice works offline from the
    // first load — not just after visiting it online once.
    additionalPrecacheEntries: [
      { url: "/offline", revision },
      { url: "/en/offline", revision },
      { url: "/demo", revision },
      { url: "/en/demo", revision },
    ],
    swSrc: "app/sw.ts",
    useNativeEsbuild: true,
  });
