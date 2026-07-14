const CACHE_PREFIX = "ghuf:cache:";
const CACHE_TTL_MS = 5 * 60 * 1000;

export function getCached(username) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + username.toLowerCase());
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) {
      localStorage.removeItem(CACHE_PREFIX + username.toLowerCase());
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function setCached(username, data) {
  try {
    localStorage.setItem(
      CACHE_PREFIX + username.toLowerCase(),
      JSON.stringify({ savedAt: Date.now(), data }),
    );
  } catch {}
}
