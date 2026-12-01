/**
 * Copies text and says whether the browser accepted it.
 *
 * Copying is only allowed while the browser still counts the tap as a "user gesture".
 * iOS (Safari and Instagram's in-app browser) forgets the tap at the first `await`,
 * so the order matters:
 * 1. The select-and-copy trick runs first, synchronously, still inside the tap.
 *    It is the one that works in Instagram's in-app browser on iPhone.
 * 2. Only if that fails, the modern Clipboard API (HTTPS only), started before any `await`.
 * If both fail the caller shows the text so the customer can copy it by hand.
 *
 * Call it directly from a click handler, with no `await` before it.
 */
export async function copyText(text: string): Promise<boolean> {
  if (legacyCopy(text)) return true
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // permission denied or not allowed in this browser
  }
  return false
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  const area = document.createElement('textarea')
  area.value = text
  // readonly: no keyboard pops up. 16px: iOS doesn't zoom. Fixed + transparent: nothing moves on screen.
  area.setAttribute('readonly', '')
  area.setAttribute('aria-hidden', 'true')
  area.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px;pointer-events:none'
  document.body.appendChild(area)
  try {
    area.select()
    area.setSelectionRange(0, text.length)
    return typeof document.execCommand === 'function' && document.execCommand('copy')
  } catch {
    return false
  } finally {
    area.remove()
    window.getSelection()?.removeAllRanges()
    previousFocus?.focus({ preventScroll: true })
  }
}

/** Opens the Instagram DM. If the browser blocks a new tab, it opens in this one instead. */
export function openDm(url: string): void {
  const opened = window.open(url, '_blank')
  if (opened) opened.opener = null
  else window.location.assign(url)
}
