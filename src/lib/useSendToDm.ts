import { useState } from 'react'
import { copyText, openDm } from './clipboard'
import { shop } from './shop'

export type SendStatus = 'idle' | 'copied' | 'failed'

/**
 * The core flow: copy the message, then open the Instagram DM.
 * Instagram doesn't let websites pre-fill a DM, so copying is the closest thing to "one tap".
 * When copying fails, the DM is NOT opened: the page shows the text to copy by hand first.
 */
export function useSendToDm() {
  const [status, setStatus] = useState<SendStatus>('idle')

  async function send(message: string) {
    const ok = await copyText(message)
    setStatus(ok ? 'copied' : 'failed')
    if (ok) openDm(shop.instagram.dmUrl)
  }

  return { status, send, reset: () => setStatus('idle') }
}
