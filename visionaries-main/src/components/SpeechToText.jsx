import React, { useEffect, useRef, useState } from 'react'
import { Mic, MicOff } from 'lucide-react'

const SpeechToText = ({ lang = 'en-US', onResult, className = '', ariaLabel = 'Toggle microphone' }) => {
  const recognitionRef = useRef(null)
  const [listening, setListening] = useState(false)

  const createRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return null
    const recog = new SpeechRecognition()
    recog.continuous = true
    recog.interimResults = true
    recog.lang = lang
    recog.onresult = (event) => {
      let interim = ''
      let finalText = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i]
        const t = res[0].transcript || ''
        if (res.isFinal) finalText += (finalText ? ' ' : '') + t.trim()
        else interim += (interim ? ' ' : '') + t.trim()
      }
      if (interim && typeof onResult === 'function') onResult(interim, false)
      if (finalText && typeof onResult === 'function') onResult(finalText, true)
    }
    recog.onerror = (e) => {
      console.warn('Speech recognition error', e)
      // stop on error
      try { recog.stop() } catch {}
      recognitionRef.current = null
      setListening(false)
    }
    recog.onend = () => {
      // when engine ends, update ui
      recognitionRef.current = null
      setListening(false)
    }
    return recog
  }

  useEffect(() => {
    // if language changes while listening, restart recognition to apply new lang
    if (listening && recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {}
      recognitionRef.current = createRecognition()
      try { recognitionRef.current?.start() } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  useEffect(() => {
    return () => {
      try { recognitionRef.current?.stop() } catch {}
      recognitionRef.current = null
    }
  }, [])

  const start = () => {
    const recog = createRecognition()
    if (!recog) {
      alert('Speech recognition is not supported in this browser.')
      return
    }
    recognitionRef.current = recog
    try {
      recog.start()
      setListening(true)
    } catch (err) {
      console.warn('recognition start error', err)
      setListening(true)
    }
  }

  const stop = () => {
    try { recognitionRef.current?.stop() } catch {}
    recognitionRef.current = null
    setListening(false)
  }

  const toggle = () => (listening ? stop() : start())

  return (
    <button
      type="button"
      onClick={toggle}
      className={className}
      aria-label={ariaLabel}
      aria-pressed={listening}
      title={listening ? 'Stop recording' : 'Start recording'}
    >
      {listening ? <Mic size={16} className="text-red-500" /> : <MicOff size={16} />}
    </button>
  )
}

export default SpeechToText