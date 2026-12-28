// Horizontal fraction from each edge of the reader that triggers a page turn.
export const PAGE_TURN_ZONE = 0.1

/**
 * Resolve a click inside a book iframe to 'prev', 'next', or null.
 * Maps iframe-local clientX into reader-body coordinates so multi-page
 * scrolled iframes (paginator) and scaled spreads (fixed-layout) use the
 * visible edge zones rather than raw document coordinates.
 */
export function pageTurnDirection ({
  clientX,
  frameRect,
  frameOffsetWidth,
  containerRect,
  fallbackWidth,
  zone = PAGE_TURN_ZONE,
}) {
  let x = null
  if (frameRect && containerRect?.width > 0) {
    const scale = frameOffsetWidth ? frameRect.width / frameOffsetWidth : 1
    const absX = frameRect.left + clientX * scale
    x = (absX - containerRect.left) / containerRect.width
  } else if (fallbackWidth > 0) {
    x = clientX / fallbackWidth
  }
  if (x === null || Number.isNaN(x)) return null
  if (x < zone) return 'prev'
  if (x > 1 - zone) return 'next'
  return null
}
