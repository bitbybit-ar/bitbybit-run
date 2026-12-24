export interface Kind0Profile {
  display_name?: string;
  name?: string;
  picture?: string;
  about?: string;
  banner?: string;
  /** NIP-05 verified identifier, e.g. "alice@cursats.bitbybit.com.ar". */
  nip05?: string;
  /** Lightning Address (LUD-16), e.g. "alice@primal.net". */
  lud16?: string;
}

export function parseKind0(content: string): Kind0Profile {
  try {
    const parsed = JSON.parse(content) as Record<string, unknown>;
    const out: Kind0Profile = {};
    if (typeof parsed.display_name === "string") {
      out.display_name = parsed.display_name;
    }
    if (typeof parsed.name === "string") out.name = parsed.name;
    if (typeof parsed.picture === "string") out.picture = parsed.picture;
    if (typeof parsed.about === "string") out.about = parsed.about;
    if (typeof parsed.banner === "string") out.banner = parsed.banner;
    if (typeof parsed.nip05 === "string") out.nip05 = parsed.nip05;
    if (typeof parsed.lud16 === "string") out.lud16 = parsed.lud16;
    return out;
  } catch {
    return {};
  }
}

export function profilePicture(content: string): string | undefined {
  const url = parseKind0(content).picture?.trim();
  if (!url || !URL.canParse(url)) return;
  const parsed = new URL(url);
  if (parsed.protocol === "https:" && !parsed.username && !parsed.password)
    return parsed.href;
}
