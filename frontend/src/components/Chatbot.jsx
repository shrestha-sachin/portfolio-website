import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Mic, RotateCcw, Smile, Square } from 'lucide-react'
import { BrandMark, Modal } from './Shared'
import ChatAnswer from './ChatAnswer'
import { personalInfo, software, experience, fedHemo, togress } from '../data'

const endpoint =
  import.meta.env.VITE_CHAT_URL ||
  'https://sachin-portfolio-api-bwf4bde4bmaxcefc.eastus-01.azurewebsites.net/api/chat'
const suggestions = ['What did Sachin build?', 'Tell me about HackGB', 'Where has he worked?']
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition

const sectionNames = {
  hackgb: 'HackGB',
  anvaya: 'Anvaya',
  togress: 'Togress',
  ubifacetemp: 'UbiFaceTemp',
  poster: 'the research poster',
  forecasting: 'the forecasting report',
}

// When the hosted service is unavailable, only quote known portfolio information.
function localAnswer(question) {
  if (/anvaya|uunchai/i.test(question))
    return [
      'Sachin co-mentored six students building Anvaya, a marketplace for farmers and retailers in Nepal. He helped with offline sync and eSewa payments.',
      'anvaya',
    ]
  if (/togress|co-?founder|wisys|innovation on[- ]ramp/i.test(question))
    return [
      'Sachin co-founded Togress to help student clubs track tasks and deadlines. His team took second place at WiSys Innovation On-Ramp.',
      togress.id,
    ]
  if (/ubi[ -]?face[ -]?temp|thermography|temperature/i.test(question))
    return [
      'Sachin’s team is studying whether a short video of a face can help estimate temperature. The iOS and Android apps currently show simulated readings.',
      'ubifacetemp',
    ]
  if (/forecast|energy|electricity|smart home/i.test(question))
    return [
      'Sachin tested four ways to predict electricity use an hour ahead. Ridge regression had the lowest test RMSE at 80.90 Wh.',
      'forecasting',
    ]
  if (/pothole|road video|research poster/i.test(question))
    return [
      'Sachin’s poster shows how to group repeated pothole detections so the same pothole only counts once.',
      'poster',
    ]
  if (/paper|publish|publication|fedhemo|ieee|hemoglobin/i.test(question)) {
    return [
      `Sachin coauthored FedHemo at ${fedHemo.conference}. His team used pulse signals recorded on a phone to study how to estimate hemoglobin levels. DOI: ${fedHemo.doi}`,
      'research',
    ]
  }
  if (/research/i.test(question))
    return [
      'Sachin coauthored FedHemo and a poster on pothole detection. His other work includes UbiFaceTemp and smart home electricity forecasting.',
      'research',
    ]
  const project = software.find((p) => question.toLowerCase().includes(p.title.toLowerCase()))
  if (project) return [project.title + '  ·  ' + project.summary, 'projects']
  if (/contact|email|linkedin|reach|hire/i.test(question))
    return ['You can reach Sachin at ' + personalInfo.email + ' or via LinkedIn.', 'contact']
  if (/hackgb|hackathon|gdg|leadership|community/i.test(question))
    return [
      'Sachin founded GDG on Campus at UW–Green Bay and led **HackGB** in October 2026. In 24 hours, **58 hackers** submitted **24 projects**.',
      'hackgb',
    ]
  if (/experience|intern|worked|job|fti|faith|employ/i.test(question))
    return [
      experience.map((job) => `- **${job.company}** — ${job.role} (${job.period})`).join('\n'),
      'experience',
    ]
  if (/educat|graduat|school|college|study|university/i.test(question))
    return [
      'Sachin studies computer science with an emphasis in AI at UW–Green Bay. He expects to graduate in May 2027.',
      'education',
    ]
  if (/skills|stack|languages|tools/i.test(question))
    return [
      'Sachin uses Python and PyTorch for machine learning, React and Flask for web apps, and SQL for data work.',
      'skills',
    ]
  if (/project|build|built|capstone|vision/i.test(question))
    return [
      [
        'Sachin co-founded **Togress** to help student clubs track tasks and hand work over to new officers.',
        '',
        '- **XChange** lets people practice trading stocks.',
        '- **Connect Well Nepal** helps patients book doctor visits.',
      ].join('\n'),
      'projects',
    ]
  return [
    'I don’t have that detail. You can ask Sachin directly.',
    'contact',
  ]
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
    setBusy(true)
    field.current?.focus()
    const request = new AbortController()
    pending.current = request
    const timer = setTimeout(() => request.abort(), 12000)
    let reply
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: next.slice(-9).map(({ role, content }) => ({ role, content })),
        }),
        signal: request.signal,
      })
      const data = await response.json()
      const content = data.choices?.[0]?.message?.content
      if (!response.ok || typeof content !== 'string' || !content.trim()) throw new Error('No reply')
      reply = { role: 'assistant', content }
    } catch {
      const [content, section] = localAnswer(question)
      reply = { role: 'assistant', content, section }
    } finally {
      clearTimeout(timer)
    }
    if (pending.current === request) {
      setMessages([...next, reply])
      pending.current = null
      setBusy(false)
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
            <p>I’m SacAI, Sachin’s AI assistant. What would you like to know?</p>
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
                {m.section && <small>Offline · From this portfolio</small>}
                <ChatAnswer content={m.content} />
                {m.section && (
                  <a className="inline-link" href={'#' + m.section} onClick={close}>
                    Go to {sectionNames[m.section] || m.section}
                  </a>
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
            <p>Sent to an AI service. Avoid sharing private details.</p>
          </form>
        </Modal>
      )}
    </>
  )
}
