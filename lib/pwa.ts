// Match both document and client-side requests, including localized sign-in.
// Serwist can still serve the offline fallback for failed document requests.
export function requiresNetwork(pathname: string) {
  return (
    pathname.startsWith("/api/") || /^\/(?:en\/)?sign-in\/?$/.test(pathname)
  );
}
