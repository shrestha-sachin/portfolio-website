import { useRef, useState } from 'react'
import { CheckCircle, Send } from 'lucide-react'
import { personalInfo } from '../data'

const endpoint = import.meta.env.VITE_CONTACT_URL ||
  'https://sachin-portfolio-api-bwf4bde4bmaxcefc.eastus-01.azurewebsites.net/api/contact'

const errors = {
  failed: 'Delivery could not be confirmed. Your draft is still here.',
  invalid: 'Please check your name, email, subject, and message.',
  limited: 'Please wait ten minutes before trying again.',
  duplicate: 'This message was recently submitted. Please wait two minutes before retrying.',
}

export default function ContactForm({ chat = false }) {
  const [status, setStatus] = useState('idle')
  const sending = useRef(false)
  const pending = status === 'pending'
  const reviewing = status === 'review'

  async function submit(event) {
    event.preventDefault()
    if (sending.current) return
    if (chat && !reviewing) {
      setStatus('review')
      return
    }
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    sending.current = true
    setStatus('pending')
    try {
      const signal = AbortSignal.timeout(30000)
      const check = await fetch(endpoint, { signal, cache: 'no-store', redirect: 'error' })
      if (!check.ok) throw new Error('Unavailable')
      const info = await check.json()
      if (info.ready !== true) throw new Error('Unavailable')
      // Older Azure deployments accept only the original four fields.
      if (!info.subject) {
        data.message = 'Subject: ' + data.subject.trim() + '\n\n' + data.message
        delete data.subject
        if (data.message.length > 4000) {
          setStatus('long')
          return
        }
      }
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data), signal, redirect: 'error',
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
      sending.current = false
    }
  }

  return (
    <form className="contact-form" method="post" onSubmit={submit}
      onInput={() => { if (!pending) setStatus('idle') }}>
      <fieldset disabled={pending}>
        <label>Name
          <input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" placeholder="Your name" />
        </label>
        <label>Email
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
        </label>
        <input hidden name="website" tabIndex={-1} autoComplete="off" aria-label="Leave empty" />
        <label className="subject">Subject
          <input name="subject" required maxLength={120} pattern=".*\S.*" placeholder="Subject" />
        </label>
        <label>Message
          <textarea name="message" rows={chat ? 3 : 5} required maxLength={4000} placeholder="Your message"
            onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please include a message.')} />
        </label>
        {reviewing && <p role="status">Review the details above. Select Send email to send them to Sachin.</p>}
        <button type="submit" className="button primary">
          {pending ? 'Sending…' : chat ? reviewing ? 'Send email' : 'Review email' : 'Send message'} <Send size={16} />
        </button>
      </fieldset>
      <div role="status" className="form-status">
        {status === 'sent' && <p className="sent"><CheckCircle size={18} /> Message sent to Sachin.</p>}
        {status === 'long' && <p>Please shorten your message by 135 characters.</p>}
        {errors[status] && <p>{errors[status]} <a className="inline-link" href={'https://' + personalInfo.linkedin}>Contact Sachin on LinkedIn</a>.</p>}
      </div>
    </form>
  )
}
