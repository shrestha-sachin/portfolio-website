import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Copy, Send } from 'lucide-react'
import { personalInfo } from '../data'
import { SectionHeading, Socials } from './Shared'

const endpoint = import.meta.env.VITE_CONTACT_URL ||
  'https://sachin-portfolio-api-bwf4bde4bmaxcefc.eastus-01.azurewebsites.net/api/contact'
const linkedIn = 'https://' + personalInfo.linkedin
const errors = {
  failed: 'Delivery could not be confirmed. Your message is still here. Please try again later.',
  invalid: 'Check your name, email address, and message.',
  limited: 'Too many submissions. Please wait ten minutes before trying again.',
  duplicate: 'This message was recently submitted. Please wait two minutes before retrying.',
}

export default function Contact() {
  const [ready, setReady] = useState(null)
  const [status, setStatus] = useState('idle')
  const submitting = useRef(false)
  const pending = status === 'pending'

  useEffect(() => {
    let active = true
    fetch(endpoint, { signal: AbortSignal.timeout(6000), cache: 'no-store' })
      .then(async response => response.ok && (await response.json()).ready === true)
      .catch(() => false)
      .then(enabled => { if (active) setReady(enabled) })
    return () => { active = false }
  }, [])

  async function submit(event) {
    event.preventDefault()
    if (submitting.current || ready === null || (!ready && event.type === 'submit')) return
    const form = event.currentTarget.form || event.currentTarget
    const data = new FormData(form)
    if (!ready) {
      if (!form.elements.message.reportValidity()) return
      try {
        await navigator.clipboard.writeText(data.get('message').trim())
        setStatus('copied')
      } catch {
        form.elements.message.select()
        setStatus('manual')
      }
      return
    }
    submitting.current = true
    setStatus('pending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
        signal: AbortSignal.timeout(25000),
        redirect: 'error',
      })
      if (!response.ok) {
        setStatus(({ 400: 'invalid', 409: 'duplicate', 429: 'limited' })[response.status] || 'failed')
        return
      }
      if ((await response.json()).success !== true) throw new Error('Unconfirmed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    } finally {
      submitting.current = false
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="split contact-grid">
          <div>
            <SectionHeading label="Contact">
              Get in touch<span>.</span>
            </SectionHeading>
            <p>
              For professional inquiries or research collaborations, {ready && 'use the form or '}
              connect with me on <a href={linkedIn} className="inline-link" target="_blank" rel="noreferrer">LinkedIn</a>.
              {ready === false && ' Direct delivery is unavailable. Copy your message to send through LinkedIn. Only the message text will be copied.'}
            </p>
            <Socials all />
          </div>
          <form className="contact-form" method="post" onSubmit={submit}
            onInput={() => { if (!pending) setStatus('idle') }}>
            <fieldset disabled={pending}>
              <label>
                Name
                <input name="name" autoComplete="name" required={ready === true} maxLength={100} pattern=".*\S.*" placeholder="Your name" />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required={ready === true} maxLength={254} placeholder="you@example.com" />
              </label>
              <input hidden name="website" tabIndex={-1} autoComplete="off" aria-label="Leave empty" />
              <label>
                Message
                <textarea name="message" rows={5} required maxLength={4000} placeholder="Your message"
                  onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please include a message.')} />
              </label>
              <button type="submit" disabled={!ready} className="button primary">
                {pending ? 'Sending…' : 'Send message'} <Send size={16} />
              </button>
              {ready === false && (
                <button type="button" className="button secondary" onClick={submit}>
                  Copy message <Copy size={16} />
                </button>
              )}
            </fieldset>
            <div role="status" className="form-status">
              {status === 'sent' && <p>Thank you. Your message has been submitted.</p>}
              {errors[status] && <p>{errors[status]} <a className="inline-link" href={linkedIn}>Contact me on LinkedIn</a>.</p>}
              {(status === 'copied' || status === 'manual') && (
                <p>
                  {status === 'copied' ? 'Message copied.' : 'Copy the selected text.'}{' '}
                  <a className="inline-link" href={linkedIn} target="_blank" rel="noreferrer">Open LinkedIn</a> to paste and send it.
                </p>
              )}
            </div>
          </form>
        </div>
        <footer>
          <p>© {new Date().getFullYear()} Sachin Shrestha</p>
          <a href="#home">Back to top <ArrowUp size={16} /></a>
        </footer>
      </div>
    </section>
  )
}
