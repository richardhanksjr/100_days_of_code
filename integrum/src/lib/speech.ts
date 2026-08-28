type Recog = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((ev: { results: { [i: number]: { [j: number]: { transcript: string } }; length: number } }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

const Ctor = () => {
  const w = window as unknown as {
    SpeechRecognition?: new () => Recog
    webkitSpeechRecognition?: new () => Recog
  }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export const speechSupported = () => typeof window !== 'undefined' && Boolean(Ctor())

export const listenOnce = (): { stop: () => void; promise: Promise<string> } => {
  const SR = Ctor()
  if (!SR) {
    return {
      stop: () => undefined,
      promise: Promise.reject(new Error('Speech recognition is not available in this browser.')),
    }
  }
  const rec = new SR()
  rec.lang = 'en-US'
  rec.continuous = true
  rec.interimResults = true
  let finalText = ''
  let resolve!: (s: string) => void
  const promise = new Promise<string>((res) => {
    resolve = res
  })
  rec.onresult = (ev) => {
    let interim = ''
    for (let i = 0; i < ev.results.length; i++) {
      const t = ev.results[i][0].transcript
      if ((ev.results[i] as unknown as { isFinal?: boolean }).isFinal) finalText += t + ' '
      else interim += t
    }
    const live = document.getElementById('integrum-live-transcript')
    if (live) live.textContent = (finalText + interim).trim()
  }
  rec.onerror = () => resolve(finalText.trim())
  rec.onend = () => resolve(finalText.trim())
  rec.start()
  return {
    stop: () => {
      try {
        rec.stop()
      } catch {
        resolve(finalText.trim())
      }
    },
    promise,
  }
}

export const speak = (text: string) => {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.rate = 0.96
  u.pitch = 1
  window.speechSynthesis.speak(u)
}
