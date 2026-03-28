import { useCallback, useEffect, useState } from 'react'
import { resolvePublicMediaUrl } from '../utils/publicMediaUrl'

/**
 * Property image with no placeholder photo — failures show the gray missing state.
 */
export function PropertyDisplayImage({
  imageUrl,
  alt,
  imgClassName = '',
  loading = 'eager',
}) {
  const resolved = resolvePublicMediaUrl(imageUrl) || ''
  const hasUrl = Boolean(resolved)
  const [decodeFailed, setDecodeFailed] = useState(false)

  useEffect(() => {
    setDecodeFailed(false)
  }, [resolved])

  const handleError = useCallback((event) => {
    event.currentTarget.onerror = null
    setDecodeFailed(true)
  }, [])

  return (
    <div className="property-display-image-inner">
      <div className="property-display-image-frame">
        {!hasUrl && (
          <div className="property-image-missing">No image URL in listing data</div>
        )}
        {hasUrl && !decodeFailed && (
          <img
            key={resolved}
            src={resolved}
            alt={alt}
            className={imgClassName}
            loading={loading}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleError}
          />
        )}
        {hasUrl && decodeFailed && (
          <div className="property-image-missing">Image failed to load in the browser.</div>
        )}
      </div>
    </div>
  )
}
