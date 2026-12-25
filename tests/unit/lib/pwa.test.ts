import { expect, it } from "vitest";
import { requiresNetwork } from "@/lib/pwa";

it.each([
  "/sign-in",
  "/en/sign-in",
  "/en/sign-in/",
  "/api/auth/session",
  "/api/matches",
])("never reuses cached responses for %s", (path) => {
  expect(requiresNetwork(path)).toBe(true);
});

it.each(["/offline", "/en/offline", "/demo", "/en/demo", "/sign-in-help"])(
  "keeps %s eligible for caching",
  (path) => {
    expect(requiresNetwork(path)).toBe(false);
  }
);
