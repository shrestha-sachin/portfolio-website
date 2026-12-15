import { useState } from 'react'
import { ArrowUp, Copy, Plus, Send } from 'lucide-react'
import { personalInfo } from '../data'
import { SectionHeading, Socials } from './Shared'

const linkedIn = 'https://' + personalInfo.linkedin
const submissionId = import.meta.env.VITE_FORMSUBMIT_ID || ''
const endpoint = /^[a-f0-9]{32}$/i.test(submissionId)
  ? 'https://formsubmit.co/ajax/' + submissionId
  : undefined

function Form({ newsletter = false }) {
  const [status, setStatus] = useState('idle')
  const pending = status === 'pending'
  async function submit(event) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    if (!endpoint) {
      try {
        await navigator.clipboard.writeText(data.get('message').trim())
        setStatus('copied')
      } catch {
        form.elements.message.select()
        setStatus('manual')
      }
      return
    }
    setStatus('pending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (!response.ok || String(result.success) !== 'true') throw new Error('Unconfirmed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }
  return (
    <form
      className={newsletter ? 'newsletter' : 'contact-form'}
      action={endpoint}
      method="POST"
      onInput={() => {
        if (!pending) setStatus('idle')
      }}
      onSubmit={submit}
    >
      <input
        type="hidden"
        name="_subject"
        value={newsletter ? 'New Newsletter Subscription!' : 'New Portfolio Message!'}
      />
      <fieldset disabled={pending}>
        {endpoint && (<>
        {!newsletter && (
          <label>
            Name
            <input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" placeholder="Your name" />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
        </label>
        </>)}
        {!newsletter && (
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              required
              maxLength={4000}
              placeholder="Your message"
              onChange={(e) =>
                e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please include a message.')
              }
            />
          </label>
        )}
        <button type="submit" className="button primary">
          {endpoint ? <>{pending ? 'Sending…' : newsletter ? 'Subscribe' : 'Send message'} <Send size={16} /></>
            : <>Copy message <Copy size={16} /></>}
        </button>
      </fieldset>
      <div role="status" className="form-status">
        {(status === 'copied' || status === 'manual') && (
          <p>
            {status === 'copied' ? 'Message copied.' : 'Copy the selected text.'}{' '}
            <a className="inline-link" href={linkedIn} target="_blank" rel="noreferrer">Open LinkedIn</a>
            {' '}to paste and send it.
          </p>
        )}
        {status === 'sent' && (
          <p>
            {newsletter ? 'Subscription request sent.' : 'Thank you. Your message has been submitted.'}
          </p>
        )}
        {status === 'failed' && (
          <p>
            We couldn’t confirm your submission. Please try again or{' '}
            <a className="inline-link" href={linkedIn}>
              connect on LinkedIn
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="split contact-grid">
          <div>
            <SectionHeading label="Contact">
              Get in touch<span>.</span>
            </SectionHeading>
            <p>
              {endpoint ? 'For professional inquiries or research collaborations, use the form or connect with me on '
                : 'For professional inquiries or research collaborations, connect with me on '}
              <a href={linkedIn} className="inline-link" target="_blank" rel="noreferrer">LinkedIn</a>.
              {!endpoint && ' You can draft your message here, then copy it to LinkedIn to send.'}
            </p>
            <Socials all />
            {endpoint && <details className="subscribe">
              <summary>
                Get project updates by email <Plus className="plus" size={17} />
              </summary>
              <Form newsletter />
            </details>}
          </div>
          <Form />
        </div>
        <footer>
          <p>© {new Date().getFullYear()} Sachin Shrestha</p>
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </section>
  )
}
