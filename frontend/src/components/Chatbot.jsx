import ContactForm from './ContactForm'
import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Mic, RotateCcw, Smile, Square } from 'lucide-react'
import { BrandMark, Modal } from './Shared'
import ChatAnswer from './ChatAnswer'

const endpoint =
  import.meta.env.VITE_CHAT_URL ||
  'https://sachin-portfolio-api-bwf4bde4bmaxcefc.eastus-01.azurewebsites.net/api/chat'
const suggestions = ['What did Sachin build?', 'Tell me about HackGB', 'Where has he worked?', 'What has he published?']
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition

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
    setBusy(true)
    const request = new AbortController()
    pending.current = request
    const timer = setTimeout(() => request.abort(), 30000)
    let reply
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next.filter(m => m.content && !m.failed && !m.compose).slice(-7)
            .map(({ role, content }) => ({ role, content })),
        }),
        signal: request.signal,
      })
      if (!response.ok) throw new Error('Unavailable')
      const data = await response.json()
      const content = data.choices?.[0]?.message?.content
      if (typeof content !== 'string' || !content.trim()) throw new Error('Empty answer')
      const section = /^[a-z]+$/.test(data.section) && document.getElementById(data.section) ? data.section : null
      reply = { role: 'assistant', content, section, compose: data.compose === true,
        suggestions: Array.isArray(data.suggestions) ? data.suggestions : [] }
    } catch {
      reply = { role: 'assistant', failed: true, content: 'SacAI is unavailable. Please try again shortly.' }
    } finally {
      clearTimeout(timer)
      if (pending.current === request) {
        setMessages([...next, reply])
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
                <button onClick={() => setMessages([{ role: 'assistant', compose: true }])}>Email Sachin</button>
              </div>
            )}
            {messages.map((m, i) => m.role === 'user' ? (
              <p key={i} className="user">{m.content}</p>
            ) : (
              <div key={i} className="reply">
                {m.content && <ChatAnswer content={m.content} />}
                {m.compose && <ContactForm chat />}
                {m.section && (
                  <a className="inline-link" href={'#' + m.section} onClick={close}>
                    View {m.section}
                  </a>
                )}
                {i === messages.length - 1 && !m.compose && m.suggestions?.length > 0 && (
                  <div className="suggestions">
                    {m.suggestions.map(q => (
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
            <p>Recent messages go to AI. Keep private details out.</p>
          </form>
        </Modal>
      )}
    </>
  )
}
