// A view is counted at most once per content item within this window.
// Mirrors the web helper (USupport-components-library/utils/contentViewTracking)
// so mobile and web views mean the same thing in the admin analytics.
export const CONTENT_VIEW_DEDUPE_MS = 30 * 60 * 1000;

// In-memory for the lifetime of the JS runtime. Screens in the navigation
// stack stay mounted and remount on re-render, so a per-component guard alone
// would re-send the view; this map survives those remounts.
const lastTrackedAt = new Map();

/**
 * Returns true when a view event for the given content should be sent, and
 * stamps it so subsequent calls within CONTENT_VIEW_DEDUPE_MS return false.
 *
 * @param {string} contentType - "article" | "video" | "podcast"
 * @param {number|string} contentId
 * @returns {boolean}
 */
export const shouldTrackContentView = (contentType, contentId) => {
  if (!contentType || contentId === undefined || contentId === null) {
    return false;
  }

  const key = `${contentType}:${contentId}`;
  const now = Date.now();
  if (now - (lastTrackedAt.get(key) || 0) < CONTENT_VIEW_DEDUPE_MS) {
    return false;
  }
  lastTrackedAt.set(key, now);
  return true;
};
