import ContactForm from './ContactForm'
import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Mic, RotateCcw, Smile, Square } from 'lucide-react'
import { BrandMark, Modal } from './Shared'
import ChatAnswer from './ChatAnswer'
import { answer, lookupRequest, matchTopics, readLookup } from '../answers'

const endpoint =
  import.meta.env.VITE_CHAT_URL ||
  'https://sachin-portfolio-api-bwf4bde4bmaxcefc.eastus-01.azurewebsites.net/api/chat'
const suggestions = ['What did Sachin build?', 'Tell me about HackGB', 'Where has he worked?', 'What has he published?', 'Email Sachin']
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition

const related = {
  about: ['What did Sachin build?', 'Where has he worked?'],
  projects: ['Tell me about Togress', 'What is XChange?', 'What is Anvaya?'],
  experience: ['What did he do at FTI?', 'What was his IT internship?'],
  research: ['What is FedHemo?', 'Show the research poster', 'What is UbiFaceTemp?'],
  fedhemo: ['Show the citation', 'Other research'],
  leadership: ['Tell me about HackGB', 'GDG on campus', 'NSA at UWGB'],
  hackgb: ['Show press coverage', 'Tell me about GDG'],
  unknown: ['About Sachin', 'Research', 'Email Sachin'],
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [emoji, setEmoji] = useState(false)
  const [listening, setListening] = useState(false)
  const [voiceNotice, setVoiceNotice] = useState('')
  const recognition = useRef(null)
  const pending = useRef(null)
  const log = useRef(null)
  const field = useRef(null)

  useEffect(() => {
    const list = log.current
    if (!open || !list) return
    // Keep the beginning of long answers in view.
    const last = list.lastElementChild
    list.scrollTop = last?.classList.contains('reply')
      ? Math.min(list.scrollHeight, last.offsetTop - 12)
      : list.scrollHeight
  }, [messages, busy, open])

  function stopVoice() {
    recognition.current?.abort()
    recognition.current = null
    setListening(false)
    setVoiceNotice('')
  }

  function dictate() {
    if (listening) return stopVoice()
    try {
      const rec = new Speech()
      recognition.current = rec
      rec.lang = 'en-US'
      rec.onresult = (e) => {
        if (recognition.current === rec)
          setInput((value) => (value + ' ' + e.results[0][0].transcript).trim().slice(0, 1000))
      }
      rec.onend = () => {
        if (recognition.current === rec) setListening(false)
      }
      rec.onerror = () => {
        if (recognition.current === rec)
          setVoiceNotice('Voice input unavailable. Type a question instead.')
      }
      setVoiceNotice('')
      rec.start()
      setListening(true)
    } catch {
      setVoiceNotice('Voice input unavailable. Type a question instead.')
    }
  }

  function clear() {
    pending.current?.abort()
    pending.current = null
    setBusy(false)
    setMessages([])
    setInput('')
    setEmoji(false)
    stopVoice()
    field.current?.focus()
  }

  async function send(value) {
    const question = value.trim()
    if (!question || busy) return
    const next = [...messages, { role: 'user', content: question }]
    setMessages(next)
    stopVoice()
    setInput('')
    setEmoji(false)
    field.current?.focus()
    const previous = messages.at(-1)?.topics || []
    const compose = /\b(?:e-?mail|mail|contact|reach out|message (?:him|sachin)|send (?:a |him a |sachin a )?message)\b/i.test(question)
    if (compose) {
      setMessages([...next, { ...answer(['email']), compose: true }])
      return
    }
    const topics = matchTopics(question, previous)
    if (topics.length) {
      setMessages([...next, answer(topics, question, previous)])
      return
    }

    // Only unresolved questions need the service. Never replay visitor history
    // or display generated prose from an older deployment.
    setBusy(true)
    const request = new AbortController()
    pending.current = request
    const timer = setTimeout(() => request.abort(), 8000)
    let selected = ['unknown']
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lookupRequest(question, previous)),
        signal: request.signal,
      })
      if (response.ok) selected = readLookup(await response.json())
    } catch {
      // Unavailable service or unrecognized response. Offer contact instead.
    } finally {
      clearTimeout(timer)
      if (pending.current === request) {
        setMessages([...next, answer(selected, question, previous)])
        pending.current = null
        setBusy(false)
      }
    }
  }

  function close() {
    stopVoice()
    setOpen(false)
    setEmoji(false)
  }
  return (
    <>
      <button className="assistant" aria-label="Ask SacAI" title="Ask SacAI" onClick={() => setOpen(true)}>
        <BrandMark assistant />
      </button>
      {open && (
        <Modal label="Ask SacAI" className="chat" close={close}>
          <div className="chat-header">
            <BrandMark assistant />
            <strong>SacAI</strong>
            <button onClick={clear} className="icon-button" title="Clear chat" aria-label="Clear chat">
              <RotateCcw size={17} />
            </button>
          </div>
          <div className="chat-log" ref={log} role="log" aria-label="Conversation">
            <p>Ask about Sachin’s professional experience, research, projects, and leadership.</p>
            {!messages.length && (
              <div className="suggestions">
                {suggestions.map((q) => (
                  <button key={q} onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
            {messages.map((m, i) => m.role === 'user' ? (
              <p key={i} className="user">{m.content}</p>
            ) : (
              <div key={i} className="reply">
                {m.compose ? (
                  <>
                    <p>Email Sachin directly. Only the fields below are sent.</p>
                    <ContactForm chat />
                  </>
                ) : <ChatAnswer content={m.content} />}
                {m.sources.map(({ section, title }) => (
                  <a key={section} className="inline-link" href={'#' + section} onClick={close}>
                    Go to {title}
                  </a>
                ))}
                {i === messages.length - 1 && related[m.topics[0]] && (
                  <div className="suggestions">
                    {related[m.topics[0]].map(q => (
                      <button key={q} onClick={() => send(q)}>{q}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {busy && <p role="status">Thinking…</p>}
          </div>
          <form
            className="composer"
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            {voiceNotice && <p role="status">{voiceNotice}</p>}
            {emoji && (
              <div className="emoji">
                {['👋', '🙂', '💡', '🚀', '🙏'].map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => {
                      setInput((input + icon).slice(0, 1000))
                      setEmoji(false)
                      field.current?.focus()
                    }}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            )}
            <div>
              <input
                type="text"
                aria-label="Question for SacAI"
                value={input}
                ref={field}
                maxLength={1000}
                onChange={(e) => setInput(e.target.value)}
                placeholder={listening ? 'Listening…' : 'Ask a question…'}
              />
              <button
                type="button"
                className="icon-button"
                aria-label="Insert emoji"
                aria-expanded={emoji}
                onClick={() => setEmoji(!emoji)}
              >
                <Smile size={18} />
              </button>
              {Speech && (
                <button
                  type="button"
                  className="icon-button"
                  aria-label={listening ? 'Stop listening' : 'Voice input'}
                  onClick={dictate}
                >
                  {listening ? <Square size={16} /> : <Mic size={18} />}
                </button>
              )}
              <button
                className="icon-button send"
                aria-label="Send question"
                disabled={busy || !input.trim()}
              >
                <ArrowUp size={20} />
              </button>
            </div>
            <p>Unmatched questions may go to AI. Keep private details out.</p>
          </form>
        </Modal>
      )}
    </>
  )
}
