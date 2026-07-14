import React, { useEffect, useRef, useState } from 'react'
import { Sparkles, Mic, MicOff, Globe } from 'lucide-react'

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')              
  const [displayText, setDisplayText] = useState(data || '') 
  const [language, setLanguage] = useState('en-US') // Add language state
  const recognitionRef = useRef(null)
  const committedRef = useRef(data || '')                   
  const isListeningRef = useRef(false)

  // Language options
  const languages = [
    { code: 'en-US', label: 'English' },
    { code: 'hi-IN', label: 'Hindi' }
  ]

  // Update recognition language when language changes
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = language
    }
  }, [language])

  useEffect(() => {
    committedRef.current = data || ''
    setDisplayText(committedRef.current)
  }, [data])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return

    const recog = new SpeechRecognition()
    recog.continuous = true
    recog.interimResults = true
    recog.lang = navigator.language || 'en-US'

    recog.onresult = (event) => {
      let interimText = ''
     
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i]
        const t = res[0].transcript.trim()
        if (res.isFinal) {
         
          committedRef.current = (committedRef.current ? committedRef.current + ' ' : '') + t
          
          try { onChange?.(committedRef.current) } catch {}
        } else {
          interimText += (interimText ? ' ' : '') + t
        }
      }
      setInterim(interimText)
      setDisplayText(committedRef.current + (interimText ? (committedRef.current ? ' ' : '') + interimText : ''))
    }

    recog.onerror = (e) => {
      console.error('Speech recognition error', e)
      
      try { recog.stop() } catch {}
      isListeningRef.current = false
      setListening(false)
    }

   
    recog.onend = () => {
      if (isListeningRef.current) {
        try { recog.start() } catch (err) { 
          isListeningRef.current = false
          setListening(false)
        }
      } else {
        setListening(false)
      }
    }

    recognitionRef.current = recog
    return () => {
      try { recognitionRef.current?.stop() } catch {}
      recognitionRef.current = null
    }
   
  }, [])

  // Modified startRecognition to use selected language
  const startRecognition = () => {
    const recog = recognitionRef.current
    if (!recog) {
      alert('Speech recognition not supported in this browser.')
      return
    }
    try {
      recog.lang = language // Set language before starting
      isListeningRef.current = true
      recog.start()
      setListening(true)
    } catch (err) {
      console.warn('start error', err)
      isListeningRef.current = true
      setListening(true)
    }
  }

  const stopRecognition = () => {
    const recog = recognitionRef.current
    try {
      isListeningRef.current = false
      recog?.stop()
    } catch (err) {
      console.warn('stop error', err)
    } finally {
      setListening(false)
      setInterim('')
      // ensure displayText equals committed text after stopping
      setDisplayText(committedRef.current)
    }
  }

  const toggleListening = () => {
    if (listening) stopRecognition()
    else startRecognition()
  }

  const handleTextareaChange = (e) => {
    const v = e.target.value
    // update both committed and displayed when user types manually
    committedRef.current = v
    setDisplayText(v)
    setInterim('')
    try { onChange?.(v) } catch {}
  }

  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div>
          <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Summary</h3>
          <p className='text-sm text-gray-500'>Add summary for your resume here</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Add language selector */}
          <div className="flex items-center gap-2">
            <Globe size={16} className="text-gray-500" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-sm border border-gray-200 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={toggleListening}
            className='flex items-center gap-2 px-3 py-1 text-sm bg-white border border-gray-200 text-slate-700 rounded hover:bg-gray-50 transition-colors'
            aria-pressed={listening}
            title={listening ? 'Stop recording' : 'Start recording'}
          >
            {listening ? <Mic size={16} className="text-red-500" /> : <MicOff size={16} />}
            {listening ? 'Recording...' : 'Mic'}
          </button>

          <button className='flex items-center gap-2 px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors disabled:opacity-50'>
            <Sparkles size={16} />
            AI Enhance
          </button>
        </div>
      </div>

      <div className="mt-6">
        <textarea
          value={displayText || ""}
          onChange={handleTextareaChange}
          rows={7}
          className='w-full p-3 px-4 mt-2 border text-sm border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors resize-none'
          placeholder='Write a professional summary that highlights your key strengths and career objective...'
        />
        <p className='text-xs text-gray-500 max-w-4/5 mx-auto text-center'>Tip: Keep it concise and focus on your strengths</p>
      </div>
    </div>
  )
}

export default ProfessionalSummaryForm