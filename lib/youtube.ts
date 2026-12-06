// The school's YouTube channel (@rpsbalsainikvidyalaya2234). The site picks videos from its latest
// Shorts with no API key needed, so new uploads appear on the site within an hour on their own.
export const channelId = "UCnN-TuGcOyzR2uw1cRh_QWg";
export const channelUrl = "https://www.youtube.com/@rpsbalsainikvidyalaya2234";

// How many of the latest Shorts the video cards choose from
export const VIDEO_POOL_SIZE = 30;

// Used if YouTube can't be reached (latest Shorts as of 2026-12-06)
const fallbackIds = [
  "imSJ3yV575k", "aAeJeCrjQ_U", "h8J6RJiHRso", "YqVhhbL2axo", "ptcEXB4LNBo",
  "A3f-4kf35nY", "jcdrfRPMpos", "VQTcdMQqmgg", "ZIybiqGvUUU", "70ojzAGMz4k",
  "kHpaE_V41a4", "IzeN3t1fmzg", "nyatL7fiQnU", "3mQCWhmghZ4", "BxfY3EE8Jws",
  "Yinckhqc_OQ", "lIOs-Rc_EJI", "6D63q6hnqqY", "a5i5Ovt5N4s", "MJyMcThSgIU",
  "C8qIZ99T0QU", "xQcmvYJ1G-8", "Ffw-mefVpxg", "oKdMrg6LsXg", "NzpNRRDXD1Y",
  "xTNydOTcGeo", "jvKc-vquHXo", "T3_zG8VpjgY", "GWqvRrleiYw", "OVbfoHXnLlU",
];

export async function latestVideoIds(): Promise<string[]> {
  const fromShorts = await shortsPageIds();
  if (fromShorts.length >= VIDEO_POOL_SIZE / 2) return fromShorts.slice(0, VIDEO_POOL_SIZE);
  const fromFeed = await feedIds();
  if (fromFeed.length) return fromFeed;
  return fallbackIds;
}

// The channel's Shorts tab lists about 48 of the latest Shorts, all vertical. YouTube doesn't
// promise this page's layout, so if it changes, the site falls back to the public feed below.
async function shortsPageIds(): Promise<string[]> {
  try {
    const res = await fetch(`${channelUrl}/shorts`, {
      headers: { "Accept-Language": "en", "User-Agent": "Mozilla/5.0 (compatible; school-website)" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const html = await res.text();
    const ids = [...html.matchAll(/"reelWatchEndpoint":\{"videoId":"([\w-]{11})"/g)].map((m) => m[1]);
    return [...new Set(ids)];
  } catch {
    return [];
  }
}

// The public feed lists only the 15 latest uploads, of any shape
async function feedIds(): Promise<string[]> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const ids = [...xml.matchAll(/<yt:videoId>([\w-]{11})<\/yt:videoId>/g)].map((m) => m[1]);
    // The cards are phone-shaped, so keep only vertical videos (a wide one would be a thin strip)
    const vertical = await Promise.all(ids.map(async (id) => ((await isVertical(id)) ? id : null)));
    return vertical.filter((id): id is string => id !== null);
  } catch {
    return [];
  }
}

// YouTube's public oEmbed reports a Short's shape. If it can't be reached, assume vertical,
// since nearly all the channel's uploads are Shorts.
async function isVertical(id: string): Promise<boolean> {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/shorts/${id}`)}`,
      { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) },
    );
    if (!res.ok) return true;
    const { width, height } = (await res.json()) as { width?: number; height?: number };
    return !width || !height || height > width;
  } catch {
    return true;
  }
}
