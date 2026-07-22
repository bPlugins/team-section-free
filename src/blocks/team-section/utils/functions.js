



  export const sanitizeURL = (inputUrl) => {
  if (inputUrl === null || inputUrl === undefined) return null;

  const raw = String(inputUrl).trim();
  if (!raw) return null;

  // Allow ONLY site-relative URLs like "/about"
  if (raw.startsWith('/') && !raw.startsWith('//')) {
    return raw;
  }

  try {
    // Use base to parse consistently
    const url = new URL(raw, window.location.origin);

    // Allowlist protocols (block javascript:, data:, vbscript:, file:, etc.)
    const allowed = new Set(['http:', 'https:']);
    if (!allowed.has(url.protocol)) return null;

    return url.toString();
  } catch {
    return null;
  }
};

