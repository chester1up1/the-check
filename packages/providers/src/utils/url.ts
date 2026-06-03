export function hasHostname(url: string, hostnames: string[]): boolean {
  try {
    const { hostname } = new URL(url);
    return hostnames.some((allowedHostname) => hostname === allowedHostname || hostname.endsWith(`.${allowedHostname}`));
  } catch {
    return false;
  }
}

export function extractQueryParam(url: string, param: string): string | undefined {
  try {
    return new URL(url).searchParams.get(param) ?? undefined;
  } catch {
    return undefined;
  }
}

export function extractPathId(url: string): string | undefined {
  try {
    return new URL(url).pathname.split("/").filter(Boolean).at(-1);
  } catch {
    return undefined;
  }
}

export function extractTrackId(url: string): string {
  return extractQueryParam(url, "v") ?? extractPathId(url) ?? url;
}
