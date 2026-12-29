export interface Coordinates {
  lat: number;
  lng: number;
}

function parseCoordsFromText(text: string): Coordinates | null {
  // 1. Exact pin coordinates (!3dLAT!4dLNG)
  const pinMatch = text.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (pinMatch) {
    const lat = Number(pinMatch[1]);
    const lng = Number(pinMatch[2]);
    if (isValidCoords(lat, lng)) return { lat, lng };
  }

  // 2. Viewport / place URL (@LAT,LNG)
  const atMatch = text.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (atMatch) {
    const lat = Number(atMatch[1]);
    const lng = Number(atMatch[2]);
    if (isValidCoords(lat, lng)) return { lat, lng };
  }

  // 3. Query params (?q=LAT,LNG, ?ll=LAT,LNG, center=LAT%2CLNG, or /search/LAT,LNG)
  const queryMatch = text.match(
    /(?:[?&](?:q|ll|query|center)=|\/search\/)(-?\d+\.\d+)(?:%2C|[,+%20]+)(-?\d+\.\d+)/,
  );
  if (queryMatch) {
    const lat = Number(queryMatch[1]);
    const lng = Number(queryMatch[2]);
    if (isValidCoords(lat, lng)) return { lat, lng };
  }

  // 4. Static map center in Google Maps HTML (center=LAT%2CLNG)
  const centerMatch = text.match(
    /center=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/,
  );
  if (centerMatch) {
    const lat = Number(centerMatch[1]);
    const lng = Number(centerMatch[2]);
    if (isValidCoords(lat, lng)) return { lat, lng };
  }

  return null;
}

function isValidCoords(lat: number, lng: number): boolean {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

function isAllowedGoogleMapsHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === "maps.app.goo.gl" ||
    host === "goo.gl" ||
    host === "maps.google.com" ||
    host === "www.google.com" ||
    host === "google.com" ||
    host.endsWith(".google.com")
  );
}

export async function extractCoordsFromGoogleMapsUrl(
  rawUrl: string,
): Promise<Coordinates | null> {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Fast path: coordinates already in the pasted URL
  const direct = parseCoordsFromText(trimmed);
  if (direct) return direct;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (
    (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
    !isAllowedGoogleMapsHost(parsed.hostname)
  ) {
    return null;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    const res = await fetch(parsed.toString(), {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      },
    });
    clearTimeout(timeout);

    // Check resolved redirect URL first
    const fromResolvedUrl = parseCoordsFromText(res.url);
    if (fromResolvedUrl) return fromResolvedUrl;

    // Fallback: scan response HTML for embedded Google Maps coordinates
    const html = await res.text();
    return parseCoordsFromText(html);
  } catch {
    return null;
  }
}
