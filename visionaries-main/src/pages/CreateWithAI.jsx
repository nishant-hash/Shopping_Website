import React, { useEffect, useRef, useState } from 'react'
import SpeechToText from '../components/SpeechToText'
import { Mic, MicOff } from 'lucide-react'

const CreateWithAI = () => {
  const [displayText, setDisplayText] = useState('')
  const [lang, setLang] = useState('en-US')
  const [supported, setSupported] = useState(true)

  // committed text stores final results; interim will be shown by overwriting displayText until final commits
  const committedRef = useRef('')

  useEffect(() => {
    committedRef.current = displayText || ''
  }, [displayText])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    setSupported(!!SpeechRecognition)
  }, [])

  // handle speech results from SpeechToText component
  const handleSpeechResult = (text, isFinal) => {
    console.log('[speech result]', { text, isFinal })
    if (isFinal) {
      // append final transcript to committed text and update state
      committedRef.current = (committedRef.current ? committedRef.current + ' ' : '') + text.trim()
      setDisplayText(committedRef.current)
    } else {
      // interim: show committed + interim live
      setDisplayText((committedRef.current ? committedRef.current + ' ' : '') + text)
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Create with AI</h2>

      {!supported && (
        <p className="mb-4 text-sm text-red-600">
          Speech recognition not supported in this browser. Use Chrome or Edge on localhost/HTTPS.
        </p>
      )}

      <div className="flex items-center gap-3 mb-4">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="px-2 py-1 border rounded"
          aria-label="Select language"
        >
          <option value="en-US">English</option>
          <option value="hi-IN">Hindi</option>
        </select>

        <div className="inline-flex items-center gap-2">
          <SpeechToText
            lang={lang}
            onResult={handleSpeechResult}
            className="inline-flex items-center gap-2 px-3 py-2 border rounded"
            ariaLabel="Create with AI microphone"
          />
        </div>
      </div>

      <textarea
        value={displayText}
        onChange={(e) => { committedRef.current = e.target.value; setDisplayText(e.target.value) }}
        rows={8}
        className="w-full p-3 border rounded resize-none"
        placeholder="Speak or type here — the mic will fill this area."
      />
      <p className="mt-2 text-xs text-gray-500">
        Tip: allow microphone permission and use Chrome/Edge. Check browser console for speech logs.
      </p>
    </div>
  )
}

export default CreateWithAI