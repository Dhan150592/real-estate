/**
 * Debug: set to a path like `/uploads/your-file.jpg` to force all property images
 * to that file on the **current** origin (`window.location.origin`). Use `''` to disable.
 */
const DEBUG_FORCE_UPLOAD_PATH = ''

/**
 * Normalizes property image URLs for <img src>.
 *
 * With Vite base + React Router basename `/eesa-builders/`, a relative URL like
 * `uploads/foo.jpg` resolves to `/eesa-builders/uploads/foo.jpg` (wrong).
 * Root-relative `/uploads/foo.jpg` and full https URLs are safe.
 *
 * Also rewrites stored absolute URLs that point at another host (e.g. localhost
 * from dev) but path is `/uploads/...` to a root-relative path so production
 * loads from the current origin.
 */
export function resolvePublicMediaUrl(url) {
  if (DEBUG_FORCE_UPLOAD_PATH && typeof window !== 'undefined') {
    const path = DEBUG_FORCE_UPLOAD_PATH.startsWith('/')
      ? DEBUG_FORCE_UPLOAD_PATH
      : `/${DEBUG_FORCE_UPLOAD_PATH}`
    return `${window.location.origin}${path}`
  }

  if (!url || typeof url !== 'string') return ''
  const t = url.trim()
  if (!t) return ''

  if (/^https?:\/\//i.test(t)) {
    try {
      const { pathname } = new URL(t)
      if (pathname.startsWith('/uploads/')) {
        return pathname
      }
    } catch {
      /* invalid URL, fall through */
    }
    return t
  }

  return t.startsWith('/') ? t : `/${t.replace(/^\/+/, '')}`
}
