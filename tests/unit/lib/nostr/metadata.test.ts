// @vitest-environment node
import { expect, it } from "vitest";
import { profilePicture } from "@/lib/nostr/metadata";

it("only loads HTTPS profile pictures without credentials", () => {
  expect(profilePicture('{"picture":" https://example.org/runner.jpg "}')).toBe(
    "https://example.org/runner.jpg"
  );
  for (const content of [
    "null",
    "{",
    "{}",
    '{"picture":2}',
    ...[
      "javascript:void(0)",
      "data:image/png,abc",
      "/local",
      "http://example.org",
      "https://user:password@example.org",
    ].map((picture) => JSON.stringify({ picture })),
  ]) {
    expect(profilePicture(content)).toBeUndefined();
  }
});
