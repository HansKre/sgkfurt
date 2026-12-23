/**
 * Netlify fügt beim Ausliefern einen HTML-Kommentar samt Zeilenumbruch in den `<head>` ein.
 * React erwartet dort nur Tags und bricht die Hydration ab (Minified React error #418).
 * Dieses Inline-Skript läuft beim Parsen, also vor der Hydration, und entfernt alle
 * Kommentare und reinen Leerraum-Textknoten direkt im `<head>`.
 */
export function removeInjectedHeadNodes(head: Node) {
  for (const node of Array.from(head.childNodes)) {
    const isComment = node.nodeType === Node.COMMENT_NODE
    const isBlankText = node.nodeType === Node.TEXT_NODE && !node.textContent?.trim()
    if (isComment || isBlankText) head.removeChild(node)
  }
}

export const headCleanupScript = `(${removeInjectedHeadNodes.toString()})(document.head)`
