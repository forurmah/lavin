/**
 * Copies text and says whether it worked.
 * 1. The modern Clipboard API (needs HTTPS or localhost).
 * 2. Otherwise the older select-and-copy trick, which also works on plain http:// —
 *    e.g. the demo opened on a phone over Wi-Fi, or some in-app browsers.
 * If both fail the caller shows the text so the customer can copy it by hand.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // permission denied or not allowed in this browser: try the fallback
  }
  return legacyCopy(text)
}

function legacyCopy(text: string): boolean {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '0'
  area.style.opacity = '0'
  document.body.appendChild(area)
  try {
    area.select()
    area.setSelectionRange(0, text.length)
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    area.remove()
  }
}

/** Opens the Instagram DM. If the browser blocks a new tab, it opens in this one instead. */
export function openDm(url: string): void {
  const opened = window.open(url, '_blank')
  if (opened) opened.opener = null
  else window.location.assign(url)
}
