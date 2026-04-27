import { supabase } from './supabase.js'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001'

export function generateStory({ story, title, onStatus, onNarration, onScene, onDone, onError }) {
  let aborted = false
  let reader = null

  async function run() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) { onError('Not authenticated'); return }

    const response = await fetch(`${BACKEND_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ story, title }),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({ message: 'Request failed' }))
      onError(err.message || `Error ${response.status}`)
      return
    }

    reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      if (aborted) break
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop()

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        const raw = line.slice(6).trim()
        if (!raw || raw === '[DONE]') continue
        try {
          const evt = JSON.parse(raw)
          if (evt.type === 'status') onStatus(evt)
          else if (evt.type === 'narration') onNarration(evt.data)
          else if (evt.type === 'scene') onScene(evt.data)
          else if (evt.type === 'done') onDone(evt)
          else if (evt.type === 'error') onError(evt.message)
        } catch { /* skip malformed */ }
      }
    }
  }

  run().catch(err => onError(err?.message || String(err)))

  return () => {
    aborted = true
    reader?.cancel()
  }
}
