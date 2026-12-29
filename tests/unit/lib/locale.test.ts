import { it, expect } from "vitest";
import { NextRequest } from "next/server";
import proxy from "@/proxy";
function visit(path: string, language: string, cookie = "") {
  return proxy(
    new NextRequest("https://example.com" + path, {
      headers: { "accept-language": language, cookie },
    })
  );
}
it("redirects English browsers without losing campaign or invite parameters", async () => {
  const path = "/play?m=game&h=host&utm_source=awesome-bitcoin-culture";
  const response = await visit(path, "en-US,en;q=0.9,es;q=0.5");
  expect(response.headers.get("location")).toBe(
    "https://example.com/en" + path
  );
});
it("respects explicit English links, saved Spanish and the Spanish fallback", async () => {
  for (const res of [
    await visit("/en/demo", "es"),
    await visit("/", "en", "NEXT_LOCALE=es"),
    await visit("/", "ja"),
    await visit("/", "es-AR"),
  ])
    expect(res.headers.get("location")).toBeNull();
  expect(
    (await visit("/", "es", "NEXT_LOCALE=en")).headers.get("location")
  ).toBe("https://example.com/en");
});

it("keeps lesson and Gotcha URLs in their linked language regardless of browser or cookie", async () => {
  for (const path of [
    "/learn",
    "/learn/nostr-verify",
    "/gotcha/nostr-verify",
  ]) {
    const spanish = await visit(path, "en-US", "NEXT_LOCALE=en");
    expect(spanish.headers.get("location")).toBeNull();
    expect(spanish.headers.get("x-middleware-rewrite")).toBe(
      "https://example.com/es" + path
    );
    const english = await visit("/en" + path, "es-AR", "NEXT_LOCALE=es");
    expect(english.headers.get("location")).toBeNull();
  }
  expect((await visit("/leaderboard", "en")).headers.get("location")).toBe(
    "https://example.com/en/leaderboard"
  );
});
